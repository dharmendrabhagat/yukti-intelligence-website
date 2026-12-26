import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Server,
  GitBranch,
  Database,
  ShieldCheck,
  RefreshCw,
  Wrench,
  CheckCircle2,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { MotionReveal } from '@/components/MotionReveal';
import { buildPageMetadata, getServiceJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Custom Software Development',
  description:
    'Custom business applications, backend engineering, API development and integration, database solutions, internal tools, and legacy software improvements by Yukti Intelligence.',
  path: '/services/software-development',
  keywords: [
    'custom software development',
    'API development and integration',
    'internal business tools',
    'backend development India',
  ],
});

const SOFTWARE_CAPABILITIES = [
  {
    icon: Code2,
    title: 'Custom Business Applications',
    description:
      'Purpose-built web and operational software engineered around your specific business rules, roles, and reporting needs.',
  },
  {
    icon: Server,
    title: 'Backend Development',
    description:
      'Dependable server-side architectures, authentication flows, background workers, and clean business logic designed for reliability.',
  },
  {
    icon: GitBranch,
    title: 'API Development & Integration',
    description:
      'Design new REST/JSON APIs and connect third-party SaaS platforms, payment gateways, CRMs, and internal systems cleanly.',
  },
  {
    icon: Database,
    title: 'Database Solutions',
    description:
      'Structured relational and document data modelling, query optimisation, migrations, and disciplined backup practices.',
  },
  {
    icon: ShieldCheck,
    title: 'Application Maintenance',
    description:
      'Structured bug resolution, security updates, dependency upgrades, and steady feature iterations for existing applications.',
  },
  {
    icon: RefreshCw,
    title: 'Legacy Application Improvements',
    description:
      'Incremental modernisation of aging business software—improving stability, usability, and integration without risky full-stop rewrites.',
  },
  {
    icon: Wrench,
    title: 'Internal Business Tools',
    description:
      'Admin portals, approval trackers, operational dashboards, and data management interfaces that replace fragile spreadsheet chains.',
  },
];

export default function SoftwareDevelopmentPage() {
  const serviceJsonLd = getServiceJsonLd({
    name: 'Custom Software Development',
    description:
      'Custom business applications, backend development, API integration, database solutions, legacy improvements, and internal tools.',
    path: '/services/software-development',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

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
              { name: 'Custom Software Development', href: '/services/software-development' },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">
              Software Engineering
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Custom Software Development
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Software engineered around how your organisation actually operates—replacing manual
              workarounds, bridging disconnected systems, and giving your team dependable tools.
            </p>
            <div className="mt-8">
              <Link href="/contact?service=custom-software" className="btn-primary">
                Discuss Your Software Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Tailored Software Matters */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-6">
              <p className="section-eyebrow">Workflow Fit</p>
              <h2 className="section-heading mt-3">
                Why software tailored to your workflows outperforms rigid workarounds
              </h2>
              <p className="mt-5 text-base leading-relaxed text-brand-ink">
                Off-the-shelf tools are a great starting point, yet growing businesses frequently
                reach a point where teams spend hours bending their real processes to fit generic
                software—or stitching together fragile spreadsheets to fill the gaps.
              </p>
              <p className="mt-4 text-base leading-relaxed text-brand-muted">
                Custom software does not mean building everything from scratch. It means building
                the focused applications, APIs, and internal tools that match your exact
                operational logic while integrating cleanly with the tools you already rely on.
              </p>
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200 bg-brand-surface p-8 shadow-card">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                  Signs It Is Time for Custom Software
                </p>
                <ul className="mt-5 space-y-4 text-sm text-brand-ink">
                  {[
                    'Critical operational data is copied manually across multiple spreadsheets and apps.',
                    'Your team relies on workarounds because existing tools cannot reflect your approval or pricing rules.',
                    'An older internal application is slowing staff down or becoming difficult to maintain.',
                    'You need a dependable customer or partner portal connected to live business data.',
                  ].map((sign) => (
                    <li key={sign} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
                        aria-hidden="true"
                      />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 7 Core Software Capabilities */}
      <section className="section-padding bg-brand-surface border-y border-slate-200/70">
        <div className="container-site">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="section-eyebrow">Engineering Scope</p>
              <h2 className="section-heading mt-3">
                Custom software capabilities
              </h2>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SOFTWARE_CAPABILITIES.map((item, index) => {
              const Icon = item.icon;
              return (
                <MotionReveal key={item.title} delay={index * 0.05}>
                  <div className="card-surface flex h-full flex-col p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-surface text-brand-blue">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                      {item.description}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Custom Software Development"
        headline="Need software or integrations built around your business workflow?"
        description="Tell us about your current systems and what is slowing your team down. We will outline a right-sized, maintainable engineering approach."
        primaryCtaLabel="Discuss Your Software Project"
        primaryCtaHref="/contact?service=custom-software"
        secondaryCtaLabel="Explore AI & Automation"
        secondaryCtaHref="/services/ai-automation"
      />
    </>
  );
}
