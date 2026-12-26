'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { INDUSTRY_SOLUTIONS } from '@/data/solutions';

export function SolutionsExplorer() {
  const [activeId, setActiveId] = useState<string>(INDUSTRY_SOLUTIONS[0].id);
  const activeSolution =
    INDUSTRY_SOLUTIONS.find((s) => s.id === activeId) ?? INDUSTRY_SOLUTIONS[0];

  return (
    <div>
      {/* Sector Selector Strip */}
      <div
        role="tablist"
        aria-label="Industries and sectors"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-6"
      >
        {INDUSTRY_SOLUTIONS.map((solution) => {
          const selected = solution.id === activeId;
          return (
            <button
              key={solution.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(solution.id)}
              className={`px-4 py-2.5 text-xs font-semibold transition-colors ${
                selected
                  ? 'bg-navy-900 text-white'
                  : 'border border-slate-200 bg-white text-brand-ink hover:border-navy-900'
              }`}
            >
              {solution.sector}
            </button>
          );
        })}
      </div>

      {/* Active Sector Editorial Panel */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-blue">
            {activeSolution.sector}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-900">
            {activeSolution.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-muted">
            {activeSolution.overview}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {activeSolution.recommendedServices.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className="inline-flex items-center gap-1.5 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                {svc.label}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-muted">
              Common Friction Points
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-brand-ink">
              {activeSolution.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400"
                    aria-hidden="true"
                  />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
              Practical Opportunities
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-brand-ink">
              {activeSolution.opportunities.map((opportunity) => (
                <li key={opportunity} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                    aria-hidden="true"
                  />
                  <span>{opportunity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
