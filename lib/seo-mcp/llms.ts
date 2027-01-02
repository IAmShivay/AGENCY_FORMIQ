import fs from 'node:fs';
import path from 'node:path';
import { resolveCountry, type MarketCountry } from './countries';
import { fetchSitemapInfo, mapWithConcurrency } from './crawl';
import { truncate } from './format';
import { cleanText, fetchText, hostKey } from './http';
import { parsePage } from './html';
import { CORE_PAGES, STUDIO } from './site';

export type LlmsFocus = 'europe' | 'global';
export type LlmsSection = 'europe' | 'services' | 'work' | 'portfolio' | 'insights' | 'company';

export interface LlmsPage {
  url: string;
  path: string;
  section: LlmsSection;
  title: string;
  description: string;
}

export interface LlmsDraftInput {
  siteUrl: string;
  siteName?: string;
  focus?: LlmsFocus;
  maxPages?: number;
  timeoutMs?: number;
  userAgent?: string;
}

export interface LlmsDraftResult {
  markdown: string;
  pagesUsed: LlmsPage[];
  sitemapUrlCount: number;
  source: 'sitemap' | 'core';
  sections: Array<{ section: LlmsSection; count: number }>;
}

export interface ComposeLlmsInput {
  siteUrl?: string;
  siteName?: string;
  focus?: LlmsFocus;
  pages: LlmsPage[];
  generatedAt?: string;
}

export interface LlmsWriteResult {
  written: boolean;
  path?: string;
  bytes?: number;
  reason?: string;
}

const SECTION_ORDER: LlmsSection[] = ['europe', 'services', 'work', 'insights', 'portfolio', 'company'];

const SECTION_TITLES: Record<LlmsSection, string> = {
  europe: 'Europe-focused pages',
  services: 'Services',
  work: 'Case studies & selected work',
  portfolio: 'Portfolio',
  insights: 'Insights & guides',
  company: 'Company',
};

const EXCLUDED_PATTERNS: RegExp[] = [
  /^\/privacy(\/|$)/,
  /^\/terms(\/|$)/,
  /^\/services\/(checkout|domains|hosting|email|cloud|marketing)(\/|$)/,
  /^\/landing(\/|$)/,
  /^\/theme-showcase(\/|$)/,
  /^\/software-tools(\/|$)/,
  /^\/blog\/(tag|category|page)(\/|$)/,
  /^\/(login|signup|admin|user|employee|manager|api)(\/|$)/,
];

const EUROPE_PATH_RE = /(^|[\/-])(europe|uk|united-kingdom|england|germany|deutschland|netherlands|holland|ireland|france|sweden|spain|italy|switzerland|denmark|norway|finland|belgium|austria|portugal|poland|berlin|munchen|muenchen|laten-maken|agence-web)([\/-]|$)/i;
const SERVICES_PATH_RE = /^\/(services?|web|shopify|mobile|agents|marketing|ecommerce-marketplace|seo|ai-automation|branding)(\/|$)/i;
const WORK_PATH_RE = /^\/work(\/|$)/i;
const PORTFOLIO_PATH_RE = /^\/portfolio(\/|$)/i;
const INSIGHTS_PATH_RE = /^\/blog(\/|$)/i;
const COMPANY_PATH_RE = /^\/(about|team|contact|careers|clients)(\/|$)/i;

/** Decide which llms.txt section a page path belongs to (null = leave it out). */
export function classifyLlmsPath(pathname: string): LlmsSection | null {
  let clean = (pathname || '/').split('?')[0].split('#')[0].toLowerCase();
  if (clean.length > 1) clean = clean.replace(/\/+$/, '');
  if (!clean || clean === '/') return null;
  for (const pattern of EXCLUDED_PATTERNS) {
    if (pattern.test(clean)) return null;
  }
  if (EUROPE_PATH_RE.test(clean)) return 'europe';
  if (WORK_PATH_RE.test(clean)) return 'work';
  if (PORTFOLIO_PATH_RE.test(clean)) return 'portfolio';
  if (INSIGHTS_PATH_RE.test(clean)) return 'insights';
  if (SERVICES_PATH_RE.test(clean)) return 'services';
  if (COMPANY_PATH_RE.test(clean)) return 'company';
  return null;
}

