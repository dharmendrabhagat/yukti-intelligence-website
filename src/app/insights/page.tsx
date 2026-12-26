import React from 'react';
import { BookOpen } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { InsightsExplorer } from '@/components/InsightsExplorer';
import { CTASection } from '@/components/CTASection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Insights',
  description:
    'Educational articles and practical guides from Yukti Intelligence on AI agents, business automation, and modern website strategy for growing businesses.',
  path: '/insights',
});

export default function InsightsPage() {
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
              { name: 'Insights', href: '/insights' },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">
              Editorial Insights &amp; Guides
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Practical perspectives on AI, automation &amp; modern web engineering
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Clear, jargon-free educational articles written for founders, business owners, and
              operations leaders evaluating practical digital improvements.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Notice */}
      <section className="bg-brand-surface py-5 border-b border-slate-200/70">
        <div className="container-site">
          <div className="flex items-start gap-2.5 text-xs text-brand-muted sm:items-center">
            <BookOpen className="h-4 w-4 shrink-0 text-brand-blue mt-0.5 sm:mt-0" aria-hidden="true" />
            <p>
              All articles published in Insights are original educational guides designed to help
              decision-makers evaluate technology choices—not customer case studies.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Search, Filter & Listing */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <InsightsExplorer />
        </div>
      </section>

      <CTASection
        eyebrow="Apply These Ideas"
        headline="Want to explore how these concepts apply to your own business?"
        description="Share your goals or operational challenges and we will follow up with a practical, honest perspective."
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Our Services"
        secondaryCtaHref="/services"
      />
    </>
  );
}
