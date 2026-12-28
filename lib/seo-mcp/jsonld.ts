import { resolveCountry } from './countries';
import { STUDIO } from './site';

export type JsonLdKind =
  | 'organization'
  | 'professional-service'
  | 'service'
  | 'faq'
  | 'article'
  | 'breadcrumbs'
  | 'website';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  url?: string;
}

export interface ArticleInput {
  headline: string;
  description?: string;
  url?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  image?: string;
  section?: string;
  keywords?: string[];
}

export interface JsonLdInput {
  type: JsonLdKind;
  siteUrl?: string;
  siteName?: string;
  description?: string;
  areaServed?: string[];
  serviceName?: string;
  serviceDescription?: string;
  serviceUrl?: string;
  faqs?: FaqItem[];
  article?: ArticleInput;
  breadcrumbs?: BreadcrumbItem[];
}

export interface JsonLdResult {
  type: JsonLdKind;
  graph: Array<Record<string, unknown>>;
  scriptTags: string[];
  text: string;
  notes: string[];
}

type JsonObject = Record<string, unknown>;

const ORG_ID = (siteUrl: string): string => `${siteUrl}/#organization`;
const WEBSITE_ID = (siteUrl: string): string => `${siteUrl}/#website`;

const absolute = (siteUrl: string, value: string): string => {
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (!trimmed) return `${siteUrl}/`;
  return `${siteUrl}/${trimmed.replace(/^\/+/, '')}`;
};

/** Resolve areaServed inputs (codes or names) into schema.org Country/Place entries. */
export function areaServedEntries(input?: string[]): JsonObject[] {
  const source = input && input.length ? input : STUDIO.europeCountries.slice();
  const seen: Record<string, boolean> = {};
  const entries: JsonObject[] = [];
  for (const raw of source) {
    const value = raw.trim();
    if (!value) continue;
    const country = resolveCountry(value);
    const name = country ? country.name : value;
    const key = name.toLowerCase();
    if (seen[key]) continue;
    seen[key] = true;
    entries.push(country ? { '@type': 'Country', name } : { '@type': 'Place', name });
  }
  return entries;
}

function postalAddress(): JsonObject {
  return {
    '@type': 'PostalAddress',
    streetAddress: STUDIO.address.street,
    addressLocality: STUDIO.address.city,
    addressRegion: STUDIO.address.region,
    postalCode: STUDIO.address.postalCode,
    addressCountry: STUDIO.address.country,
  };
}

function openingHours(): JsonObject[] {
  return [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '19:00',
    },
  ];
}

function logoUrl(siteUrl: string): string {
  return STUDIO.logoUrl.replace(STUDIO.url, siteUrl);
}

function serviceUrlFor(siteUrl: string, url: string): string {
  return url.replace(STUDIO.url, siteUrl);
}

export function buildOrganizationJsonLd(options: { siteUrl?: string; siteName?: string; description?: string; areaServed?: string[] } = {}): JsonObject {
  const siteUrl = (options.siteUrl ?? STUDIO.url).replace(/\/+$/, '');
  const name = options.siteName ?? STUDIO.name;
  const description = options.description ?? STUDIO.description;
  const areas = areaServedEntries(options.areaServed);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID(siteUrl),
    name,
    alternateName: 'Formiq Studio',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl(siteUrl),
    },
    description,
    email: STUDIO.email,
    telephone: STUDIO.phone,
    founder: {
      '@type': 'Person',
      name: STUDIO.founder,
    },
    address: postalAddress(),
    areaServed: areas,
    sameAs: STUDIO.sameAs.slice(),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: STUDIO.email,
        telephone: STUDIO.phone,
        areaServed: areas,
        availableLanguage: ['English'],
      },
    ],
  };
}

export function buildWebSiteJsonLd(options: { siteUrl?: string; siteName?: string; description?: string } = {}): JsonObject {
  const siteUrl = (options.siteUrl ?? STUDIO.url).replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID(siteUrl),
    name: options.siteName ?? STUDIO.name,
    url: siteUrl,
    description: options.description ?? STUDIO.description,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID(siteUrl) },
  };
}

export function buildProfessionalServiceJsonLd(
  options: { siteUrl?: string; siteName?: string; description?: string; areaServed?: string[] } = {},
): JsonObject {
  const siteUrl = (options.siteUrl ?? STUDIO.url).replace(/\/+$/, '');
  const name = options.siteName ?? STUDIO.name;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#professional-service`,
    name,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl(siteUrl),
    },
    image: logoUrl(siteUrl),
    description: options.description ?? STUDIO.description,
    email: STUDIO.email,
    telephone: STUDIO.phone,
    priceRange: STUDIO.priceRange,
    founder: {
      '@type': 'Person',
      name: STUDIO.founder,
    },
    address: postalAddress(),
    areaServed: areaServedEntries(options.areaServed),
    openingHoursSpecification: openingHours(),
    sameAs: STUDIO.sameAs.slice(),
    knowsLanguage: ['en', 'en-GB'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: STUDIO.services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          url: serviceUrlFor(siteUrl, service.url),
          description: service.description,
        },
      })),
    },
  };
}

export interface ServiceJsonLdInput {
  serviceName: string;
  serviceDescription?: string;
  serviceUrl?: string;
  siteUrl?: string;
  areaServed?: string[];
  serviceType?: string;
}