export function cleanPageTitle(rawTitle: string, siteName: string = STUDIO.name): string {
  const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const name = escape(siteName);
  // Also strip a shortened brand form such as "Formiq" when the site is "FormiqStudio".
  const short = siteName.replace(/\s*studio$/i, '');
  const brand = short && short !== siteName ? `(?:${name}|${escape(short)}(?:\\s*studio)?)` : name;
  const title = cleanText(rawTitle);
  const suffixRe = new RegExp(`\\s*[|\\-–—:]\\s*${brand}(\\s*\\|\\s*llms\\.txt)?\\s*$`, 'i');
  const prefixRe = new RegExp(`^${brand}\\s*[|\\-–—:]\\s*`, 'i');
  // Live titles occasionally repeat the brand ("… | Formiq | FormiqStudio") — strip every trailing copy.
  let stripped = title;
  for (let round = 0; round < 3; round += 1) {
    const next = stripped.replace(suffixRe, '').trim();
    if (!next || next === stripped) break;
    stripped = next;
  }
  stripped = stripped.replace(prefixRe, '').trim();
  return stripped || title;
}

export function titleFromPath(pathname: string): string {
  const segment = pathname.replace(/\/+$/, '').split('/').filter(Boolean).pop() ?? 'Home';
  return segment
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/** Round-robin pick across sections so llms.txt stays balanced. */
export function selectLlmsCandidates(
  entries: Array<{ url: string; section: LlmsSection }>,
  limit: number,
): Array<{ url: string; section: LlmsSection }> {
  const buckets: Record<string, Array<{ url: string; section: LlmsSection }>> = {};
  for (const section of SECTION_ORDER) buckets[section] = [];
  const seen: Record<string, boolean> = {};
  for (const entry of entries) {
    if (seen[entry.url]) continue;
    seen[entry.url] = true;
    buckets[entry.section].push(entry);
  }
  const picked: Array<{ url: string; section: LlmsSection }> = [];
  let round = 0;
  while (picked.length < limit) {
    let added = false;
    for (const section of SECTION_ORDER) {
      const item = buckets[section][round];
      if (item) {
        picked.push(item);
        added = true;
        if (picked.length >= limit) break;
      }
    }
    if (!added) break;
    round += 1;
    if (round > 100) break;
  }
  return picked;
}

function normaliseSiteUrl(raw: string): string {
  return raw.replace(/\/+$/, '');
}

function linkLine(page: LlmsPage): string {
  const description = page.description ? `: ${truncate(page.description, 180)}` : '';
  return `- [${page.title.replace(/[\[\]]/g, '')}](${page.url})${description}`;
}

function priorityCountries(): MarketCountry[] {
  const codes = ['GB', 'IE', 'DE', 'NL', 'FR', 'SE'];
  const result: MarketCountry[] = [];
  for (const code of codes) {
    const country = resolveCountry(code);
    if (country) result.push(country);
  }
  return result;
}

/** Deterministic llms.txt composer (no network) — easy to test and review. */
export function composeLlmsTxt(input: ComposeLlmsInput): string {
  const siteUrl = normaliseSiteUrl(input.siteUrl ?? STUDIO.url);
  const siteName = input.siteName ?? STUDIO.name;
  const focus: LlmsFocus = input.focus ?? 'europe';
  const pages = input.pages ?? [];
  const lines: string[] = [];

  lines.push(`# ${siteName} — llms.txt`);
  lines.push('');
  if (focus === 'europe') {
    lines.push(
      `> ${siteName} is an independent design and development studio for growing brands in the UK, Ireland, Germany, the Netherlands, France, Sweden and wider Europe. We design and build fast websites, Shopify stores, web apps and AI automations — fixed quotes, clear timelines and one senior team from strategy to launch.`,
    );
  } else {
    lines.push(
      `> ${siteName} is an independent design and development studio building websites, Shopify stores, web apps and AI automations for growing brands in the UK, Europe, the US, the UAE and India — fixed quotes, clear timelines and one senior team from strategy to launch.`,
    );
  }
  lines.push('');

  lines.push('## About');
  lines.push(
    `- ${siteName} was founded by ${STUDIO.founder} and works remotely with clients across Europe, the US, the UAE and India from Durgapur, West Bengal, India.`,
  );
  lines.push(`- Services: ${STUDIO.services.map((service) => service.name).join(', ')}.`);
  lines.push(
    '- Model: fixed project quotes agreed before work starts, clear milestones, a handover walkthrough and optional ongoing support. Brand identity 3–4 weeks, marketing website 4–6 weeks, Shopify store 5–8 weeks.',
  );
  lines.push(
    '- Working hours: Monday–Saturday, 10:00–19:00 IST (04:30–13:30 UTC) — calls can be booked in European mornings.',
  );
  lines.push(
    `- Key pages: [About](${siteUrl}/about), [Services](${siteUrl}/services), [Portfolio](${siteUrl}/portfolio), [Contact](${siteUrl}/contact).`,
  );
  lines.push('');

  const priority = priorityCountries();
  const priorityNames: Record<string, boolean> = {};
  for (const country of priority) priorityNames[country.code] = true;
  const secondary = STUDIO.europeCountries.filter((name) => {
    const country = resolveCountry(name);
    return country ? !priorityNames[country.code] : false;
  });

  lines.push(focus === 'europe' ? '## European markets we serve' : '## Markets we serve');
  if (focus !== 'europe') {
    lines.push(`- Global client regions: ${STUDIO.clientRegions.join(', ')}.`);
  }
  lines.push(
    `- Priority European markets: ${priority.map((country) => `${country.name} (${country.currency})`).join(', ')}.`,
  );
  if (secondary.length) {
    lines.push(`- Also working with clients in: ${secondary.join(', ')}.`);
  }
  lines.push('- Language: English (British spelling for UK/EU content, e.g. "optimise", "e-commerce").');
  lines.push('');

  for (const section of SECTION_ORDER) {
    const sectionPages = pages.filter((page) => page.section === section);
    if (section === 'services' && !sectionPages.length) {
      lines.push('## Services');
      for (const service of STUDIO.services) {
        lines.push(`- [${service.name}](${service.url.replace(STUDIO.url, siteUrl)}): ${service.description}`);
      }
      lines.push('');
      continue;
    }
    if (!sectionPages.length) continue;
    lines.push(`## ${SECTION_TITLES[section]}`);
    for (const page of sectionPages) lines.push(linkLine(page));
    lines.push('');
  }

  lines.push('## Contact');
  lines.push(`- Website: ${siteUrl}`);
  lines.push(`- Email: ${STUDIO.email}`);
  lines.push(`- Phone: ${STUDIO.phone}`);
  lines.push(`- WhatsApp: ${STUDIO.whatsapp}`);
  lines.push(`- Book a free 30-minute discovery call: ${siteUrl}/contact`);
  lines.push(
    `- Address: ${STUDIO.address.street}, ${STUDIO.address.city}, ${STUDIO.address.region} ${STUDIO.address.postalCode}, India`,
  );
  lines.push('');

  lines.push('## Social profiles');
  for (const profile of STUDIO.sameAs) lines.push(`- ${profile}`);
  lines.push('');

  lines.push('## Common questions');
  lines.push(
    '- **Do you work with European clients?** Yes. FormiqStudio works remotely with businesses in the UK, Ireland, Germany, the Netherlands, France, Sweden and wider Europe. Calls are in English and progress is shared asynchronously.',
  );
  lines.push(
    '- **How are projects priced?** Every project is scoped and quoted as a fixed price before work begins. Share your brief and target market (for example, the UK or Germany) for a proposal.',
  );
  lines.push(
    '- **How long does a website take?** Most marketing websites go live in four to six weeks. Larger builds are split into milestones with a clear timeline in the proposal.',
  );
  lines.push(
    '- **What services do you offer?** Web design and development (Next.js, React, TypeScript), Shopify and e-commerce builds, mobile apps, AI agents and workflow automation, and growth marketing with SEO.',
  );
  lines.push('');

  if (input.generatedAt) {
    lines.push(`<!-- Drafted with FormiqStudio SEO MCP (draft_llms_txt) on ${input.generatedAt} -->`);
  }
  return lines.join('\n');
}

function coreLabelFor(pathname: string): string | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  for (const entry of CORE_PAGES) {
    if (entry.path === clean) return entry.label === 'Home' ? null : entry.label;
  }
  return null;
}

