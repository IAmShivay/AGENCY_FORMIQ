import { scoreBar } from './format';
import { findInJsonLd, sameAsUrls, type ParsedPage } from './html';
import { gradeFor, type AuditIssue, type CheckStatus, type IssueSeverity } from './seo-audit';

export interface GeoCheck {
  id: string;
  label: string;
  status: CheckStatus;
  points: number;
  max: number;
  detail: string;
  fix?: string;
  severity?: IssueSeverity;
}

export interface GeoSection {
  id: string;
  label: string;
  score: number;
  max: number;
  checks: GeoCheck[];
}

export interface GeoAuditInput {
  siteUrl: string;
  homepage: ParsedPage;
  sampledPages: ParsedPage[];
  robotsTxt: string | null;
  llmsTxt: string | null;
  sitemapUrls: string[];
  sitemapHasLastmod: boolean;
}

export interface GeoAuditResult {
  siteUrl: string;
  score: number;
  grade: string;
  sections: GeoSection[];
  issues: AuditIssue[];
  aiBots: Array<{ bot: string; purpose: string; allowed: boolean }>;
  stats: { sitemapUrls: number; pagesAnalyzed: number; schemaTypes: string[] };
  scoreBar: string;
}

export const AI_CRAWLERS: Array<{ bot: string; purpose: string }> = [
  { bot: 'GPTBot', purpose: 'OpenAI training crawl' },
  { bot: 'OAI-SearchBot', purpose: 'ChatGPT search index' },
  { bot: 'ChatGPT-User', purpose: 'ChatGPT browsing' },
  { bot: 'ClaudeBot', purpose: 'Anthropic crawl' },
  { bot: 'Claude-Web', purpose: 'Claude browsing' },
  { bot: 'PerplexityBot', purpose: 'Perplexity index' },
  { bot: 'Googlebot', purpose: 'Google Search' },
  { bot: 'Google-Extended', purpose: 'Gemini / AI Overviews grounding' },
  { bot: 'Applebot-Extended', purpose: 'Apple Intelligence' },
  { bot: 'Bingbot', purpose: 'Bing / Copilot' },
  { bot: 'CCBot', purpose: 'Common Crawl' },
  { bot: 'Amazonbot', purpose: 'Alexa / Amazon' },
];

interface RobotsGroup {
  agents: string[];
  rules: Array<{ allow: boolean; path: string }>;
}

export function parseRobotsGroups(robotsTxt: string): RobotsGroup[] {
  const groups: RobotsGroup[] = [];
  let current: RobotsGroup | null = null;
  const lines = robotsTxt.split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) continue;
    const colon = line.indexOf(':');
    if (colon < 0) continue;
    const field = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    if (field === 'user-agent') {
      if (!current || current.rules.length > 0) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
    } else if (field === 'allow' || field === 'disallow') {
      if (!current) continue;
      current.rules.push({ allow: field === 'allow', path: value });
    }
  }
  return groups;
}

function ruleMatches(path: string, rulePath: string): boolean {
  if (!rulePath) return false;
  const anchored = rulePath.endsWith('$');
  const body = anchored ? rulePath.slice(0, -1) : rulePath;
  const pattern = body
    .split('*')
    .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*');
  const regex = new RegExp(`^${pattern}${anchored ? '$' : ''}`);
  return regex.test(path);
}

/** Whether `bot` may crawl `path` according to robots.txt (longest-match, Allow wins ties). */
export function isBotAllowed(robotsTxt: string | null | undefined, bot: string, path = '/'): boolean {
  if (!robotsTxt || !robotsTxt.trim()) return true;
  const groups = parseRobotsGroups(robotsTxt);
  const lowerBot = bot.toLowerCase();
  const specific = groups.filter((group) => group.agents.some((agent) => agent !== '*' && lowerBot.includes(agent)));
  const wildcard = groups.filter((group) => group.agents.indexOf('*') !== -1);
  const matched = specific.length ? specific : wildcard;
  if (!matched.length) return true;

  let best: { allow: boolean; length: number } | null = null;
  for (const group of matched) {
    for (const rule of group.rules) {
      if (!rule.path) {
        if (!rule.allow) continue; // empty Disallow = allow everything
      }
      if (ruleMatches(path, rule.path)) {
        const length = rule.path.length;
        if (!best || length > best.length || (length === best.length && rule.allow && !best.allow)) {
          best = { allow: rule.allow, length };
        }
      }
    }
  }
  return best ? best.allow : true;
}

