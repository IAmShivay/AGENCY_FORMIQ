import { auditGeo, type GeoAuditResult } from './geo-audit';
import { fetchText, hostKey, HttpRequestError } from './http';
import { parsePage, type ParsedPage } from './html';
import { auditSeo, rollupAudits, type AuditRollup, type SeoAudit } from './seo-audit';

export interface SitemapInfo {
  urls: string[];
  hasLastmod: boolean;
  sitemapUrl: string | null;
}

export function parseSitemapXml(xml: string): { urls: string[]; childSitemaps: string[]; hasLastmod: boolean } {
  const locs: string[] = [];
  const locRegex = /<loc>\s*([^<]+?)\s*<\/loc>/gi;
  let match: RegExpExecArray | null;
  while ((match = locRegex.exec(xml)) !== null) {
    const value = match[1].trim().replace(/&amp;/g, '&');
    if (value) locs.push(value);
  }
  const isIndex = /<sitemapindex[\s>]/i.test(xml);
  const hasLastmod = /<lastmod>/i.test(xml);
  if (isIndex) return { urls: [], childSitemaps: locs, hasLastmod };
  return { urls: locs, childSitemaps: [], hasLastmod };
}

export async function fetchRobotsTxt(siteUrl: string, options: { timeoutMs?: number; userAgent?: string } = {}): Promise<string | null> {
  try {
    const response = await fetchText(`${siteUrl}/robots.txt`, { ...options, accept: 'text/plain,*/*' });
    if (!response.ok) return null;
    return response.text;
  } catch {
    return null;
  }
}

export async function fetchLlmsTxt(siteUrl: string, options: { timeoutMs?: number; userAgent?: string } = {}): Promise<string | null> {
  try {
    const response = await fetchText(`${siteUrl}/llms.txt`, { ...options, accept: 'text/plain,*/*' });
    if (!response.ok) return null;
    const text = response.text.trim();
    return text && !/^<!doctype html/i.test(text) ? text : null;
  } catch {
    return null;
  }
}