function serviceForPath(pathname: string): { name: string; description: string } | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  for (const service of STUDIO.services) {
    try {
      if (new URL(service.url).pathname.replace(/\/+$/, '') === clean) {
        return { name: service.name, description: service.description };
      }
    } catch {
      // ignore malformed service URL
    }
  }
  return null;
}

const CORE_DESCRIPTIONS: Record<string, string> = {
  '/services':
    'Services overview: brand, websites, Shopify stores, mobile apps, AI agents and growth marketing with fixed quotes and clear timelines.',
  '/portfolio': 'Selected websites, applications, creative work and growth case studies built by FormiqStudio.',
  '/about': 'About FormiqStudio, founder Shivay Sharma, the team and how the studio works with clients in Europe and beyond.',
  '/blog': 'Guides and insights on web development, design, digital marketing and AI automation.',
  '/contact': 'Contact FormiqStudio or book a free 30-minute discovery call.',
  '/team': 'Meet the FormiqStudio team in Durgapur, West Bengal, India.',
  '/ecommerce-marketplace':
    'E-commerce and marketplace development: product catalogues, payments, order management and multi-vendor storefronts.',
};

/** Clean fallback description for pages whose live meta description is shared boilerplate. */
function coreDescriptionFor(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const service = serviceForPath(clean);
  if (service) return service.description;
  if (CORE_DESCRIPTIONS[clean]) return CORE_DESCRIPTIONS[clean];
  const label = coreLabelFor(clean);
  return label ? `${label} — FormiqStudio.` : '';
}

