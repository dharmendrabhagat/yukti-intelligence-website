import React from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SolutionsExplorer } from '@/components/SolutionsExplorer';
import { CTASection } from '@/components/CTASection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Solutions & Industries',
  description:
    'Explore practical AI, automation, web, and custom software opportunities for startups, SMEs, professional services, healthcare technology, e-commerce, and internal business operations.',
  path: '/solutions',
});

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-navy-900 py-20 text-white lg:py-24">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Solutions & Industries', href: '/solutions' },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-cyan">
              Sectors &amp; Use Cases We Can Serve
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold sm:text-5xl">
              Practical technology opportunities across growing industries
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Presented as capability guidance for sectors Yukti Intelligence is structured to
              serve—never claiming fabricated past engagements.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-site">
          <SolutionsExplorer />
        </div>
      </section>

      <CTASection
        eyebrow="Tailored to Your Business"
        headline="Operating in a specialised niche or hybrid workflow?"
        description="Tell us how your organisation works today. We will help identify the highest-value opportunities for AI, web engineering, or custom software."
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Our Services"
        secondaryCtaHref="/services"
      />
    </>
  );
}
