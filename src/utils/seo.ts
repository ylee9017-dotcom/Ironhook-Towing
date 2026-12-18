import { SITE } from '../config/site';
import type { PageData } from '../types/site';

/**
 * Normalize a pathname to canonical lowercase hyphenated slug with leading & trailing slash.
 * Supports legacy/placeholder aliases like /towing-[city-1]/ as well.
 */
export function normalizeSlug(rawPath: string): string {
  const clean = decodeURIComponent(rawPath.split('?')[0].split('#')[0]).trim().toLowerCase();
  if (!clean || clean === '/') return '/';

  // Map bracketed city slug placeholders cleanly to URL-safe hyphenated slugs
  const unbracketed = clean.replace(/\[city-(\d+)\]/g, 'city-$1');
  const trimmed = unbracketed.replace(/^\/+|\/+$/g, '');
  if (!trimmed) return '/';
  return `/${trimmed}/`;
}

export function findPageByPath(pages: PageData[], rawPath: string): PageData | null {
  const normalized = normalizeSlug(rawPath);
  return pages.find((p) => normalizeSlug(p.slug) === normalized) ?? null;
}

export function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function buildCanonicalUrl(slug: string, origin?: string): string {
  const base = (origin || SITE.domain).replace(/\/+$/, '');
  return `${base}${normalizeSlug(slug)}`;
}

/**
 * Build structured JSON-LD scripts for the active page.
 * Strictly avoids fabricating Review or AggregateRating schema when reviews are placeholders.
 */
export function buildPageJsonLd(page: PageData, origin?: string): Record<string, unknown>[] {
  const canonical = buildCanonicalUrl(page.slug, origin);
  const schemas: Record<string, unknown>[] = [];

  // 1. Sitewide AutomotiveBusiness / LocalBusiness
  schemas.push({
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'AutomotiveBusiness'],
    '@id': `${(origin || SITE.domain).replace(/\/+$/, '')}/#business`,
    name: SITE.businessName,
    telephone: SITE.phoneDisplay,
    email: SITE.email,
    url: (origin || SITE.domain).replace(/\/+$/, '') + '/',
    logo: `${(origin || SITE.domain).replace(/\/+$/, '')}/logo.svg`,
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.addressOrModel,
      addressLocality: SITE.city1,
      addressRegion: SITE.mainCityState,
    },
    areaServed: [SITE.mainCityState, SITE.city2, SITE.city3, SITE.city4].map((city) => ({
      '@type': 'City',
      name: city,
    })),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    sameAs: [
      SITE.socialLinks.googleBusiness,
      SITE.socialLinks.facebook,
      SITE.socialLinks.instagram,
    ],
  });

  // 2. BreadcrumbList on inner pages
  if (page.slug !== '/' && page.breadcrumbs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: buildCanonicalUrl(crumb.slug, origin),
      })),
    });
  }

  // 3. Service schema on towing & roadside service pages
  if (page.category === 'towing' || page.category === 'roadside') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.h1,
      serviceType: page.primaryKeyword,
      description: page.quickAnswerText,
      url: canonical,
      provider: {
        '@type': 'AutomotiveBusiness',
        name: SITE.businessName,
        telephone: SITE.phoneDisplay,
      },
      areaServed: [SITE.mainCityState, SITE.city2, SITE.city3, SITE.city4],
      availableChannel: {
        '@type': 'ServiceChannel',
        servicePhone: {
          '@type': 'ContactPoint',
          telephone: SITE.phoneDisplay,
          contactType: 'emergency dispatch',
          hoursAvailable: 'Mo-Su 00:00-23:59',
        },
      },
    });
  }

  // 4. FAQPage schema on pages containing FAQs
  if (page.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  // 5. Article schema on blog starter posts
  if (page.blogArticles && page.blogArticles.length > 0) {
    page.blogArticles.forEach((article) => {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        dateModified: article.lastUpdated,
        datePublished: article.lastUpdated,
        author: {
          '@type': 'Person',
          name: article.author,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE.businessName,
        },
        mainEntityOfPage: canonical,
      });
    });
  }

  return schemas;
}

export function getHeroStyleLabel(heroType: PageData['heroType']): string {
  switch (heroType) {
    case 'A':
      return 'Emergency Dispatch Console';
    case 'B':
      return 'Direct Split View';
    case 'C':
      return 'Service Specification';
    case 'D':
      return 'Regional Coverage Map';
    case 'E':
      return 'Live Status Board';
  }
}
