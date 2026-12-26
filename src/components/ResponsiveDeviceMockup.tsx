'use client';

import React, { useState } from 'react';

type MockupMode = 'corporate' | 'leadgen' | 'webapp';

const MODES: {
  id: MockupMode;
  label: string;
  url: string;
  pill: string;
  headline: string;
  subline: string;
  blocks: string[];
}[] = [
  {
    id: 'corporate',
    label: 'Corporate Website',
    url: 'company-domain.in',
    pill: 'Brand Architecture',
    headline: 'Structured Digital Presence for Decision-Makers',
    subline: 'Clear positioning, dedicated service pages, and fast editorial reading.',
    blocks: ['Executive Overview', 'Service Architecture', 'Insights & Resources'],
  },
  {
    id: 'leadgen',
    label: 'Lead-Generation Site',
    url: 'solutions.company-domain.in',
    pill: 'Conversion Flow',
    headline: 'Focused Pages Built for Qualified Enquiries',
    subline: 'Scannable value propositions paired with friction-free enquiry forms.',
    blocks: ['Clear Value Proposition', 'Validated Enquiry Form', 'Instant Routing'],
  },
  {
    id: 'webapp',
    label: 'Web Application',
    url: 'app.company-domain.in',
    pill: 'Application UI',
    headline: 'Responsive Portal for Customers & Internal Teams',
    subline: 'Clean navigation, structured views, and reliable API-backed workflows.',
    blocks: ['Role-Based Views', 'Structured Records', 'API-Synced Actions'],
  },
];

export function ResponsiveDeviceMockup() {
  const [mode, setMode] = useState<MockupMode>('corporate');
  const active = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
            Responsive Interfaces
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900">
            Desktop precision paired with mobile clarity
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Interface types">
          {MODES.map((item) => {
            const selected = item.id === mode;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMode(item.id)}
                className={`px-4 py-2 text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-300 bg-white text-brand-ink hover:border-navy-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
        {/* Desktop Frame */}
        <div className="lg:col-span-8 border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-brand-muted">
            <span>Desktop</span>
            <span className="font-mono text-[11px]">https://{active.url}</span>
          </div>
          <div className="p-6 sm:p-8">
            <div className="bg-navy-900 p-7 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-cyan">
                {active.pill}
              </p>
              <p className="mt-3 font-heading text-xl font-bold">{active.headline}</p>
              <p className="mt-2 text-xs text-slate-300">{active.subline}</p>
            </div>
            <div className="mt-5 grid grid-cols-1 border-t border-l border-slate-200 sm:grid-cols-3">
              {active.blocks.map((block, index) => (
                <div key={block} className="border-r border-b border-slate-200 p-4">
                  <span className="text-[10px] font-semibold text-brand-blue">
                    0{index + 1}
                  </span>
                  <p className="mt-1 font-heading text-xs font-bold text-navy-900">{block}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Frame */}
        <div className="lg:col-span-4">
          <div className="mx-auto max-w-[260px] border-2 border-navy-900 bg-white">
            <div className="bg-navy-900 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
              Mobile Viewport
            </div>
            <div className="p-4">
              <div className="bg-navy-900 p-4 text-white">
                <span className="text-[9px] font-semibold uppercase tracking-wider text-brand-cyan">
                  {active.pill}
                </span>
                <p className="mt-1.5 font-heading text-sm font-bold leading-snug">
                  {active.headline}
                </p>
              </div>
              <div className="mt-3 divide-y divide-slate-200 border border-slate-200">
                {active.blocks.map((block) => (
                  <div
                    key={block}
                    className="px-3 py-2.5 text-[11px] font-semibold text-navy-900"
                  >
                    {block}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
