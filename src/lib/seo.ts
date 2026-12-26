import type { Metadata } from 'next';
import { SITE_CONFIG } from './site';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  publishedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = 'website',
  publishedTime,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, SITE_CONFIG.url).toString();
  const defaultKeywords = [
    'Yukti Intelligence',
    'AI automation company India',
    'AI agent development',
    'business process automation',
    'website development services',
    'custom software development',
    'technology consulting',
    'AI solutions for small businesses',
  ];

  return {
    title,
    description,
    keywords: Array.from(new Set([...keywords, ...defaultKeywords])),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type,
      locale: 'en_IN',
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    slogan: SITE_CONFIG.tagline,
    areaServed: ['IN', 'Worldwide'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'business enquiries',
      email: SITE_CONFIG.contactEmail,
      availableLanguage: ['English'],
    },
  };
}

export function getWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
  };
}

export function getServiceJsonLd(service: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: new URL(service.path, SITE_CONFIG.url).toString(),
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    areaServed: ['India', 'International'],
  };
}

export function getArticleJsonLd(article: {
  title: string;
  description: string;
  slug: string;
  publishedDate: string;
  category: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedDate,
    articleSection: article.category,
    url: new URL(`/insights/${article.slug}`, SITE_CONFIG.url).toString(),
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}

export function getBreadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.href, SITE_CONFIG.url).toString(),
    })),
  };
}