/** Read /sitemap.xml (and one level of sitemap index children). Never throws. */
export async function fetchSitemapInfo(siteUrl: string, options: { timeoutMs?: number; userAgent?: string } = {}): Promise<SitemapInfo> {
  const sitemapUrl = `${siteUrl}/sitemap.xml`;
  try {
    const response = await fetchText(sitemapUrl, { ...options, accept: 'application/xml,text/xml,*/*' });
    if (!response.ok) return { urls: [], hasLastmod: false, sitemapUrl: null };
    const parsed = parseSitemapXml(response.text);
    let urls = parsed.urls;
    let hasLastmod = parsed.hasLastmod;
    if (parsed.childSitemaps.length) {
      const children = parsed.childSitemaps.slice(0, 10);
      for (const child of children) {
        try {
          const childResponse = await fetchText(child, { ...options, accept: 'application/xml,text/xml,*/*' });
          if (!childResponse.ok) continue;
          const childParsed = parseSitemapXml(childResponse.text);
          urls = urls.concat(childParsed.urls);
          hasLastmod = hasLastmod || childParsed.hasLastmod;
        } catch {
          // skip unreachable child sitemap
        }
      }
    }
    const seen: Record<string, boolean> = {};
    const unique: string[] = [];
    for (const url of urls) {
      if (!/^https?:\/\//i.test(url) || seen[url]) continue;
      seen[url] = true;
      unique.push(url);
    }
    return { urls: unique, hasLastmod, sitemapUrl };
  } catch {
    return { urls: [], hasLastmod: false, sitemapUrl: null };
  }
}

export interface PageAuditEntry {
  url: string;
  status: number | null;
  finalUrl?: string;
  score?: number;
  grade?: string;
  audit?: SeoAudit;
  error?: string;
}

export interface SiteAuditResult {
  siteUrl: string;
  pages: PageAuditEntry[];
  rollup: AuditRollup;
}

async function mapWithConcurrency<T, R>(items: T[], limit: number, worker: (item: T, index: number) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let cursor = 0;
  const runners: Array<Promise<void>> = [];
  const size = Math.max(1, Math.min(limit, items.length || 1));
  for (let i = 0; i < size; i += 1) {
    runners.push(
      (async () => {
        while (cursor < items.length) {
          const index = cursor;
          cursor += 1;
          results[index] = await worker(items[index], index);
        }
      })(),
    );
  }
  await Promise.all(runners);
  return results;
}

export { mapWithConcurrency };

export interface FetchOptions {
  timeoutMs?: number;
  userAgent?: string;
}

async function auditSingleUrl(url: string, options: FetchOptions): Promise<PageAuditEntry> {
  try {
    const response = await fetchText(url, options);
    const page = parsePage(response.text, response.finalUrl || url);
    const audit = auditSeo(page, {
      status: response.status,
      elapsedMs: response.elapsedMs,
      bytes: response.bytes,
      finalUrl: response.finalUrl,
    });
    return { url, status: response.status, finalUrl: response.finalUrl, score: audit.score, grade: audit.grade, audit };
  } catch (error) {
    return { url, status: null, error: error instanceof Error ? error.message : String(error) };
  }
}

/** Pick a representative spread of URLs: home, services, work, blog, company pages. */
export function selectRepresentativePages(urls: string[], siteUrl: string, limit: number): string[] {
  const siteHost = hostKey(siteUrl);
  const sameHost = urls.filter((url) => hostKey(url) === siteHost);
  const home = `${siteUrl}/`;
  const buckets: Record<string, string[]> = {
    home: sameHost.filter((url) => /^https?:\/\/[^/]+\/?$/i.test(url)),
    services: sameHost.filter((url) => /\/(services?|web|shopify|mobile|agents|marketing|ecommerce-marketplace)(\/|$)/i.test(url)),
    work: sameHost.filter((url) => /\/(work|portfolio)(\/|$)/i.test(url)),
    blog: sameHost.filter((url) => /\/blog(\/|$)/i.test(url)),
    company: sameHost.filter((url) => /\/(about|team|contact)(\/|$)/i.test(url)),
  };
  const picked: string[] = [];
  const seen: Record<string, boolean> = {};
  const push = (url: string) => {
    if (!url || seen[url] || picked.length >= limit) return;
    seen[url] = true;
    picked.push(url);
  };
  // Prefer one page per bucket first (round robin), then fill from remaining URLs.
  const order = ['services', 'work', 'blog', 'company', 'home'];
  for (const key of order) {
    if (buckets[key].length) push(buckets[key][0]);
  }
  let round = 1;
  let addedInRound = true;
  while (picked.length < limit && addedInRound) {
    addedInRound = false;
    for (const key of order) {
      const candidate = buckets[key][round];
      if (candidate) {
        push(candidate);
        if (picked.length >= limit) break;
        addedInRound = true;
      }
    }
    round += 1;
    if (round > 30) break;
  }
  for (const url of sameHost) {
    if (picked.length >= limit) break;
    push(url);
  }
  if (!picked.length) push(home);
  return picked;
}

/** Crawl (from sitemap) and run the on-page SEO audit on up to `maxPages` URLs. */
export async function crawlSiteAudit(input: { siteUrl: string; maxPages?: number; concurrency?: number } & FetchOptions): Promise<SiteAuditResult> {
  const { siteUrl } = input;
  const maxPages = Math.max(1, Math.min(input.maxPages ?? 20, 40));
  const sitemap = await fetchSitemapInfo(siteUrl, input);
  let urls = sitemap.urls;
  if (!urls.length) {
    // Fallback: discover internal links from the homepage.
    try {
      const home = await fetchText(`${siteUrl}/`, input);
      const parsed = parsePage(home.text, home.finalUrl || `${siteUrl}/`);
      urls = parsed.internalLinks;
    } catch {
      urls = [];
    }
  }
  const picked = selectRepresentativePages(urls, siteUrl, maxPages);
  const entries = await mapWithConcurrency(picked, Math.max(1, Math.min(input.concurrency ?? 5, 8)), (url) => auditSingleUrl(url, input));
  const audits = entries.map((entry) => entry.audit).filter((audit): audit is SeoAudit => Boolean(audit));
  return { siteUrl, pages: entries, rollup: rollupAudits(audits) };
}

export interface GeoRunResult {
  result: GeoAuditResult;
  sampledUrls: string[];
  homepageTitle: string;
}

/** Fetch robots.txt, llms.txt, sitemap and a page sample, then run the GEO audit. */
export async function runGeoAudit(input: { siteUrl: string; samplePages?: number } & FetchOptions): Promise<GeoRunResult> {
  const { siteUrl } = input;
  const samplePages = Math.max(0, Math.min(input.samplePages ?? 6, 12));
  const homeUrl = `${siteUrl}/`;
  const homeResponse = await fetchText(homeUrl, input);
  if (!homeResponse.ok) {
    throw new HttpRequestError(`Homepage returned HTTP ${homeResponse.status}`, homeUrl, homeResponse.status);
  }
  const homepage = parsePage(homeResponse.text, homeResponse.finalUrl || homeUrl);

  const robotsTxt = await fetchRobotsTxt(siteUrl, input);
  const llmsTxt = await fetchLlmsTxt(siteUrl, input);
  const sitemap = await fetchSitemapInfo(siteUrl, input);

  const sampleUrls = selectRepresentativePages(
    sitemap.urls.filter((url) => {
      try {
        return new URL(url).pathname.replace(/\/+$/, '') !== '';
      } catch {
        return false;
      }
    }),
    siteUrl,
    samplePages,
  );
  const sampleEntries = await mapWithConcurrency(sampleUrls, 5, async (url) => {
    try {
      const response = await fetchText(url, input);
      if (!response.ok) return null;
      return parsePage(response.text, response.finalUrl || url);
    } catch {
      return null;
    }
  });
  const sampledPages = sampleEntries.filter((page): page is ParsedPage => Boolean(page));

  const result = auditGeo({
    siteUrl,
    homepage,
    sampledPages,
    robotsTxt,
    llmsTxt,
    sitemapUrls: sitemap.urls,
    sitemapHasLastmod: sitemap.hasLastmod,
  });
  return { result, sampledUrls: sampleUrls, homepageTitle: homepage.title };
}
