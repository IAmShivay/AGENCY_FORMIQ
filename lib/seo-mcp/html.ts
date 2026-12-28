import * as cheerio from 'cheerio';
import { cleanText, hostKey } from './http';

export interface HeadingInfo {
  level: number;
  text: string;
}

export interface JsonLdBlock {
  valid: boolean;
  types: string[];
  raw: string;
  error?: string;
}

export interface HreflangLink {
  lang: string;
  href: string;
}

export interface ParsedPage {
  url: string;
  title: string;
  metaDescription: string;
  canonical: string | null;
  robotsMeta: string | null;
  lang: string | null;
  viewport: string | null;
  author: string | null;
  headings: HeadingInfo[];
  h1: string[];
  h2: string[];
  images: { total: number; missingAlt: number; emptyAlt: number };
  internalLinks: string[];
  externalLinks: string[];
  jsonLd: JsonLdBlock[];
  schemaTypes: string[];
  hreflang: HreflangLink[];
  og: Record<string, string>;
  twitter: Record<string, string>;
  timeMeta: { published: string | null; modified: string | null };
  wordCount: number;
  text: string;
  listItems: number;
  tables: number;
  questionsInHeadings: number;
  hasFaqSchema: boolean;
  hasArticleSchema: boolean;
  htmlBytes: number;
}

const SKIP_HREF = /^(#|mailto:|tel:|sms:|javascript:|whatsapp:|data:)/i;

function collectTypes(node: unknown, out: string[]): void {
  if (!node) return;
  if (Array.isArray(node)) {
    for (const item of node) collectTypes(item, out);
    return;
  }
  if (typeof node !== 'object') return;
  const record = node as Record<string, unknown>;
  const type = record['@type'];
  if (typeof type === 'string') out.push(type);
  else if (Array.isArray(type)) {
    for (const item of type) if (typeof item === 'string') out.push(item);
  }
  if (record['@graph']) collectTypes(record['@graph'], out);
}

export function isQuestionHeading(text: string): boolean {
  const value = text.trim();
  if (!value) return false;
  if (value.endsWith('?')) return true;
  return /^(how|what|why|when|where|who|which|can|do|does|did|is|are|should|will|would|could)\b/i.test(value);
}

/** Parse an HTML document into the signals used by the SEO and GEO audits. */
export function parsePage(html: string, pageUrl: string): ParsedPage {
  const $ = cheerio.load(html);
  const siteHost = hostKey(pageUrl);
  const attr = (selector: string, name = 'content'): string => cleanText($(selector).first().attr(name));

  const title = cleanText($('title').first().text());
  const metaDescription = attr('meta[name="description"]');
  const canonicalRaw = cleanText($('link[rel="canonical"]').first().attr('href'));
  let canonical: string | null = canonicalRaw || null;
  if (canonical) {
    try {
      canonical = new URL(canonical, pageUrl).toString();
    } catch {
      canonical = canonicalRaw;
    }
  }

  const headings: HeadingInfo[] = [];
  const h1: string[] = [];
  const h2: string[] = [];
  $('h1, h2, h3, h4, h5, h6').each((_, element) => {
    const level = Number((element as { tagName?: string }).tagName?.slice(1) ?? 0);
    const text = cleanText($(element).text());
    if (!text || !level) return;
    headings.push({ level, text });
    if (level === 1) h1.push(text);
    if (level === 2) h2.push(text);
  });

  let imagesTotal = 0;
  let imagesMissingAlt = 0;
  let imagesEmptyAlt = 0;
  $('img').each((_, element) => {
    imagesTotal += 1;
    const alt = $(element).attr('alt');
    if (alt === undefined) imagesMissingAlt += 1;
    else if (!alt.trim()) imagesEmptyAlt += 1;
  });

  const internalSet: Record<string, boolean> = {};
  const externalSet: Record<string, boolean> = {};
  const internalLinks: string[] = [];
  const externalLinks: string[] = [];
  $('a[href]').each((_, element) => {
    const href = ($(element).attr('href') ?? '').trim();
    if (!href || SKIP_HREF.test(href)) return;
    let resolved: URL;
    try {
      resolved = new URL(href, pageUrl);
    } catch {
      return;
    }
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') return;
    resolved.hash = '';
    const key = resolved.toString();
    if (hostKey(key) === siteHost) {
      if (!internalSet[key]) {
        internalSet[key] = true;
        internalLinks.push(key);
      }
    } else if (!externalSet[key]) {
      externalSet[key] = true;
      externalLinks.push(key);
    }
  });

  const jsonLd: JsonLdBlock[] = [];
  const schemaTypes: string[] = [];
  $('script[type="application/ld+json"]').each((_, element) => {
    const raw = $(element).text().trim();
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as unknown;
      const types: string[] = [];
      collectTypes(parsed, types);
      jsonLd.push({ valid: true, types, raw });
      for (const type of types) if (schemaTypes.indexOf(type) === -1) schemaTypes.push(type);
    } catch (error) {
      jsonLd.push({
        valid: false,
        types: [],
        raw,
        error: error instanceof Error ? error.message : 'Invalid JSON',
      });
    }
  });

  const hreflang: HreflangLink[] = [];
  $('link[rel="alternate"][hreflang]').each((_, element) => {
    const lang = cleanText($(element).attr('hreflang'));
    const href = cleanText($(element).attr('href'));
    if (lang && href) hreflang.push({ lang, href });
  });

  const og: Record<string, string> = {};
  $('meta[property^="og:"]').each((_, element) => {
    const property = cleanText($(element).attr('property'));
    const content = cleanText($(element).attr('content'));
    if (property && content && !og[property]) og[property] = content;
  });

  const twitter: Record<string, string> = {};
  $('meta[name^="twitter:"]').each((_, element) => {
    const name = cleanText($(element).attr('name'));
    const content = cleanText($(element).attr('content'));
    if (name && content && !twitter[name]) twitter[name] = content;
  });

  const bodyClone = $('body').clone();
  bodyClone.find('script, style, noscript, template, svg').remove();
  const text = cleanText(bodyClone.text());
  const words = text ? text.split(/\s+/).filter(Boolean) : [];

  const listItems = bodyClone.find('li').length;
  const tables = bodyClone.find('table').length;
  const questionsInHeadings = headings.filter((heading) => isQuestionHeading(heading.text)).length;

  return {
    url: pageUrl,
    title,
    metaDescription,
    canonical,
    robotsMeta: attr('meta[name="robots"]') || null,
    lang: cleanText($('html').attr('lang')) || null,
    viewport: attr('meta[name="viewport"]') || null,
    author: attr('meta[name="author"]') || null,
    headings,
    h1,
    h2,
    images: { total: imagesTotal, missingAlt: imagesMissingAlt, emptyAlt: imagesEmptyAlt },
    internalLinks,
    externalLinks,
    jsonLd,
    schemaTypes,
    hreflang,
    og,
    twitter,
    timeMeta: {
      published: attr('meta[property="article:published_time"]') || attr('meta[name="date"]') || null,
      modified: attr('meta[property="article:modified_time"]') || attr('meta[name="last-modified"]') || null,
    },
    wordCount: words.length,
    text,
    listItems,
    tables,
    questionsInHeadings,
    hasFaqSchema: schemaTypes.indexOf('FAQPage') !== -1,
    hasArticleSchema: schemaTypes.some((type) => ['Article', 'BlogPosting', 'NewsArticle', 'TechArticle'].indexOf(type) !== -1),
    htmlBytes: Buffer.byteLength(html, 'utf8'),
  };
}

