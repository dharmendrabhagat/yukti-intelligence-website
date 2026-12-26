import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MotionReveal } from './MotionReveal';

interface CTASectionProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function CTASection({
  eyebrow = 'Start a Conversation',
  headline = 'Ready to build practical technology that moves your business forward?',
  description = 'Tell us about your operational bottleneck, web platform, or software idea. We will respond with an honest assessment and clear next steps.',
  primaryCtaLabel = 'Discuss Your Project',
  primaryCtaHref = '/contact',
  secondaryCtaLabel = 'Explore Services',
  secondaryCtaHref = '/services',
}: CTASectionProps) {
  return (
    <section className="border-t border-slate-200/80 bg-navy-900 text-white">
      <div className="container-site py-20 lg:py-24">
        <MotionReveal>
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-cyan">
                {eyebrow}
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
                {headline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
              <Link
                href={primaryCtaHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-brand-cyan"
              >
                {primaryCtaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {secondaryCtaLabel && secondaryCtaHref && (
                <Link
                  href={secondaryCtaHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50"
                >
                  {secondaryCtaLabel}
                </Link>
              )}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