const EUROPE_TERM = '(europe|european|uk|united-kingdom|england|germany|deutschland|netherlands|holland|ireland|france|sweden|denmark|switzerland|spain|italy|belgium|austria|portugal|poland|norway|finland|berlin|munchen|muenchen|laten-maken|agence-web)';
const EUROPE_TOKEN_RE = new RegExp(`(^|[\\/-])${EUROPE_TERM}([\\/-]|$)`, 'i');
const EUROPE_CONTENT_PREFIX_RE = /^\/(blog|work|portfolio|case-studies)(\/|$)/i;
const EUROPE_TEXT_RE = /\b(europe|european|united kingdom|\buk\b|germany|netherlands|ireland|france|sweden|denmark|switzerland|spain|italy|belgium|austria|portugal|poland|norway|finland)\b/i;
const EUROPE_CURRENCY_RE = /(€|£|\bEUR\b|\bGBP\b)/;

function pathnameOf(url: string): string {
  try {
    return new URL(url).pathname.toLowerCase().replace(/\/+$/, '') || '/';
  } catch {
    return '';
  }
}

/** Dedicated Europe/country landing pages (not blog posts or case studies). */
export function isEuropeLandingPath(pathname: string): boolean {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/' || EUROPE_CONTENT_PREFIX_RE.test(clean)) return false;
  return EUROPE_TOKEN_RE.test(clean);
}

/** Blog posts, case studies or portfolio items targeting a European market. */
export function isEuropeContentPath(pathname: string): boolean {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (!EUROPE_CONTENT_PREFIX_RE.test(clean)) return false;
  return EUROPE_TOKEN_RE.test(clean);
}

function ratioScore(ratio: number, max: number): number {
  if (ratio >= 0.6) return max;
  if (ratio >= 0.3) return Math.round(max / 2);
  return 0;
}