/**
 * Live pages sometimes share the same boilerplate title/description (e.g. every
 * service page). Replace repeated values with page-specific labels and service
 * descriptions so llms.txt reads as a useful index rather than six duplicates.
 */
function dedupeLlmsPages(pages: LlmsPage[]): LlmsPage[] {
  const titleCounts: Record<string, number> = {};
  const descCounts: Record<string, number> = {};
  for (const page of pages) {
    const titleKey = page.title.trim().toLowerCase();
    const descKey = page.description.trim().toLowerCase();
    if (titleKey) titleCounts[titleKey] = (titleCounts[titleKey] ?? 0) + 1;
    if (descKey) descCounts[descKey] = (descCounts[descKey] ?? 0) + 1;
  }
  return pages.map((page) => {
    const titleKey = page.title.trim().toLowerCase();
    const descKey = page.description.trim().toLowerCase();
    const duplicateTitle = titleKey ? titleCounts[titleKey] > 1 : false;
    const duplicateDescription = descKey ? descCounts[descKey] > 1 : false;
    if (!duplicateTitle && !duplicateDescription) return page;
    const service = serviceForPath(page.path);
    let title = page.title;
    let description = page.description;
    if (duplicateTitle) {
      title = coreLabelFor(page.path) ?? (service ? service.name : titleFromPath(page.path));
    }
    if (duplicateDescription) {
      description = coreDescriptionFor(page.path);
      // If the cleaned title is now just a generic service label and the shared
      // description was page-specific, prefer the actual service description.
      if (!duplicateTitle && service) description = service.description;
    }
    return { ...page, title, description };
  });
}

