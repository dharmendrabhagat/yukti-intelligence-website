import React from 'react';
import { Mail, LifeBuoy, Globe, Clock, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact Us',
  description:
    'Reach out directly to Yukti Intelligence for project enquiries, AI automation, web development, custom software, or technical support.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid-48 opacity-75"
          aria-hidden="true"
        />
        <div className="container-site relative z-10">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Contact', href: '/contact' },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">
              Start a Conversation
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Reach out directly to Yukti Intelligence
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Whether you have a project brief, an operational workflow to automate, or need
              technical assistance, email our team directly and we will respond with clear,
              practical next steps.
            </p>
          </div>
        </div>
      </section>

      {/* Direct Email Cards */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Project Enquiries */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-8 shadow-card sm:p-10">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-surface text-brand-blue">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                  Project Enquiries &amp; Contact
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900">
                  Start a new project
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  For AI &amp; intelligent automation, website development, custom software, or
                  technology consulting discussions.
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="mt-6 inline-block break-all font-heading text-xl font-bold text-navy-900 transition-colors hover:text-brand-blue"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
              <div className="mt-8">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}?subject=Project%20Enquiry%20%E2%80%94%20Yukti%20Intelligence`}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Email Us
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Support */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-8 shadow-card sm:p-10">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-surface text-brand-blue">
                  <LifeBuoy className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                  Technical &amp; General Support
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900">
                  Need help or support?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  For ongoing application support, technical assistance, maintenance questions, or
                  any other general enquiries.
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="mt-6 inline-block break-all font-heading text-xl font-bold text-navy-900 transition-colors hover:text-brand-blue"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
              </div>
              <div className="mt-8">
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}?subject=Support%20Request%20%E2%80%94%20Yukti%20Intelligence`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-brand-blue hover:text-brand-blue"
                >
                  Email Support
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Supporting Details Row */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-surface text-brand-blue">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading text-base font-bold text-navy-900">
                    India &amp; International Clients
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                    Remote-first collaboration structured around clear milestones and transparent
                    communication.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card">
              <div className="flex items-center gap-2 text-brand-blue">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-navy-900">
                  What Happens Next
                </h2>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm text-brand-ink">
                {[
                  'We review your message and note any clarifying questions.',
                  'We arrange a focused call to align on goals and scope.',
                  'You receive a clear recommendation—with zero pressure.',
                ].map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}