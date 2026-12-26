import { NextResponse } from 'next/server';

const ALLOWED_SERVICES = new Set([
  'AI & Automation',
  'Website Development',
  'Custom Software',
  'Technology Consulting',
  'Other',
]);

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  description?: string;
  website?: string;
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  // Honeypot spam trap — silently accept without forwarding
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: 'Thank you for your enquiry.',
    });
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const company = (body.company || '').trim();
  const service = (body.service || '').trim();
  const budget = (body.budget || '').trim();
  const timeline = (body.timeline || '').trim();
  const description = (body.description || '').trim();

  const errors: Record<string, string> = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2 || name.length > 120) {
    errors.name = 'Please enter your full name (2–120 characters).';
  }
  if (!emailRegex.test(email) || email.length > 180) {
    errors.email = 'Please enter a valid business email address.';
  }
  if (company.length < 2 || company.length > 150) {
    errors.company = 'Please enter your company or organisation name.';
  }
  if (!ALLOWED_SERVICES.has(service)) {
    errors.service = 'Please select a valid service category.';
  }
  if (description.length < 20 || description.length > 4000) {
    errors.description = 'Please provide a project description (20–4,000 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please review the highlighted fields and try again.',
        errors,
      },
      { status: 400 }
    );
  }

  const submission = {
    name,
    email,
    company,
    service,
    budget: budget || 'Not specified',
    timeline: timeline || 'Not specified',
    description,
    submittedAt: new Date().toISOString(),
  };

  // Option 1: Formspree
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    try {
      const upstream = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...submission,
          _subject: `[Yukti Intelligence Enquiry] ${service} — ${company}`,
          _replyto: email,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              'The configured Formspree endpoint could not accept this submission. Please verify FORMSPREE_ENDPOINT.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: 'formspree',
        message:
          'Thank you for reaching out. Your project enquiry has been delivered and we will follow up soon.',
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: 'Unable to reach the Formspree service right now. Please try again shortly.',
        },
        { status: 502 }
      );
    }
  }

  // Option 2: Resend Email API
  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  const contactFromEmail =
    process.env.CONTACT_FROM_EMAIL || 'Yukti Intelligence <no-reply@yuktiintelligence.in>';

  if (resendApiKey && contactToEmail) {
    try {
      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[Yukti Intelligence Enquiry] ${service} — ${company}`,
          text: [
            `New project enquiry from yuktiintelligence.in`,
            ``,
            `Name: ${submission.name}`,
            `Business Email: ${submission.email}`,
            `Company: ${submission.company}`,
            `Service Required: ${submission.service}`,
            `Project Budget: ${submission.budget}`,
            `Expected Timeline: ${submission.timeline}`,
            `Submitted At: ${submission.submittedAt}`,
            ``,
            `Project Description:`,
            submission.description,
          ].join('\n'),
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              'The configured email provider rejected the request. Please verify RESEND_API_KEY and sender domain.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: 'resend',
        message:
          'Thank you for reaching out. Your project enquiry has been delivered and we will follow up soon.',
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: 'Unable to connect to the email delivery service right now. Please try again.',
        },
        { status: 502 }
      );
    }
  }

  // Option 3: Custom Webhook (n8n, Make, Zapier, internal API)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            message: 'The configured webhook endpoint returned an error. Please try again.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: 'webhook',
        message:
          'Thank you for reaching out. Your project enquiry has been received and we will follow up soon.',
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: 'Unable to reach the configured webhook endpoint right now.',
        },
        { status: 502 }
      );
    }
  }

  // Local development console fallback (explicitly opt-in via CONTACT_DEV_MODE=true)
  if (process.env.NODE_ENV !== 'production' && process.env.CONTACT_DEV_MODE === 'true') {
    console.info('[Yukti Intelligence Contact Enquiry — Local Dev Mode]', submission);
    return NextResponse.json({
      ok: true,
      mode: 'dev-console',
      message:
        'Enquiry validated and logged in local development mode. Connect a form provider before deploying to production.',
    });
  }

  // Honest production error if no delivery backend is configured yet
  return NextResponse.json(
    {
      ok: false,
      message:
        'The enquiry delivery service is not yet configured on this deployment. Please set FORMSPREE_ENDPOINT, RESEND_API_KEY + CONTACT_TO_EMAIL, or CONTACT_WEBHOOK_URL in your environment variables.',
    },
    { status: 503 }
  );
}
