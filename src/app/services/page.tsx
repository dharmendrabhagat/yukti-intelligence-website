import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Cloud, GitMerge, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ServiceCard } from '@/components/ServiceCard';
import { CTASection } from '@/components/CTASection';
import { MotionReveal } from '@/components/MotionReveal';
import { SERVICE_PILLARS, APPROACH_STEPS } from '@/data/services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Services',
  description:
    'Explore Yukti Intelligence services: AI & intelligent automation, website and web application development, custom software engineering, API integration, and technology consulting.',
  path: '/services',
});

const CROSS_CUTTING_CAPABILITIES = [
  {
    icon: GitMerge,
    title: 'API Integration & Business Process Automation',
    description:
      'Connect forms, CRMs, billing systems, spreadsheets, and internal databases so information moves reliably without manual re-entry.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Infrastructure Solutions',
    description:
      'Set up clean deployment pipelines, secure hosting environments, monitoring, and right-sized cloud architecture that keeps operational costs predictable.',
  },
];

export default function ServicesPage() {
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
              { name: 'Services', href: '/services' },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">
              Technology Capabilities
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Practical digital services engineered for business clarity
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              AI and intelligent automation lead our practice, supported by modern web
              development, custom software engineering, API integrations, and ongoing technology
              consulting.
            </p>
          </div>
        </div>
      </section>

      {/* Flagship Callout */}
      <section className="bg-brand-surface py-12 border-b border-slate-200/70">
        <div className="container-site">
          <MotionReveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-brand-blue/25 bg-white p-6 shadow-card sm:p-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Flagship Practice
                </span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-navy-900">
                  AI &amp; Intelligent Automation for Real Operations
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  From AI agents and business assistants to document processing and customer
                  support workflows—engineered with clear guardrails and human oversight.
                </p>
              </div>
              <Link
                href="/services/ai-automation"
                className="btn-primary shrink-0"
              >
                Explore AI &amp; Automation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Four Core Service Cards */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="section-eyebrow">Dedicated Service Lines</p>
              <h2 className="section-heading mt-3">
                Four core capabilities, one cohesive technology partner
              </h2>
              <p className="section-subheading mt-4">
                Select any service below to explore detailed capabilities, business use cases,
                and how we structure delivery.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {SERVICE_PILLARS.map((service, index) => (
              <MotionReveal key={service.slug} delay={index * 0.06}>
                <ServiceCard service={service} />
              </MotionReveal>
            ))}
          </div>

          {/* Cross-Cutting Capabilities */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CROSS_CUTTING_CAPABILITIES.map((cap, index) => {
              const Icon = cap.icon;
              return (
                <MotionReveal key={cap.title} delay={index * 0.06}>
                  <div className="flex h-full gap-5 rounded-2xl border border-slate-200/80 bg-brand-surface p-7">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-blue shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-navy-900">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Deliver */}
      <section className="section-padding bg-brand-surface border-t border-slate-200/70">
        <div className="container-site">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="section-eyebrow">Delivery Discipline</p>
              <h2 className="section-heading mt-3">
                How every project moves from brief to production
              </h2>
            </div>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((item, index) => (
              <MotionReveal key={item.step} delay={index * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <span className="font-heading text-xs font-extrabold tracking-[0.18em] text-brand-blue">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {item.detail}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal delay={0.12}>
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                  'Clear scope and transparent milestones before build begins',
                  'Clean, documented codebases you can maintain and own',
                  'Practical guidance—never pushing unnecessary tools or complexity',
                ].map((commitment) => (
                  <div key={commitment} className="flex items-start gap-2.5 text-sm text-brand-ink">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                      aria-hidden="true"
                    />
                    <span>{commitment}</span>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      <CTASection
        eyebrow="Not Sure Where to Start?"
        headline="Tell us what you are trying to solve and we will recommend a practical path."
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Industry Solutions"
        secondaryCtaHref="/solutions"
      />
    </>
  );
}
