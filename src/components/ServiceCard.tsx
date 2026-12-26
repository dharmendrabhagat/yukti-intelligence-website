import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ServicePillar } from '@/data/services';

interface ServiceCardProps {
  service: ServicePillar;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const num = `0${index + 1}`;

  return (
    <article className="group flex h-full flex-col justify-between border-r border-b border-slate-200 bg-white p-8 transition-colors duration-200 hover:bg-brand-surface/70 sm:p-10">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-heading text-xs font-semibold tracking-[0.2em] text-brand-muted">
            {num}
          </span>
          {service.flagship && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
              Flagship
            </span>
          )}
        </div>

        <h3 className="mt-5 font-heading text-2xl font-bold text-navy-900 transition-colors group-hover:text-brand-blue">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-brand-muted">
          {service.summary}
        </p>

        <ul className="mt-6 space-y-2 text-sm text-brand-ink">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <span
                className="h-1 w-1 shrink-0 rounded-full bg-brand-blue"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-2">
        <Link
          href={service.href}
          className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-navy-900 transition-colors group-hover:text-brand-blue"
        >
          <span>Explore {service.shortTitle}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