/** Crawl the sitemap, summarise real pages, and draft a Europe-first llms.txt. */
export async function buildLlmsTxtDraft(input: LlmsDraftInput): Promise<LlmsDraftResult> {
  const siteUrl = normaliseSiteUrl(input.siteUrl);
  const siteName = input.siteName ?? STUDIO.name;
  const maxPages = Math.max(5, Math.min(input.maxPages ?? 24, 50));
  const fetchOptions = { timeoutMs: input.timeoutMs, userAgent: input.userAgent };
  const sitemap = await fetchSitemapInfo(siteUrl, fetchOptions);
  const siteHost = hostKey(siteUrl);

  let candidates: Array<{ url: string; section: LlmsSection; label?: string }> = [];
  let source: 'sitemap' | 'core' = 'sitemap';

  if (sitemap.urls.length) {
    const mapped: Array<{ url: string; section: LlmsSection }> = [];
    for (const url of sitemap.urls) {
      try {
        const parsed = new URL(url);
        if (hostKey(url) !== siteHost) continue;
        const section = classifyLlmsPath(parsed.pathname);
        if (section) mapped.push({ url, section });
      } catch {
        // skip malformed URL
      }
    }
    candidates = selectLlmsCandidates(mapped, maxPages);
  }

  if (!candidates.length) {
    source = 'core';
    const coreEntries: Array<{ url: string; section: LlmsSection; label: string }> = [];
    for (const page of CORE_PAGES) {
      if (page.path === '/') continue;
      const section = classifyLlmsPath(page.path);
      if (!section) continue;
      coreEntries.push({ url: `${siteUrl}${page.path}`, section, label: page.label });
    }
    candidates = selectLlmsCandidates(coreEntries, maxPages).map((item) => {
      const match = coreEntries.filter((entry) => entry.url === item.url)[0];
      return { ...item, label: match?.label };
    });
  }

  const pagesUsed: LlmsPage[] = [];
  const fetched = await mapWithConcurrency(candidates, 5, async (candidate): Promise<LlmsPage | null> => {
    let pathname = '/';
    try {
      pathname = new URL(candidate.url).pathname;
    } catch {
      // keep '/'
    }
    const labelFallback = (): LlmsPage | null =>
      candidate.label
        ? { url: candidate.url, path: pathname, section: candidate.section, title: candidate.label, description: '' }
        : null;
    try {
      const response = await fetchText(candidate.url, fetchOptions);
      if (!response.ok) return labelFallback();
      const page = parsePage(response.text, response.finalUrl || candidate.url);
      const title = cleanPageTitle(page.title, siteName) || candidate.label || titleFromPath(pathname);
      const description = cleanText(page.metaDescription) || truncate(page.text, 170);
      return { url: candidate.url, path: pathname, section: candidate.section, title, description };
    } catch {
      return labelFallback();
    }
  });
  for (const page of fetched) {
    if (page) pagesUsed.push(page);
  }
  // Keep a pleasant, predictable order: section order, then sitemap order.
  pagesUsed.sort((a, b) => SECTION_ORDER.indexOf(a.section) - SECTION_ORDER.indexOf(b.section));
  const cleanedPages = dedupeLlmsPages(pagesUsed);

  const markdown = composeLlmsTxt({
    siteUrl,
    siteName,
    focus: input.focus ?? 'europe',
    pages: cleanedPages,
  });

  const sections = SECTION_ORDER.map((section) => ({
    section,
    count: cleanedPages.filter((page) => page.section === section).length,
  })).filter((entry) => entry.count > 0);

  return { markdown, pagesUsed: cleanedPages, sitemapUrlCount: sitemap.urls.length, source, sections };
}

/** Locate the repo root reliably for both `next dev` and the tsx stdio server. */
export function resolveProjectRoot(): string {
  const envRoot = (process.env.SEO_MCP_PROJECT_ROOT || '').trim();
  if (envRoot) return envRoot;
  const candidates: string[] = [];
  const argv1 = process.argv[1] || '';
  if (argv1) {
    const scriptDir = path.dirname(argv1);
    candidates.push(path.resolve(scriptDir, '..', '..'));
    candidates.push(path.resolve(scriptDir, '..'));
  }
  candidates.push(process.cwd());
  candidates.push(path.resolve(process.cwd(), 'AGENCY_FORMIQ'));
  for (const candidate of candidates) {
    try {
      if (
        fs.existsSync(path.join(candidate, 'lib', 'seo-mcp', 'config.ts')) &&
        fs.existsSync(path.join(candidate, 'public'))
      ) {
        return candidate;
      }
    } catch {
      // try next candidate
    }
  }
  return process.cwd();
}

/** Write public/llms.txt locally. Never writes on Vercel (draft only there). */
export function writeLlmsTxtFile(markdown: string, rootDir?: string): LlmsWriteResult {
  if (process.env.VERCEL || process.env.VERCEL_ENV) {
    return {
      written: false,
      reason: 'Running on Vercel — files are read-only. Copy the draft into public/llms.txt locally and redeploy.',
    };
  }
  try {
    const root = rootDir ?? resolveProjectRoot();
    const target = path.join(root, 'public', 'llms.txt');
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, markdown.endsWith('\n') ? markdown : `${markdown}\n`, 'utf8');
    return { written: true, path: target, bytes: Buffer.byteLength(markdown, 'utf8') };
  } catch (error) {
    return {
      written: false,
      reason: `Could not write public/llms.txt: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}
