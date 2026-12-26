import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { ARTICLES, getArticleBySlug } from '@/data/articles';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BlogCard } from '@/components/BlogCard';
import { CTASection } from '@/components/CTASection';
import { buildPageMetadata, getArticleJsonLd } from '@/lib/seo';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'The requested editorial article could not be found.',
      path: `/insights/${slug}`,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: 'article',
    publishedTime: article.publishedDate,
  });
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = ARTICLES.filter((item) => item.slug !== article.slug);
  const articleJsonLd = getArticleJsonLd({
    title: article.title,
    description: article.excerpt,
    slug: article.slug,
    publishedDate: article.publishedDate,
    category: article.category,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Article Header */}
      <section className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid-48 opacity-70"
          aria-hidden="true"
        />
        <div className="container-site relative z-10">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Insights', href: '/insights' },
              { name: article.title, href: `/insights/${article.slug}` },
            ]}
          />

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="rounded-full bg-brand-blue/25 px-3 py-1 text-brand-cyan">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {article.editorialType}
              </span>
              <span className="text-slate-500" aria-hidden="true">
                &middot;
              </span>
              <span className="text-slate-300">{article.displayDate}</span>
              <span className="text-slate-500" aria-hidden="true">
                &middot;
              </span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {article.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {article.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="section-padding bg-white">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            {/* Key Takeaways Box */}
            <div className="rounded-2xl border border-brand-blue/20 bg-brand-surface p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                Key Takeaways
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-brand-ink">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured Editorial Sections */}
            <div className="mt-12 space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-heading text-2xl font-bold text-navy-900">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-brand-ink">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-5 space-y-3 rounded-2xl border border-slate-200/80 bg-brand-surface/50 p-6 text-sm leading-relaxed text-brand-ink">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Editorial Footer & Related Service */}
            <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-brand-surface p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-muted">
                  Related Capability
                </p>
                <p className="mt-1 font-heading text-base font-bold text-navy-900">
                  See how Yukti Intelligence approaches this in practice
                </p>
              </div>
              <Link href={article.relatedServiceHref} className="btn-primary shrink-0 py-2.5 px-5">
                {article.relatedServiceLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8">
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-brand-blue transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all insights
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="section-padding bg-brand-surface border-t border-slate-200/70">
        <div className="container-site">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            More Editorial Guides
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
            {relatedArticles.map((related) => (
              <BlogCard key={related.slug} article={related} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}