export function buildServiceJsonLd(input: ServiceJsonLdInput): JsonObject {
  const siteUrl = (input.siteUrl ?? STUDIO.url).replace(/\/+$/, '');
  const url = input.serviceUrl ? absolute(siteUrl, input.serviceUrl) : undefined;
  const node: JsonObject = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.serviceName,
    serviceType: input.serviceType ?? input.serviceName,
    description: input.serviceDescription ?? STUDIO.description,
    provider: { '@id': ORG_ID(siteUrl) },
    areaServed: areaServedEntries(input.areaServed),
  };
  if (url) {
    node.url = url;
    node['@id'] = `${url}#service`;
  }
  return node;
}

export function buildFaqJsonLd(faqs: FaqItem[]): JsonObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(article: ArticleInput, options: { siteUrl?: string; siteName?: string } = {}): JsonObject {
  const siteUrl = (options.siteUrl ?? STUDIO.url).replace(/\/+$/, '');
  const url = absolute(siteUrl, article.url ?? '/blog');
  const node: JsonObject = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.headline,
    description: article.description ?? undefined,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished: article.datePublished ?? undefined,
    dateModified: article.dateModified ?? article.datePublished ?? undefined,
    author: {
      '@type': 'Person',
      name: article.authorName ?? STUDIO.founder,
      url: `${siteUrl}/about`,
    },
    publisher: { '@id': ORG_ID(siteUrl) },
    isPartOf: { '@id': WEBSITE_ID(siteUrl) },
    inLanguage: 'en',
  };
  if (article.image) node.image = absolute(siteUrl, article.image);
  if (article.section) node.articleSection = article.section;
  if (article.keywords && article.keywords.length) node.keywords = article.keywords.join(', ');
  // Drop undefined keys so the JSON-LD stays clean.
  return Object.keys(node).reduce<JsonObject>((acc, key) => {
    if (node[key] !== undefined) acc[key] = node[key];
    return acc;
  }, {});
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[], options: { siteUrl?: string } = {}): JsonObject {
  const siteUrl = (options.siteUrl ?? STUDIO.url).replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const entry: JsonObject = {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
      };
      if (item.url) entry.item = absolute(siteUrl, item.url);
      return entry;
    }),
  };
}

/** Escape a JSON string for safe embedding inside a <script> tag. */
export function scriptSafeJson(value: unknown): string {
  return JSON.stringify(value, null, 2).replace(/</g, '\\u003c');
}

/** Build ready-to-paste JSON-LD for one schema kind. */
export function generateJsonLd(input: JsonLdInput): JsonLdResult {
  const siteUrl = (input.siteUrl ?? STUDIO.url).replace(/\/+$/, '');
  const notes: string[] = [];
  const graph: JsonObject[] = [];
  const areaServed = input.areaServed;

  switch (input.type) {
    case 'organization':
      graph.push(buildOrganizationJsonLd({ siteUrl, siteName: input.siteName, description: input.description, areaServed }));
      notes.push('Place on the homepage once. Other schemas reference it by @id (' + ORG_ID(siteUrl) + ').');
      break;
    case 'professional-service':
      graph.push(buildProfessionalServiceJsonLd({ siteUrl, siteName: input.siteName, description: input.description, areaServed }));
      notes.push('Best on the homepage or /contact. Includes services, address, opening hours, sameAs profiles and European areaServed.');
      break;
    case 'website':
      graph.push(buildWebSiteJsonLd({ siteUrl, siteName: input.siteName, description: input.description }));
      notes.push('Place on the homepage alongside the Organization schema.');
      break;
    case 'service': {
      if (!input.serviceName || !input.serviceName.trim()) throw new Error('serviceName is required for Service schema.');
      graph.push(
        buildServiceJsonLd({
          serviceName: input.serviceName,
          serviceDescription: input.serviceDescription,
          serviceUrl: input.serviceUrl,
          siteUrl,
          areaServed,
        }),
      );
      notes.push('Place on the matching service page. It references the Organization by @id — add generate_jsonld type "organization" to the homepage.');
      notes.push('For Europe targeting, areaServed lists the European markets (defaults to all configured Europe markets).');
      break;
    }
    case 'faq': {
      const faqs = (input.faqs ?? []).filter((faq) => faq.question.trim() && faq.answer.trim());
      if (!faqs.length) throw new Error('At least one FAQ with a question and answer is required for FAQPage schema.');
      graph.push(buildFaqJsonLd(faqs));
      notes.push('Use on pages where the same questions and answers are visible on the page (Google requires the FAQ content to be shown to users).');
      break;
    }
    case 'article': {
      if (!input.article || !input.article.headline.trim()) throw new Error('article.headline is required for Article schema.');
      graph.push(buildArticleJsonLd(input.article, { siteUrl }));
      notes.push('Place on the blog article. Keep dateModified updated when you refresh the article.');
      break;
    }
    case 'breadcrumbs': {
      const items = (input.breadcrumbs ?? []).filter((item) => item.name.trim());
      if (!items.length) throw new Error('At least one breadcrumb item is required.');
      graph.push(buildBreadcrumbJsonLd(items, { siteUrl }));
      notes.push('Add the same breadcrumb trail visually on the page (or match your existing breadcrumb component).');
      break;
    }
    default:
      throw new Error(`Unsupported JSON-LD type "${String(input.type)}".`);
  }

  const scriptTags = graph.map((node) => `<script type="application/ld+json">\n${scriptSafeJson(node)}\n</script>`);
  const text = graph.map((node) => JSON.stringify(node, null, 2)).join('\n\n');
  return { type: input.type, graph, scriptTags, text, notes };
}