/** Pure GEO (Generative Engine Optimisation) + Europe readiness audit. */
export function auditGeo(input: GeoAuditInput): GeoAuditResult {
  const { homepage, robotsTxt, llmsTxt, sitemapUrls, sitemapHasLastmod } = input;
  const pages: ParsedPage[] = [homepage].concat(input.sampledPages);
  const sections: GeoSection[] = [];

  const makeCheck = (
    id: string,
    label: string,
    points: number,
    max: number,
    detail: string,
    fix: string,
    severity: IssueSeverity,
    forceStatus?: CheckStatus,
  ): GeoCheck => {
    const computed: CheckStatus = points >= max ? 'pass' : points > 0 ? 'partial' : 'fail';
    const status: CheckStatus = forceStatus ?? computed;
    return { id, label, status, points, max, detail, fix, severity };
  };

  // A. AI crawler access — 20
  const aiBots = AI_CRAWLERS.map((crawler) => ({
    bot: crawler.bot,
    purpose: crawler.purpose,
    allowed: isBotAllowed(robotsTxt, crawler.bot, '/'),
  }));
  const allowedBots = aiBots.filter((item) => item.allowed);
  const blockedBots = aiBots.filter((item) => !item.allowed).map((item) => item.bot);
  const crawlerPoints = Math.round((allowedBots.length / aiBots.length) * 20);
  const crawlerCheck = makeCheck(
    'ai-crawler-access',
    'AI crawler access (robots.txt)',
    crawlerPoints,
    20,
    blockedBots.length
      ? `${allowedBots.length}/${aiBots.length} AI/search crawlers allowed. Blocked: ${blockedBots.join(', ')}.`
      : `All ${aiBots.length} key AI/search crawlers are allowed.`,
    'Group the AI bots (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-Web, PerplexityBot, Googlebot, Google-Extended, Applebot-Extended, Bingbot, CCBot, Amazonbot) in one robots.txt group with "Allow: /" so every answer engine can read the site.',
    crawlerPoints === 20 ? 'info' : crawlerPoints >= 10 ? 'warning' : 'critical',
  );
  sections.push({ id: 'ai-crawler-access', label: 'AI crawler access', score: crawlerPoints, max: 20, checks: [crawlerCheck] });

  // B. llms.txt — 15
  const llmsChecks: GeoCheck[] = [];
  const llmsPresent = Boolean(llmsTxt && llmsTxt.trim());
  llmsChecks.push(
    makeCheck(
      'llms-txt-exists',
      'llms.txt published',
      llmsPresent ? 5 : 0,
      5,
      llmsPresent ? `Found /llms.txt (${(llmsTxt as string).length} chars).` : 'No /llms.txt reachable at the site root.',
      'Publish /llms.txt at the site root. Use the draft_llms_txt tool to generate one from live pages, then deploy it.',
      'warning',
    ),
  );
  const text = llmsTxt ?? '';
  const hasTitle = /^#\s+\S/m.test(text);
  const hasSummary = /^>\s*\S/m.test(text);
  const formatPts = hasTitle && hasSummary ? 4 : hasTitle || hasSummary ? 2 : 0;
  llmsChecks.push(
    makeCheck(
      'llms-txt-format',
      'llms.txt format (title + summary)',
      formatPts,
      4,
      hasTitle && hasSummary ? 'Has an H1 title and a "> summary" block.' : `Title: ${hasTitle ? 'yes' : 'no'}, summary block: ${hasSummary ? 'yes' : 'no'}.`,
      'Start llms.txt with "# Brand — llms.txt" followed by a "> one-paragraph summary" written for answer engines.',
      'warning',
    ),
  );
  const llmsLinks = (text.match(/\]\(https?:\/\//g) ?? []).length;
  const llmsAllUrls = (text.match(/https?:\/\/[^\s)<>]+/g) ?? []).length;
  const llmsBareUrls = Math.max(0, llmsAllUrls - llmsLinks);
  const llmsHeadings = (text.match(/^##\s+\S/gm) ?? []).length;
  const structurePts =
    llmsLinks >= 8 && llmsHeadings >= 4
      ? 4
      : (llmsLinks >= 3 && llmsHeadings >= 2) || (llmsBareUrls >= 3 && llmsHeadings >= 2)
        ? 2
        : 0;
  const linkDetail = `${llmsHeadings} sections, ${llmsLinks} markdown link${llmsLinks === 1 ? '' : 's'}${
    llmsBareUrls ? `, ${llmsBareUrls} bare URL${llmsBareUrls === 1 ? '' : 's'}` : ''
  } found.`;
  llmsChecks.push(
    makeCheck(
      'llms-txt-structure',
      'llms.txt sections & links',
      structurePts,
      4,
      linkDetail,
      llmsBareUrls && !llmsLinks
        ? 'Convert the bare URLs into descriptive markdown links like `- [Page title](https://…)` under clear sections so AI engines can pick the right page.'
        : 'Organise llms.txt into clear sections (About, Services, Work, Insights, Contact) with markdown links to the most important pages.',
      'warning',
    ),
  );
  const marketMention = EUROPE_TEXT_RE.test(text);
  llmsChecks.push(
    makeCheck(
      'llms-txt-market',
      'llms.txt speaks to European buyers',
      marketMention ? 2 : 0,
      2,
      marketMention ? 'Mentions Europe/UK markets.' : 'Does not mention Europe/UK markets.',
      'Add a short "European clients" section naming the countries you serve (UK, Ireland, Germany, Netherlands, France, Sweden…) and how you work with them.',
      'warning',
    ),
  );
  sections.push({ id: 'llms-txt', label: 'llms.txt guidance', score: llmsChecks.reduce((s, c) => s + c.points, 0), max: 15, checks: llmsChecks });

  // C. Entity & structured data — 15
  const entityChecks: GeoCheck[] = [];
  const homeTypes = homepage.schemaTypes;
  const validBlocks = homepage.jsonLd.filter((block) => block.valid);
  const hasJsonLd = validBlocks.length > 0 && homeTypes.length > 0;
  entityChecks.push(
    makeCheck(
      'homepage-jsonld',
      'Homepage JSON-LD present',
      hasJsonLd ? 4 : homepage.jsonLd.length ? 1 : 0,
      4,
      hasJsonLd ? `Schema types: ${homeTypes.join(', ')}` : homepage.jsonLd.length ? 'JSON-LD is present but invalid.' : 'No JSON-LD on the homepage.',
      'Add JSON-LD to the homepage (use generate_jsonld for Organization / ProfessionalService + WebSite).',
      'warning',
    ),
  );
  const entityTypes = ['Organization', 'LocalBusiness', 'ProfessionalService', 'Corporation', 'OnlineBusiness', 'Store'];
  const hasEntity = homeTypes.some((type) => entityTypes.indexOf(type) !== -1);
  entityChecks.push(
    makeCheck(
      'primary-entity',
      'Primary entity schema (Organization/ProfessionalService)',
      hasEntity ? 4 : 0,
      4,
      hasEntity ? 'Primary entity type found.' : 'No Organization / LocalBusiness / ProfessionalService type found.',
      'Declare one primary entity with a stable @id (e.g. https://www.formiqstudio.in/#organization) and reference it from Service/Article schema.',
      'warning',
    ),
  );
  const socialProfiles = sameAsUrls(homepage.jsonLd);
  entityChecks.push(
    makeCheck(
      'sameas-profiles',
      'sameAs social profiles',
      socialProfiles.length >= 2 ? 4 : socialProfiles.length === 1 ? 2 : 0,
      4,
      socialProfiles.length ? `${socialProfiles.length} sameAs profile(s).` : 'No sameAs profile links in JSON-LD.',
      'Add sameAs links (Instagram, LinkedIn, YouTube, Facebook) so AI engines can merge the brand entity across the web.',
      'warning',
    ),
  );
  const jsonLdStrings = findInJsonLd(homepage.jsonLd, (record) =>
    ['telephone', 'email', 'address', 'contactPoint', 'postalCode'].map((key) => {
      const value = record[key];
      return typeof value === 'string' ? value : value ? key : '';
    }),
  );
  const contactSignals = jsonLdStrings.filter(Boolean).length;
  entityChecks.push(
    makeCheck(
      'contact-details',
      'Contact details in JSON-LD',
      contactSignals >= 2 ? 3 : contactSignals === 1 ? 1 : 0,
      3,
      contactSignals ? `${contactSignals} contact signal(s) found.` : 'No telephone/email/address in JSON-LD.',
      'Include telephone, email, address and contactPoint in the Organization/ProfessionalService schema.',
      'warning',
    ),
  );
  sections.push({ id: 'entity-structured-data', label: 'Entity & structured data', score: entityChecks.reduce((s, c) => s + c.points, 0), max: 15, checks: entityChecks });

  // D. Content citability — 20
  const citabilityChecks: GeoCheck[] = [];
  const questionPages = pages.filter((page) => page.questionsInHeadings >= 2).length;
  const anyQuestionPages = pages.filter((page) => page.questionsInHeadings >= 1).length;
  const totalQuestions = pages.reduce((sum, page) => sum + page.questionsInHeadings, 0);
  citabilityChecks.push(
    makeCheck(
      'question-headings',
      'Question-style headings (how/what/why)',
      questionPages > 0 ? 4 : anyQuestionPages > 0 ? 2 : 0,
      4,
      `${totalQuestions} question heading(s) across ${pages.length} pages.`,
      'Add H2/H3 headings written as real buyer questions ("How much does a Shopify store cost in the UK?") and answer them directly underneath.',
      'warning',
    ),
  );
  const faqPages = pages.filter((page) => page.hasFaqSchema).length;
  citabilityChecks.push(
    makeCheck(
      'faq-schema',
      'FAQ / answer structure',
      faqPages > 0 ? 4 : totalQuestions >= 3 ? 2 : 0,
      4,
      faqPages > 0 ? `FAQPage schema on ${faqPages} page(s).` : `${totalQuestions} question heading(s), no FAQPage schema.`,
      'Add genuine Q&A blocks with FAQPage JSON-LD on service and article pages. Answer engines quote these.',
      'warning',
    ),
  );
  const structuredPages = pages.filter((page) => page.listItems >= 3 || page.tables >= 1).length;
  citabilityChecks.push(
    makeCheck(
      'lists-and-tables',
      'Lists & comparison tables',
      structuredPages >= Math.ceil(pages.length / 2) ? 4 : structuredPages > 0 ? 2 : 0,
      4,
      `${structuredPages}/${pages.length} pages use lists or tables.`,
      'Turn processes, pricing and comparisons into bullet lists and tables — they are far easier for LLMs to extract and cite.',
      'warning',
    ),
  );
  const deepPages = pages.filter((page) => page.wordCount >= 300).length;
  const depthRatio = deepPages / Math.max(1, pages.length);
  citabilityChecks.push(
    makeCheck(
      'answer-depth',
      'Substantive answer-first content',
      ratioScore(depthRatio, 4),
      4,
      `${deepPages}/${pages.length} pages have 300+ words.`,
      'Expand key pages to 600+ words with an answer-first opening paragraph, specific details, proof and FAQs.',
      'warning',
    ),
  );
  const clearHeadingPages = pages.filter((page) => page.h1.length === 1 && page.h2.length >= 3).length;
  citabilityChecks.push(
    makeCheck(
      'heading-clarity',
      'One H1 + descriptive H2 outline',
      ratioScore(clearHeadingPages / Math.max(1, pages.length), 4),
      4,
      `${clearHeadingPages}/${pages.length} pages have exactly one H1 and 3+ H2 sections.`,
      'Give every page one clear H1 and 3+ descriptive H2 sections so AI systems can chunk and quote the page accurately.',
      'warning',
    ),
  );
  sections.push({ id: 'content-citability', label: 'Content citability for AI answers', score: citabilityChecks.reduce((s, c) => s + c.points, 0), max: 20, checks: citabilityChecks });

  // E. Freshness & authorship — 10
  const freshnessChecks: GeoCheck[] = [];
  const hasDates = pages.some(
    (page) =>
      Boolean(page.timeMeta.published || page.timeMeta.modified) ||
      /"(datePublished|dateModified)"\s*:/.test(page.jsonLd.map((block) => block.raw).join(' ')),
  );
  freshnessChecks.push(
    makeCheck(
      'content-dates',
      'Published / updated dates',
      hasDates ? 4 : 0,
      4,
      hasDates ? 'Dates found in meta tags or JSON-LD.' : 'No publish/update dates found.',
      'Add datePublished/dateModified (Article schema + meta tags) and show "Last updated" on articles so AI engines trust freshness.',
      'warning',
    ),
  );
  const hasAuthor = pages.some(
    (page) =>
      Boolean(page.author) ||
      /"author"\s*:/.test(page.jsonLd.map((block) => block.raw).join(' ')),
  );
  freshnessChecks.push(
    makeCheck(
      'author-signals',
      'Named author / byline',
      hasAuthor ? 3 : 0,
      3,
      hasAuthor ? 'Author signals found.' : 'No author byline or author schema found.',
      'Add a named author with a short bio and Person schema to articles; E-E-A-T matters for both Google and LLM citations.',
      'warning',
    ),
  );
  freshnessChecks.push(
    makeCheck(
      'sitemap-lastmod',
      'Sitemap lastmod dates',
      sitemapHasLastmod ? 3 : 0,
      3,
      sitemapHasLastmod ? 'Sitemap includes <lastmod>.' : 'Sitemap has no <lastmod> entries.',
      'Include accurate <lastmod> values in sitemap.xml so crawlers re-fetch changed pages sooner.',
      'info',
    ),
  );
  sections.push({ id: 'freshness-authority', label: 'Freshness & authorship', score: freshnessChecks.reduce((s, c) => s + c.points, 0), max: 10, checks: freshnessChecks });

  // F. Europe market readiness — 15
  const europeChecks: GeoCheck[] = [];
  const europePages = sitemapUrls.filter((url) => isEuropeLandingPath(pathnameOf(url)));
  europeChecks.push(
    makeCheck(
      'europe-pages',
      'Europe / country landing pages',
      europePages.length >= 2 ? 5 : europePages.length === 1 ? 3 : 0,
      5,
      europePages.length ? `${europePages.length} market page(s) in the sitemap (e.g. ${europePages[0]}).` : 'No Europe or country-targeted landing pages found in the sitemap.',
      'Create Europe-targeted landing pages (e.g. /europe, /web-design-uk, /shopify-agency-germany) with local proof, EUR/GBP pricing and FAQs.',
      'warning',
    ),
  );
  europeChecks.push(
    makeCheck(
      'hreflang',
      'hreflang alternates',
      homepage.hreflang.length > 0 ? 3 : 0,
      3,
      homepage.hreflang.length ? `${homepage.hreflang.length} hreflang link(s).` : 'No hreflang alternates on the homepage.',
      'Add hreflang alternates (en, en-GB, en-IE, x-default) on the homepage and any country/language variants.',
      'warning',
    ),
  );
  const homeMentionsEurope = EUROPE_TEXT_RE.test(homepage.text);
  europeChecks.push(
    makeCheck(
      'homepage-market',
      'Homepage states European markets',
      homeMentionsEurope ? 3 : 0,
      3,
      homeMentionsEurope ? 'Homepage mentions European markets.' : 'Homepage does not mention Europe / UK markets.',
      'Say clearly above the fold and in the footer that you work with clients in the UK, Ireland, Germany, the Netherlands, France, Sweden and wider Europe.',
      'warning',
    ),
  );
  const hasEuropeCurrency = EUROPE_CURRENCY_RE.test(homepage.text);
  europeChecks.push(
    makeCheck(
      'europe-commercial-signals',
      'EUR / GBP commercial signals',
      hasEuropeCurrency ? 2 : 0,
      2,
      hasEuropeCurrency ? 'Homepage shows € / £ / EUR / GBP signals.' : 'No EUR/GBP pricing or currency signals on the homepage.',
      'Show GBP/EUR pricing or "invoiced in GBP/EUR" and currency-aware quotes to match European search intent.',
      'warning',
    ),
  );
  const europeContent = sitemapUrls.filter((url) => isEuropeContentPath(pathnameOf(url)));
  europeChecks.push(
    makeCheck(
      'europe-content',
      'Europe-focused articles / case studies',
      europeContent.length > 0 ? 2 : 0,
      2,
      europeContent.length ? `${europeContent.length} Europe-focused content URL(s) found.` : 'No Europe-focused articles or case studies found.',
      'Publish Europe-specific content: market guides, country case studies and comparison pages ("Shopify agency for UK brands").',
      'warning',
    ),
  );
  sections.push({ id: 'europe-market-readiness', label: 'Europe market readiness', score: europeChecks.reduce((s, c) => s + c.points, 0), max: 15, checks: europeChecks });

  // G. Discovery — 5
  const discoveryChecks: GeoCheck[] = [
    makeCheck(
      'sitemap-urls',
      'XML sitemap with public pages',
      sitemapUrls.length > 0 ? 3 : 0,
      3,
      sitemapUrls.length ? `${sitemapUrls.length} URL(s) in the sitemap.` : 'No sitemap URLs found.',
      'Publish /sitemap.xml with canonical public pages and submit it in Google Search Console and Bing Webmaster Tools.',
      'warning',
    ),
    makeCheck(
      'robots-sitemap',
      'robots.txt declares the sitemap',
      /^sitemap:\s*\S+/im.test(robotsTxt ?? '') ? 2 : 0,
      2,
      /^sitemap:\s*\S+/im.test(robotsTxt ?? '') ? 'Sitemap line present in robots.txt.' : 'robots.txt does not declare a Sitemap.',
      'Add "Sitemap: https://www.formiqstudio.in/sitemap.xml" to robots.txt.',
      'info',
    ),
  ];
  sections.push({ id: 'discovery', label: 'Discovery & indexing', score: discoveryChecks.reduce((s, c) => s + c.points, 0), max: 5, checks: discoveryChecks });

  const score = sections.reduce((sum, section) => sum + section.score, 0);
  const issues: AuditIssue[] = [];
  for (const section of sections) {
    for (const check of section.checks) {
      if (check.status !== 'pass' && check.fix) {
        issues.push({
          id: check.id,
          severity: check.severity ?? (check.status === 'fail' ? 'warning' : 'info'),
          title: check.label,
          detail: check.detail,
          fix: check.fix,
        });
      }
    }
  }

  return {
    siteUrl: input.siteUrl,
    score,
    grade: gradeFor(score),
    sections,
    issues,
    aiBots,
    stats: { sitemapUrls: sitemapUrls.length, pagesAnalyzed: pages.length, schemaTypes: homeTypes },
    scoreBar: scoreBar(score),
  };
}
