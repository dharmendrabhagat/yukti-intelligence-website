import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  LifeBuoy,
  Cloud,
  Wrench,
  GitMerge,
  Map,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { MotionReveal } from '@/components/MotionReveal';
import { buildPageMetadata, getServiceJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Technology Consulting & Support',
  description:
    'Technical consulting, application support, cloud and infrastructure guidance, system integration, troubleshooting, and technology planning for startups and SMEs.',
  path: '/services/technology-consulting',
  keywords: [
    'technology consulting',
    'cloud and infrastructure guidance',
    'application support services',
    'system integration consulting India',
  ],
});

const CONSULTING_CAPABILITIES = [
  {
    icon: Compass,
    title: 'Technical Consulting',
    description:
      'Objective architecture reviews, build-vs-buy assessments, and clear technical guidance for founders and business leaders.',
  },
  {
    icon: LifeBuoy,
    title: 'Application Support',
    description:
      'Reliable ongoing support for production websites, internal applications, and integrated workflows so issues are resolved promptly.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Infrastructure Guidance',
    description:
      'Practical advice on hosting, deployment workflows, domain and DNS setup, security hygiene, and right-sized cloud costs.',
  },
  {
    icon: Wrench,
    title: 'Technical Troubleshooting',
    description:
      'Methodical root-cause investigation for performance bottlenecks, broken integrations, deployment failures, and data sync issues.',
  },
  {
    icon: GitMerge,
    title: 'System Integration',
    description:
      'Plan and execute clean connections between your websites, CRMs, email platforms, databases, and automation tools.',
  },
  {
    icon: Map,
    title: 'Technology Planning',
    description:
      'Phased digital roadmaps that prioritise high-impact improvements first and avoid unnecessary spend or vendor lock-in.',
  },
  {
    icon: TrendingUp,
    title: 'Operational Improvements',
    description:
      'Identify practical ways to reduce manual effort, tighten reliability, and modernise everyday technical operations.',
  },
];

export default function TechnologyConsultingPage() {
  const serviceJsonLd = getServiceJsonLd({
    name: 'Technology Consulting & Support',
    description:
      'Technical consulting, application support, cloud guidance, troubleshooting, system integration, and technology planning.',
    path: '/services/technology-consulting',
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
              {
                name: 'Technology Consulting & Support',
                href: '/services/technology-consulting',
              },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">
              Advisory &amp; Reliability
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Technology Consulting &amp; Support
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Make confident technology decisions without guesswork. We provide pragmatic
              architecture advice, cloud guidance, system integration, and dependable technical
              support.
            </p>
            <div className="mt-8">
              <Link href="/contact?service=technology-consulting" className="btn-primary">
                Talk to a Technology Consultant
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="section-eyebrow">Advisory &amp; Support Scope</p>
              <h2 className="section-heading mt-3">
                Pragmatic guidance at every stage of your digital roadmap
              </h2>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CONSULTING_CAPABILITIES.map((item, index) => {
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

      {/* Engagement Clarity */}
      <section className="section-padding bg-brand-surface border-y border-slate-200/70">
        <div className="container-site">
          <MotionReveal>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card sm:p-10">
              <p className="section-eyebrow">How We Advise</p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                Straightforward recommendations rooted in business reality
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 text-sm text-brand-ink">
                {[
                  'Plain-language explanations of trade-offs, costs, and technical risks',
                  'Vendor-neutral advice focused on what fits your team and budget',
                  'Actionable next steps you can execute immediately or partner with us to build',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      <CTASection
        eyebrow="Technology Consulting & Support"
        headline="Need a grounded technical perspective before your next move?"
        description="Whether you are planning a new system, untangling an integration issue, or modernising existing tools, we are ready to help."
        primaryCtaLabel="Talk to a Technology Consultant"
        primaryCtaHref="/contact?service=technology-consulting"
        secondaryCtaLabel="Explore All Services"
        secondaryCtaHref="/services"
      />
    </>
  );
}
