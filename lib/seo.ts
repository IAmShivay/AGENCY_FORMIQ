import type { Metadata } from 'next';
import { STUDIO_ADDRESS } from '@/lib/studio-facts';
// SEO utility functions and constants

export const SEO_CONSTANTS = {
  SITE_NAME: 'FormiqStudio',
  SITE_URL: 'https://www.formiqstudio.in',
  DEFAULT_TITLE: 'FormiqStudio - Website, Ads & Social Media for Local Businesses',
  DEFAULT_DESCRIPTION: 'Independent design and development studio based in India. Brand identity, websites and Shopify stores for growing brands. Fixed quotes, clear timelines.',
  KEYWORDS: [
    'design and development studio',
    'brand identity studio',
    'Shopify agency',
    'Next.js website agency',
    'web design agency for startups',
    'website design Dubai',
    'web design agency UK',
  ],
  AREA_SERVED: ['European Union', 'United Kingdom', 'United States', 'United Arab Emirates', 'India', 'Australia'],
  DEFAULT_OG_IMAGE: '/images/og-image.jpg',
  /** Schema.org price tier; real prices depend on the visitor's currency. */
  PRICE_RANGE: '$$',
  TWITTER_HANDLE: '@formiqstudio',
  LOGO_URL: '/images/logo.png',
  COMPANY_EMAIL: 'hello@formiqstudio.in',
  COMPANY_PHONE: '+91-8918349445',
};

export interface SEOData {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  tags?: string[];
  noindex?: boolean;
  nofollow?: boolean;
}

export function generatePageTitle(title: string, includeCompany = true): string {
  if (includeCompany && !title.includes('FormiqStudio')) {
    return `${title} | FormiqStudio`;
  }
  return title;
}

export function generateCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SEO_CONSTANTS.SITE_URL}${cleanPath}`;
}

export function generateOGImageUrl(imagePath?: string): string {
  if (!imagePath) return `${SEO_CONSTANTS.SITE_URL}${SEO_CONSTANTS.DEFAULT_OG_IMAGE}`;
  
  if (imagePath.startsWith('http')) return imagePath;
  
  const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  return `${SEO_CONSTANTS.SITE_URL}${cleanPath}`;
}

export interface PageMetadataOptions {
  /** Page title; the root layout appends " | FormiqStudio" unless `absoluteTitle` is set. */
  title: string;
  description: string;
  /** Route path starting with "/" — used for the page's own canonical URL. */
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  image?: string;
  imageAlt?: string;
  /** Set when `title` already contains the brand name and should not get the layout suffix. */
  absoluteTitle?: boolean;
  /** hreflang alternates, keyed by language/region (e.g. { en: url, 'en-GB': url, 'x-default': url }). */
  languages?: Record<string, string>;
  /** Open Graph locale, defaults to en_IN. Use en_GB for Europe/UK market pages. */
  locale?: string;
}

/**
 * Default hreflang map for the single English site serving several markets.
 * Every locale points at the homepage, which is the canonical English version.
 */
export const HOME_HREFLANG_LANGUAGES: Record<string, string> = {
  en: SEO_CONSTANTS.SITE_URL,
  'en-GB': SEO_CONSTANTS.SITE_URL,
  'en-IE': SEO_CONSTANTS.SITE_URL,
  'en-US': SEO_CONSTANTS.SITE_URL,
  'en-AE': SEO_CONSTANTS.SITE_URL,
  'en-IN': SEO_CONSTANTS.SITE_URL,
  'en-AU': SEO_CONSTANTS.SITE_URL,
  'x-default': SEO_CONSTANTS.SITE_URL,
};

/**
 * Per-page metadata with a self-referencing canonical and matching Open Graph / Twitter tags.
 * Keeps the root layout from leaking the homepage canonical to every route.
 */
export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const canonical =
    options.path === '/' ? SEO_CONSTANTS.SITE_URL : generateCanonicalUrl(options.path);
  const socialTitle = options.title.includes('FormiqStudio')
    ? options.title
    : `${options.title} | ${SEO_CONSTANTS.SITE_NAME}`;
  const image = options.image ?? SEO_CONSTANTS.DEFAULT_OG_IMAGE;
  const imageAlt = options.imageAlt ?? 'FormiqStudio, brand, website and Shopify studio';

  return {
    title: options.absoluteTitle ? { absolute: options.title } : options.title,
    description: options.description,
    ...(options.keywords?.length ? { keywords: options.keywords } : {}),
    alternates: {
      canonical,
      ...(options.languages ? { languages: options.languages } : {}),
    },
    openGraph: {
      title: socialTitle,
      description: options.description,
      url: canonical,
      siteName: SEO_CONSTANTS.SITE_NAME,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
      locale: options.locale ?? 'en_IN',
      type: options.type ?? 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: options.description,
      images: [image],
    },
  };
}

/** Truncates text at a word boundary so it never exceeds `maxLength` characters. */
export function truncateAtWord(text: string, maxLength: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  if (maxLength <= 1) return '…'.slice(0, maxLength);
  const cut = clean.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const body = lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${body.replace(/[\s,;:.—–-]+$/, '')}…`;
}

/**
 * Fits text into the 120–160 character window search snippets and the SEO audit expect.
 * Long text is truncated at a word boundary; short text gets the optional `pad` suffix
 * (a natural phrase such as " Read more on the FormiqStudio blog.") and is then clamped.
 */
