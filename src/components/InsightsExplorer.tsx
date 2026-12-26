'use client';

import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ARTICLES, ARTICLE_CATEGORIES } from '@/data/articles';
import { BlogCard } from './BlogCard';

export function InsightsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        ...article.keyTakeaways,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* Quiet Filter & Search Bar */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-2"
        >
          {ARTICLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-200 bg-white text-brand-ink hover:border-navy-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="insights-search" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
            aria-hidden="true"
          />
          <input
            id="insights-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides..."
            className="w-full border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm text-navy-900 placeholder:text-slate-400 focus:border-navy-900 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-navy-900"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {filteredArticles.length > 0 ? (
        <div className="divide-y divide-slate-200 border-b border-slate-200">
          {filteredArticles.map((article) => (
            <BlogCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center">
          <p className="font-heading text-lg font-bold text-navy-900">
            No matching articles found
          </p>
          <p className="mt-2 text-sm text-brand-muted">
            Try another keyword or reset the category filter to view all editorial guides.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-brand-surface"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
