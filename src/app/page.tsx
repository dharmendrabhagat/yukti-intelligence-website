import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { ServiceCard } from '@/components/ServiceCard';
import { CTASection } from '@/components/CTASection';
import { MotionReveal } from '@/components/MotionReveal';
import {
  SERVICE_PILLARS,
  WHY_YUKTI_PILLARS,
  FEATURED_SOLUTIONS,
  APPROACH_STEPS,
} from '@/data/services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Yukti Intelligence | Practical Technology. Intelligent Growth.',
  description:
    'Yukti Intelligence helps startups, SMEs, and growing organisations in India and internationally transform ideas into practical digital solutions through AI, automation, websites, and custom software.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Capabilities — Hairline-Divided Architectural Grid */}
      <section className="bg-white py-24 lg:py-28">
        <div className="container-site">
          <MotionReveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  Capabilities
                </p>
                <h2 className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
                  Intelligent systems built around real business outcomes
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-brand-blue"
              >
                All services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-14 grid grid-cols-1 border-t border-l border-slate-200 md:grid-cols-2">
            {SERVICE_PILLARS.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Yukti Intelligence — Asymmetric Editorial Split */}
      <section className="border-y border-slate-200/80 bg-brand-surface py-24 lg:py-28">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                Why Yukti Intelligence
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl lg:leading-[1.12]">
                Disciplined engineering, stripped of unnecessary noise
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-muted">
                Growing businesses do not need hype or over-engineered prototypes. They need
                clear technical thinking, dependable execution, and systems built to last.
              </p>
            </MotionReveal>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200 lg:col-span-7">
              {WHY_YUKTI_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="pt-1 font-heading text-xs font-semibold tracking-[0.2em] text-brand-blue sm:col-span-2">
                    {pillar.number}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-heading text-lg font-bold text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Solutions — Editorial Index */}
      <section className="bg-white py-24 lg:py-28">
        <div className="container-site">
          <MotionReveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  Applied Capabilities
                </p>
                <h2 className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl">
                  Practical problems we help businesses solve
                </h2>
              </div>
              <Link
                href="/solutions"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-brand-blue"
              >
                Explore industry opportunities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-14 divide-y divide-slate-200 border-t border-b border-slate-200">
            {FEATURED_SOLUTIONS.map((item) => (
              <div
                key={item.title}
                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-navy-900">
                    {item.title}
                  </h3>
                </div>
                <div className="lg:col-span-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                    Challenge
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-ink">{item.problem}</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                    Approach
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                    {item.approach}
                  </p>
                </div>
                <div className="lg:col-span-1 lg:text-right">
                  <Link
                    href={item.serviceHref}
                    aria-label={`View related service for ${item.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center border border-slate-200 text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Approach — Horizontal Architectural Rail */}
      <section className="bg-navy-900 py-24 text-white lg:py-28">
        <div className="container-site">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-cyan">
                Methodology
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
                Discover &rarr; Strategise &rarr; Build &rarr; Improve
              </h2>
            </div>
          </MotionReveal>

          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/15 pt-10 md:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((stage) => (
              <div key={stage.step}>
                <span className="font-heading text-xs font-semibold tracking-[0.2em] text-brand-cyan">
                  {stage.step}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold text-white">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. About Preview — Hairline Mission & Vision */}
      <section className="bg-brand-surface py-24 lg:py-28">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                Philosophy
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-900 sm:text-4xl lg:leading-[1.15]">
                Rooted in &ldquo;Yukti&rdquo;—insight turned into practical execution.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-brand-muted">
                <em>Yukti</em> represents an intelligent approach, reasoned insight, or
                resourceful solution. We partner with startups, SMEs, and growing organisations
                with the quiet discipline of a serious engineering firm.
              </p>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-brand-blue"
                >
                  About Yukti Intelligence
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>

            <div className="grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:col-span-6 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-blue">
                  Mission
                </p>
                <p className="mt-4 font-heading text-xl font-bold leading-snug text-navy-900">
                  &ldquo;To make technology practical, accessible and valuable for
                  businesses.&rdquo;
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-blue">
                  Vision
                </p>
                <p className="mt-4 font-heading text-xl font-bold leading-snug text-navy-900">
                  &ldquo;To help businesses grow through thoughtful innovation and intelligent
                  digital solutions.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Executive Contact CTA */}
      <CTASection />
    </>
  );
}
