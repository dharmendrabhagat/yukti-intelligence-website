import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
  Layers,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { MotionReveal } from '@/components/MotionReveal';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Us',
  description:
    'Learn about Yukti Intelligence—our philosophy, the meaning behind the name Yukti, our mission and vision, and how we help startups and SMEs build practical digital solutions.',
  path: '/about',
});

const DIFFERENTIATORS = [
  {
    icon: Target,
    title: 'Clarity Before Code',
    description:
      'We take time to understand the business problem and operational workflow before recommending software, AI models, or integrations.',
  },
  {
    icon: Lightbulb,
    title: 'Pragmatic AI Adoption',
    description:
      'We recommend AI where it meaningfully removes manual work—and traditional, deterministic software where simpler engineering is faster and safer.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest, Transparent Partnership',
    description:
      'No exaggerated promises, hidden complexity, or inflated jargon. You receive straightforward technical guidance and maintainable deliverables.',
  },
  {
    icon: Layers,
    title: 'End-to-End Capability',
    description:
      'Because we combine AI automation, web engineering, custom software, and consulting, your digital systems are designed to work cleanly together.',
  },
];

const AUDIENCE_GROUPS = [
  {
    title: 'Startups & Founders',
    detail:
      'Early-stage teams translating product ideas into credible web platforms, MVPs, and lean automated operations.',
  },
  {
    title: 'Small & Medium Businesses (SMEs)',
    detail:
      'Growing businesses looking to modernise their online presence, reduce repetitive manual work, and connect everyday tools.',
  },
  {
    title: 'Growing Organisations',
    detail:
      'Operations-focused teams in India and international markets seeking custom internal software, API integrations, and dependable technical support.',
  },
];

export default function AboutPage() {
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
              { name: 'About Us', href: '/about' },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">
              About Yukti Intelligence
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Practical Technology. Intelligent Growth.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Yukti Intelligence is an emerging technology solutions company dedicated to helping
              businesses solve real operational problems through AI, automation, modern web
              engineering, and custom software.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story & Meaning of Yukti */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-7">
              <p className="section-eyebrow">Our Story</p>
              <h2 className="section-heading mt-3">
                Bridging the gap between modern technology and everyday business needs
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-brand-ink">
                <p>
                  Modern businesses—especially startups, small businesses, and growing SMEs—often
                  face an uncomfortable choice. On one side are over-engineered enterprise systems
                  built for giant budgets; on the other are quick, disconnected templates that
                  break down as soon as operations grow.
                </p>
                <p>
                  Yukti Intelligence was created to offer a clearer third path: thoughtful,
                  production-grade technology tailored to the actual scale and priorities of your
                  business. From intelligent AI workflows to dependable corporate websites and
                  custom backend software, we focus on solutions that earn their keep every day.
                </p>
                <p className="text-brand-muted">
                  Based in India and built to serve both Indian and international clients, we
                  operate with the discipline of a serious engineering consultancy while staying
                  approachable, transparent, and grounded in practical results.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/90 bg-brand-surface p-8 shadow-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-brand-cyan">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                  The Meaning Behind the Name
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-navy-900">
                  What &ldquo;Yukti&rdquo; Means
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-brand-ink">
                  <strong>Yukti</strong> (युक्ति) conveys an intelligent idea, reasoned insight,
                  resourceful method, or practical solution. It is not innovation for show—it is
                  applying clear thinking to solve a real-world challenge effectively.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                  Paired with <strong>Intelligence</strong>, our name reflects both modern AI
                  capabilities and the human engineering judgment required to make technology
                  genuinely useful.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Philosophy */}
      <section className="section-padding bg-brand-surface border-y border-slate-200/70">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            <MotionReveal>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-8 shadow-card">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                  Mission
                </p>
                <h2 className="mt-4 font-heading text-2xl font-bold leading-snug text-navy-900">
                  &ldquo;To make technology practical, accessible and valuable for
                  businesses.&rdquo;
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                  We demystify AI, automation, and software engineering so business leaders can
                  adopt modern tools with clarity and confidence.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.07}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-8 shadow-card">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                  Vision
                </p>
                <h2 className="mt-4 font-heading text-2xl font-bold leading-snug text-navy-900">
                  &ldquo;To help businesses grow through thoughtful innovation and intelligent
                  digital solutions.&rdquo;
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                  Growth lasts when supported by strong digital foundations that adapt smoothly
                  as teams, customers, and ambitions expand.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.14}>
              <div className="flex h-full flex-col rounded-2xl border border-navy-800 bg-navy-900 p-8 text-white shadow-card">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan">
                  Our Philosophy
                </p>
                <h2 className="mt-4 font-heading text-2xl font-bold leading-snug text-white">
                  Turning ideas into intelligent digital solutions.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Good technology should feel calm, reliable, and purposeful. We prioritise
                  maintainability, clear communication, and continuous improvement over fleeting
                  trends.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Our Approach to Technology & What Makes Us Different */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="section-eyebrow">What Makes Our Approach Different</p>
              <h2 className="section-heading mt-3">
                Our approach to technology
              </h2>
              <p className="section-subheading mt-4">
                We treat every engagement as a collaborative engineering partnership—anchored in
                real operational constraints, clean architecture, and long-term usability.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {DIFFERENTIATORS.map((item, index) => {
              const Icon = item.icon;
              return (
                <MotionReveal key={item.title} delay={index * 0.06}>
                  <div className="card-surface flex h-full gap-5 p-7">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-surface text-brand-blue">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-navy-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="section-padding bg-brand-surface border-t border-slate-200/70">
        <div className="container-site">
          <MotionReveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="section-eyebrow">Who We Work With</p>
                <h2 className="section-heading mt-3">
                  Built for ambitious businesses ready to modernise
                </h2>
              </div>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 font-heading text-sm font-bold text-brand-blue hover:text-brand-blue-dark transition-colors shrink-0"
              >
                Explore sector opportunities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {AUDIENCE_GROUPS.map((group, index) => (
              <MotionReveal key={group.title} delay={index * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-7 shadow-card">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-navy-900">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                    {group.detail}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Work With Us"
        headline="Let’s discuss how practical technology can support your next stage of growth."
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Our Services"
        secondaryCtaHref="/services"
      />
    </>
  );
}