export function fitMetaDescription(
  text: string,
  options: { min?: number; max?: number; pad?: string } = {},
): string {
  const { min = 120, max = 160, pad = '' } = options;
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length >= min && clean.length <= max) return clean;

  let candidate = clean;
  if (candidate.length < min && pad) {
    const joiner = /[.!?…]$/.test(candidate) ? '' : '.';
    candidate = `${candidate}${joiner}${pad}`;
    if (candidate.length < min && pad.length) candidate = `${candidate}${pad}`;
  }
  if (candidate.length > max) return truncateAtWord(candidate, max);
  return candidate;
}

/**
 * Builds a complete document title that includes the brand and fits 30–60 characters.
 * Falls back from "<title> — <descriptor> | FormiqStudio" to "<title> | FormiqStudio"
 * and finally truncates the title at a word boundary.
 */
export function fitTitleWithBrand(
  title: string,
  options: { descriptor?: string; brand?: string; max?: number } = {},
): string {
  const { descriptor, brand = SEO_CONSTANTS.SITE_NAME, max = 60 } = options;
  const suffix = ` | ${brand}`;
  const clean = title.replace(/\s+/g, ' ').trim();
  const candidates = [
    descriptor ? `${clean} — ${descriptor}${suffix}` : '',
    `${clean}${suffix}`,
    descriptor ? `${clean} — ${descriptor}` : '',
    clean,
  ].filter(Boolean);
  const fitting = candidates.find((candidate) => candidate.length <= max && candidate.length >= 30);
  if (fitting) return fitting;
  const shortest = candidates.find((candidate) => candidate.length <= max);
  if (shortest) return shortest;
  return truncateAtWord(clean, max);
}

export function generateBreadcrumbStructuredData(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export function generateFAQStructuredData(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateServiceStructuredData(service: {
  name: string;
  description: string;
  url: string;
  areaServed?: string;
  serviceType?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: SEO_CONSTANTS.SITE_NAME,
      url: SEO_CONSTANTS.SITE_URL,
    },
    areaServed: service.areaServed || 'Worldwide',
    serviceType: service.serviceType || 'Digital Marketing',
    url: service.url,
  };
}

export function generateLocalBusinessStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SEO_CONSTANTS.SITE_NAME,
    url: SEO_CONSTANTS.SITE_URL,
    logo: `${SEO_CONSTANTS.SITE_URL}${SEO_CONSTANTS.LOGO_URL}`,
    description: SEO_CONSTANTS.DEFAULT_DESCRIPTION,
    telephone: SEO_CONSTANTS.COMPANY_PHONE,
    email: SEO_CONSTANTS.COMPANY_EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: STUDIO_ADDRESS.street,
      addressLocality: STUDIO_ADDRESS.city,
      addressRegion: STUDIO_ADDRESS.region,
      postalCode: STUDIO_ADDRESS.postalCode,
      addressCountry: STUDIO_ADDRESS.country,
    },
    openingHours: 'Mo-Sa 10:00-19:00',
    priceRange: SEO_CONSTANTS.PRICE_RANGE,
    sameAs: [
      'https://www.linkedin.com/company/formiqstudio',
      'https://twitter.com/formiqstudio',
      'https://www.facebook.com/formiqstudio',
      'https://www.instagram.com/formiqstudio_/',
      'https://www.youtube.com/@formiq-studio',
    ],
  };
}

export function generateWebsiteStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SEO_CONSTANTS.SITE_NAME,
    url: SEO_CONSTANTS.SITE_URL,
    description: SEO_CONSTANTS.DEFAULT_DESCRIPTION,
    publisher: {
      '@type': 'Organization',
      name: SEO_CONSTANTS.SITE_NAME,
      url: SEO_CONSTANTS.SITE_URL,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SEO_CONSTANTS.SITE_URL}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateOrganizationStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SEO_CONSTANTS.SITE_NAME,
    url: SEO_CONSTANTS.SITE_URL,
    logo: `${SEO_CONSTANTS.SITE_URL}${SEO_CONSTANTS.LOGO_URL}`,
    description: SEO_CONSTANTS.DEFAULT_DESCRIPTION,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SEO_CONSTANTS.COMPANY_PHONE,
      contactType: 'customer service',
      email: SEO_CONSTANTS.COMPANY_EMAIL,
    },
    sameAs: [
      'https://www.linkedin.com/company/formiqstudio',
      'https://twitter.com/formiqstudio',
      'https://www.facebook.com/formiqstudio',
      'https://www.instagram.com/formiqstudio_/',
      'https://www.youtube.com/@formiq-studio',
    ],
  };
}

export function cleanText(text: string, maxLength?: number): string {
  let cleaned = text.replace(/\s+/g, ' ').trim();
  
  if (maxLength && cleaned.length > maxLength) {
    cleaned = cleaned.substring(0, maxLength - 3) + '...';
  }
  
  return cleaned;
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export function extractKeywords(text: string, maxKeywords = 10): string[] {
  const commonWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by',
    'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did',
    'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those',
  ]);

  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 2 && !commonWords.has(word));

  const wordCount = words.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(wordCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, maxKeywords)
    .map(([word]) => word);
}
