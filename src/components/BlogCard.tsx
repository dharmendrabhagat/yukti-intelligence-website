import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Article } from '@/data/articles';

interface BlogCardProps {
  article: Article;
}

export function BlogCard({ article }: BlogCardProps) {
  return (
    <article className="group grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
          {article.category}
        </p>
        <p className="mt-1.5 text-xs text-brand-muted">
          {article.displayDate} &middot; {article.readTime}
        </p>
      </div>

      <div className="lg:col-span-7">
        <h2 className="font-heading text-2xl font-bold leading-snug text-navy-900 transition-colors group-hover:text-brand-blue">
          <Link href={`/insights/${article.slug}`}>{article.title}</Link>
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">{article.excerpt}</p>
      </div>

      <div className="lg:col-span-2 lg:text-right">
        <Link
          href={`/insights/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors group-hover:text-brand-blue"
        >
          Read
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
