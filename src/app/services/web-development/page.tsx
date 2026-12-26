import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Globe,
  Layout,
  Target,
  AppWindow,
  RefreshCcw,
  Wrench,
  CheckCircle2,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ResponsiveDeviceMockup } from '@/components/ResponsiveDeviceMockup';
import { CTASection } from '@/components/CTASection';
import { MotionReveal } from '@/components/MotionReveal';
import { buildPageMetadata, getServiceJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Website & Web Development',
  description:
    'Modern business websites, corporate sites, lead-generation landing pages, web applications, redesigns, and website maintenance by Yukti Intelligence.',
  path: '/services/web-development',
  keywords: [
    'website development services',
    'corporate website development India',
    'lead generation website',
    'custom web application development',
  ],
});

const WEB_CAPABILITIES = [
  {
    icon: Globe,
    title: 'Business Websites',
    description:
      'Clear, trustworthy websites tailored for growing businesses to showcase offerings, answer key visitor questions, and generate enquiries.',
  },
  {
    icon: Building2,
    title: 'Corporate Websites',
    description:
      'Multi-page editorial corporate platforms with structured information architecture, strong brand presence, and scalable content foundations.',
  },
  {
    icon: Layout,
    title: 'Landing Pages',
    description:
      'Focused, fast-loading campaign and service landing pages structured to communicate value clearly without visual clutter.',
  },
  {
    icon: Target,
    title: 'Lead-Generation Websites',
    description:
      'Conversion-oriented user journeys paired with validated enquiry forms connected directly to your email, CRM, or workflow tools.',
  },
  {
    icon: AppWindow,
    title: 'Web Applications',
    description:
      'Interactive browser-based portals, dashboards, and customer tools built with modern React, Next.js, and TypeScript architectures.',
  },
  {
    icon: RefreshCcw,
    title: 'Website Redesign',
    description:
      'Modernise outdated, slow, or hard-to-maintain websites with cleaner visual hierarchy, mobile responsiveness, and technical SEO.',
  },
  {
    icon: Wrench,
    title: 'Website Maintenance',
    description:
      'Ongoing updates, dependency hygiene, performance checks, and content enhancements so your website stays dependable over time.',
  },
];

const ENGINEERING_STANDARDS = [
  'Responsive layouts verified across desktop, tablet, and mobile screens',
  'Semantic HTML, clean URL structures, metadata, and sitemap configuration for SEO',
  'Accessible colour contrast, keyboard navigation, and clear form feedback',
  'Maintainable component architecture built for future growth rather than lock-in',
];

export default function WebDevelopmentPage() {
  const serviceJsonLd = getServiceJsonLd({
    name: 'Website & Web Development',
    description:
      'Business websites, corporate websites, landing pages, lead-generation sites, web applications, redesigns, and maintenance.',
    path: '/services/web-development',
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
              { name: 'Website & Web Development', href: '/services/web-development' },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">
              Digital Presence &amp; Web Engineering
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Website &amp; Web Development
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              We design and engineer fast, credible websites and modern web applications that
              reflect the quality of your business and turn visitor attention into meaningful
              conversations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact?service=web-development" className="btn-primary">
                Build Your Website
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/insights/why-every-growing-business-needs-a-professional-website" className="btn-secondary-dark">
                Read Our Web Strategy Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Desktop & Mobile Mockup */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <MotionReveal>
            <ResponsiveDeviceMockup />
          </MotionReveal>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section-padding bg-brand-surface border-y border-slate-200/70">
        <div className="container-site">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="section-eyebrow">What We Deliver</p>
              <h2 className="section-heading mt-3">
                Web solutions tailored to your stage of growth
              </h2>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WEB_CAPABILITIES.map((item, index) => {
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

      {/* Engineering Standards */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <MotionReveal>
            <div className="rounded-3xl border border-slate-200 bg-brand-surface p-8 sm:p-10">
              <p className="section-eyebrow">Built to Last</p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                Quality fundamentals included in every web build
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {ENGINEERING_STANDARDS.map((point) => (
                  <div key={point} className="flex items-start gap-3 text-sm text-brand-ink">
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
        eyebrow="Website & Web Development"
        headline="Ready to launch or upgrade your business website?"
        description="Share your goals, target audience, and timeline. We will outline a clean, practical plan for your website or web application."
        primaryCtaLabel="Build Your Website"
        primaryCtaHref="/contact?service=web-development"
        secondaryCtaLabel="Explore All Services"
        secondaryCtaHref="/services"
      />
    </>
  );
}
