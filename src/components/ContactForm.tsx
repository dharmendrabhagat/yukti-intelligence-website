'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RotateCcw,
} from 'lucide-react';

export const SERVICE_OPTIONS = [
  'AI & Automation',
  'Website Development',
  'Custom Software',
  'Technology Consulting',
  'Other',
] as const;

const BUDGET_OPTIONS = [
  '',
  'Exploring / Not yet defined',
  'Under ₹1,50,000 (or under $2,000)',
  '₹1,50,000 – ₹5,00,000 ($2,000 – $6,000)',
  '₹5,00,000 – ₹15,00,000 ($6,000 – $18,000)',
  'Above ₹15,00,000 ($18,000+)',
] as const;

const TIMELINE_OPTIONS = [
  '',
  'Flexible / Exploring options',
  'Within 2–4 weeks',
  '1–3 months',
  '3+ months',
] as const;

interface FormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  website: string; // Honeypot field
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  description?: string;
}

const SERVICE_QUERY_MAP: Record<string, string> = {
  'ai-automation': 'AI & Automation',
  'web-development': 'Website Development',
  'custom-software': 'Custom Software',
  'technology-consulting': 'Technology Consulting',
};

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  company: '',
  service: 'AI & Automation',
  budget: '',
  timeline: '',
  description: '',
  website: '',
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');
  const [providerMode, setProviderMode] = useState<string>('');

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam && SERVICE_QUERY_MAP[serviceParam]) {
      setValues((prev) => ({
        ...prev,
        service: SERVICE_QUERY_MAP[serviceParam],
      }));
    }
  }, [searchParams]);

  function validate(data: FormValues): FormErrors {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your business email address.';
    } else if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.company.trim() || data.company.trim().length < 2) {
      nextErrors.company = 'Please enter your company or organisation name.';
    }

    if (!data.service) {
      nextErrors.service = 'Please select the service you require.';
    }

    if (!data.description.trim() || data.description.trim().length < 20) {
      nextErrors.description =
        'Please share at least a brief overview of your project (20+ characters).';
    }

    return nextErrors;
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
      setServerMessage('');
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          service: values.service,
          budget: values.budget,
          timeline: values.timeline,
          description: values.description.trim(),
          website: values.website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        mode?: string;
        errors?: FormErrors;
      };

      if (!response.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setStatus('error');
        setServerMessage(
          payload.message ||
            'We could not submit your enquiry right now. Please check your details and try again.'
        );
        return;
      }

      setStatus('success');
      setProviderMode(payload.mode || '');
      setServerMessage(
        payload.message ||
          'Thank you for your enquiry. Your project details have been received.'
      );
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus('error');
      setServerMessage(
        'A network error occurred while sending your enquiry. Please check your connection and try again.'
      );
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-navy-900"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-heading text-2xl font-bold text-navy-900">
          Enquiry Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-brand-ink">
          {serverMessage}
        </p>
        {providerMode === 'dev-console' && (
          <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
            <strong>Local development mode:</strong> No external form provider is configured yet,
            so this submission was validated and logged to your server console. Configure{' '}
            <code>FORMSPREE_ENDPOINT</code>, <code>RESEND_API_KEY</code>, or{' '}
            <code>CONTACT_WEBHOOK_URL</code> in <code>.env.local</code> before production launch.
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setServerMessage('');
            setProviderMode('');
          }}
          className="btn-secondary-light mt-6 py-2.5 px-4 text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot field for bot filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      {status === 'error' && serverMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Unable to submit enquiry</p>
            <p className="mt-1 text-xs leading-relaxed text-rose-800">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-navy-900"
          >
            Name <span className="text-brand-blue">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={handleChange}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.name
                ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-200'
                : 'border-slate-300 bg-white focus:border-brand-blue focus:ring-brand-blue/15'
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.name}
            </p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-navy-900"
          >
            Business Email <span className="text-brand-blue">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.email
                ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-200'
                : 'border-slate-300 bg-white focus:border-brand-blue focus:ring-brand-blue/15'
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Company */}
        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-semibold text-navy-900"
          >
            Company <span className="text-brand-blue">*</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            value={values.company}
            onChange={handleChange}
            placeholder="Company or organisation name"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'contact-company-error' : undefined}
            className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.company
                ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-200'
                : 'border-slate-300 bg-white focus:border-brand-blue focus:ring-brand-blue/15'
            }`}
          />
          {errors.company && (
            <p id="contact-company-error" className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.company}
            </p>
          )}
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-semibold text-navy-900"
          >
            Service Required <span className="text-brand-blue">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={values.service}
            onChange={handleChange}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'contact-service-error' : undefined}
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="contact-service-error" className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Project Budget (Optional) */}
        <div>
          <label
            htmlFor="contact-budget"
            className="block text-sm font-semibold text-navy-900"
          >
            Project Budget <span className="font-normal text-brand-muted">(Optional)</span>
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={values.budget}
            onChange={handleChange}
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          >
            <option value="">Select an indicative range</option>
            {BUDGET_OPTIONS.filter(Boolean).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Expected Timeline (Optional) */}
        <div>
          <label
            htmlFor="contact-timeline"
            className="block text-sm font-semibold text-navy-900"
          >
            Expected Timeline <span className="font-normal text-brand-muted">(Optional)</span>
          </label>
          <select
            id="contact-timeline"
            name="timeline"
            value={values.timeline}
            onChange={handleChange}
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          >
            <option value="">Select target timeline</option>
            {TIMELINE_OPTIONS.filter(Boolean).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="contact-description"
          className="block text-sm font-semibold text-navy-900"
        >
          Project Description <span className="text-brand-blue">*</span>
        </label>
        <textarea
          id="contact-description"
          name="description"
          rows={5}
          required
          value={values.description}
          onChange={handleChange}
          placeholder="Describe the problem you want to solve, the workflow or platform you have in mind, and any key goals."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'contact-description-error' : undefined}
          className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
            errors.description
              ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-200'
              : 'border-slate-300 bg-white focus:border-brand-blue focus:ring-brand-blue/15'
          }`}
        />
        {errors.description && (
          <p id="contact-description-error" className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.description}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-brand-muted">
          Required fields are marked with <span className="text-brand-blue">*</span>.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary w-full sm:w-auto"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Enquiry...
            </>
          ) : (
            <>
              Submit Project Enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