/** Extract every sameAs / author / date string from JSON-LD blocks (raw objects). */
export function findInJsonLd(blocks: JsonLdBlock[], pick: (record: Record<string, unknown>) => string[]): string[] {
  const found: string[] = [];
  const visit = (node: unknown): void => {
    if (!node) return;
    if (Array.isArray(node)) {
      for (const item of node) visit(item);
      return;
    }
    if (typeof node !== 'object') return;
    const record = node as Record<string, unknown>;
    for (const value of pick(record)) if (value) found.push(value);
    if (record['@graph']) visit(record['@graph']);
  };
  for (const block of blocks) {
    if (!block.valid) continue;
    try {
      visit(JSON.parse(block.raw) as unknown);
    } catch {
      // ignore malformed blocks
    }
  }
  return found;
}

export function sameAsUrls(blocks: JsonLdBlock[]): string[] {
  const urls: string[] = [];
  const collect = (value: unknown): void => {
    if (typeof value === 'string') urls.push(value);
    else if (Array.isArray(value)) for (const item of value) collect(item);
  };
  const visit = (node: unknown): void => {
    if (!node) return;
    if (Array.isArray(node)) {
      for (const item of node) visit(item);
      return;
    }
    if (typeof node !== 'object') return;
    const record = node as Record<string, unknown>;
    if (record.sameAs) collect(record.sameAs);
    if (record['@graph']) visit(record['@graph']);
  };
  for (const block of blocks) {
    if (!block.valid) continue;
    try {
      visit(JSON.parse(block.raw) as unknown);
    } catch {
      // ignore
    }
  }
  return urls;
}
