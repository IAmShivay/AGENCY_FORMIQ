import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { getSeoMcpConfig, resolveAiProvider, SERVER_NAME, SERVER_VERSION, type SeoMcpConfig } from './config';
import { generateContentBrief } from './content-brief';
import { MARKETS, resolveCountry } from './countries';
import { crawlSiteAudit, runGeoAudit, type GeoRunResult, type SiteAuditResult } from './crawl';
import { markdownTable, scoreBar, severityLabel, statusIcon, truncate } from './format';
import { fetchText, joinUrl } from './http';
import { parsePage } from './html';
import { submitIndexNow } from './indexnow';
import { generateJsonLd, type JsonLdKind } from './jsonld';
import { buildLlmsTxtDraft, writeLlmsTxtFile } from './llms';
import { auditSeo, gradeFor, type AuditIssue, type SeoAudit } from './seo-audit';
import { STUDIO } from './site';
import { researchEuropeKeywords } from './suggest';

export type ToolResult = {
  content: Array<{ type: 'text'; text: string }>;
  isError?: boolean;
};

const ok = (text: string): ToolResult => ({ content: [{ type: 'text', text }] });
const fail = (text: string): ToolResult => ({ content: [{ type: 'text', text }], isError: true });

async function runSafe<T>(input: T, fn: (args: T) => Promise<string>): Promise<ToolResult> {
  try {
    return ok(await fn(input));
  } catch (error) {
    return fail(`Error: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function pathOf(url: string): string {
  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}`;
  } catch {
    return url;
  }
}

function primaryIssue(issues: AuditIssue[]): AuditIssue | null {
  let best: AuditIssue | null = null;
  const rank: Record<string, number> = { critical: 0, warning: 1, info: 2 };
  for (const issue of issues) {
    if (!best || (rank[issue.severity] ?? 3) < (rank[best.severity] ?? 3)) best = issue;
  }
  return best;
}

function formatIssues(issues: AuditIssue[]): string {
  if (!issues.length) return '_No issues found._';
  const blocks = issues.map((issue, index) => {
    const lines: string[] = [];
    lines.push(`#### ${index + 1}. ${severityLabel(issue.severity)} — ${issue.title}`);
    lines.push(`- **Found:** ${issue.detail}`);
    lines.push(`- **Fix:** ${issue.fix}`);
    return lines.join('\n');
  });
  return blocks.join('\n\n');
}

function formatSingleAudit(audit: SeoAudit, requestedUrl: string): string {
  const metricRows: Array<[string, string]> = [
    ['HTTP status', String(audit.status)],
    ['Title', `${audit.metrics.titleLength} chars`],
    ['Meta description', `${audit.metrics.metaDescriptionLength} chars`],
    ['Word count', String(audit.metrics.wordCount)],
    ['H1 headings', String(audit.metrics.h1Count)],
    ['Images / missing alt', `${audit.metrics.images} / ${audit.metrics.imagesMissingAlt}`],
    ['Internal / external links', `${audit.metrics.internalLinks} / ${audit.metrics.externalLinks}`],
    ['Structured data', audit.metrics.schemaTypes.length ? audit.metrics.schemaTypes.join(', ') : 'none'],
    ['HTML size', `${Math.round(audit.metrics.htmlBytes / 1024)} KB`],
    ['Response time', `${audit.metrics.responseMs} ms`],
  ];
  const lines: string[] = [];
  lines.push(`# On-page SEO audit — ${audit.url}`);
  lines.push('');
  if (requestedUrl && requestedUrl !== audit.finalUrl) {
    lines.push(`_Requested: ${requestedUrl} → final URL after redirects: ${audit.finalUrl}_`);
    lines.push('');
  }
  lines.push(`**Score: ${audit.score}/100 · Grade ${audit.grade}**`);
  lines.push('');
  lines.push('```');
  lines.push(scoreBar(audit.score));
  lines.push('```');
  lines.push('');
  lines.push('## Key metrics');
  lines.push(markdownTable(['Metric', 'Value'], metricRows));
  lines.push('');
  lines.push('## Checks');
  lines.push(
    markdownTable(
      ['Check', 'Result', 'Points', 'Detail'],
      audit.checks.map((check) => [
        check.label,
        `${statusIcon(check.status)} ${check.status}`,
        `${check.points}/${check.max}`,
        truncate(check.detail, 160),
      ]),
    ),
  );
  lines.push('');
  lines.push(`## Issues to fix (${audit.issues.length})`);
  lines.push(formatIssues(audit.issues));
  return lines.join('\n');
}

function formatSiteAudit(result: SiteAuditResult, includeDetails: boolean): string {
  const { rollup } = result;
  const lines: string[] = [];
  lines.push(`# Site-wide SEO audit — ${result.siteUrl}`);
  lines.push('');
  lines.push(
    `**Pages audited: ${rollup.pageCount} · Average score: ${rollup.averageScore}/100 (Grade ${gradeFor(rollup.averageScore)}) · Issues found: ${rollup.issueCount}**`,
  );
  lines.push('');
  lines.push('## Page scores');
  lines.push(
    markdownTable(
      ['Page', 'Score', 'Grade', 'HTTP', 'Words', 'Title', 'Top issue'],
      result.pages.map((entry) => {
        if (!entry.audit) {
          return [pathOf(entry.url), '—', '—', entry.status === null ? 'error' : String(entry.status), '—', '—', truncate(entry.error ?? 'Fetch failed', 80)];
        }
        const top = primaryIssue(entry.audit.issues);
        return [
          pathOf(entry.url),
          `${entry.audit.score}/100`,
          entry.audit.grade,
          String(entry.audit.status),
          String(entry.audit.metrics.wordCount),
          `${entry.audit.metrics.titleLength} ch`,
          top ? `${top.title}` : 'None',
        ];
      }),
    ),
  );
  lines.push('');
  lines.push('## Most common issues');
  if (rollup.issueTypes.length) {
    lines.push(
      markdownTable(
        ['Severity', 'Issue', 'Pages', 'How to fix'],
        rollup.issueTypes.map((issue) => [severityLabel(issue.severity), issue.title, String(issue.count), issue.fix]),
      ),
    );
  } else {
    lines.push('No issues found across the audited pages.');
  }
  lines.push('');

  const critical = rollup.issueTypes.filter((issue) => issue.severity === 'critical');
  const warnings = rollup.issueTypes.filter((issue) => issue.severity === 'warning');
  if (critical.length || warnings.length) {
    lines.push('## Priority order');
    let step = 1;
    for (const issue of critical.concat(warnings).slice(0, 6)) {
      lines.push(`${step}. **${issue.title}** (${issue.count} page${issue.count === 1 ? '' : 's'}) — ${issue.fix}`);
      step += 1;
    }
    lines.push('');
  }

  if (includeDetails) {
    lines.push('## Issues by page');
    for (const entry of result.pages) {
      if (!entry.audit) {
        lines.push(`- \`${pathOf(entry.url)}\` — could not be fetched: ${entry.error ?? 'unknown error'}`);
        continue;
      }
      const titles = entry.audit.issues.map((issue) => issue.title);
      lines.push(
        titles.length
          ? `- \`${pathOf(entry.url)}\` (${entry.audit.score}/100, ${entry.audit.grade}): ${titles.join('; ')}`
          : `- \`${pathOf(entry.url)}\` (${entry.audit.score}/100, ${entry.audit.grade}): clean`,
      );
    }
    lines.push('');
  }
  return lines.join('\n');
}

function formatGeoRun(run: GeoRunResult): string {
  const result = run.result;
  const lines: string[] = [];
  lines.push(`# GEO / AI-search readiness audit — ${result.siteUrl}`);
  lines.push('');
  lines.push(`**Score: ${result.score}/100 · Grade ${result.grade}**`);
  lines.push('');
  lines.push('```');
  lines.push(result.scoreBar);
  lines.push('```');
  lines.push('');
  lines.push(
    `Analyzed the homepage, ${result.stats.pagesAnalyzed - 1} sampled page(s) (${run.sampledUrls.map(pathOf).join(', ') || 'none'}), robots.txt, llms.txt and ${result.stats.sitemapUrls} sitemap URL(s).`,
  );
  lines.push('');
  lines.push('## Score by area');
  lines.push(
    markdownTable(
      ['Area', 'Score', 'Status'],
      result.sections.map((section) => {
        const status = section.score >= section.max ? 'pass' : section.score > 0 ? 'partial' : 'fail';
        return [section.label, `${section.score}/${section.max}`, `${statusIcon(status)} ${status}`];
      }),
    ),
  );
  lines.push('');
  lines.push('## AI crawler access (robots.txt)');
  lines.push(
    markdownTable(
      ['Crawler', 'Purpose', 'Access'],
      result.aiBots.map((bot) => [bot.bot, bot.purpose, bot.allowed ? '✅ allowed' : '❌ blocked']),
    ),
  );
  lines.push('');
  lines.push('## Section details');
  for (const section of result.sections) {
    lines.push('');
    lines.push(`### ${section.label} — ${section.score}/${section.max}`);
    lines.push(
      markdownTable(
        ['Check', 'Status', 'Points', 'Detail'],
        section.checks.map((check) => [
          check.label,
          `${statusIcon(check.status)} ${check.status}`,
          `${check.points}/${check.max}`,
          truncate(check.detail, 200),
        ]),
      ),
    );
  }
  lines.push('');
  lines.push(`## Priority fixes (${result.issues.length})`);
  lines.push(formatIssues(result.issues));
  return lines.join('\n');
}

const TOOL_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true,
};

export interface SeoMcpServerBundle {
  server: McpServer;
  config: SeoMcpConfig;
}

/** Build a fresh MCP server with all SEO/GEO tools registered. */
export function buildSeoMcpServer(overrides: Partial<SeoMcpConfig> = {}): SeoMcpServerBundle {
  const config: SeoMcpConfig = { ...getSeoMcpConfig(), ...overrides };
  const aiProvider = resolveAiProvider(config);
  const server = new McpServer(
    { name: SERVER_NAME, version: SERVER_VERSION },
    {
      capabilities: { tools: {}, prompts: {} },
      instructions: [
        'FormiqStudio SEO + GEO MCP server. Optimises formiqstudio.in for classic search and AI answer engines (ChatGPT, Perplexity, Gemini, Claude, Copilot) with a European market focus plus target markets in the US, UAE, India and Australia.',
        'Typical workflow: geo_audit for AI-search readiness and Europe gaps, crawl_site_audit / seo_audit_page for on-page issues, europe_keyword_ideas for demand by target market, europe_content_brief to plan pages, generate_jsonld for schema, draft_llms_txt for the AI guidance file, and indexnow_submit after deploying new URLs.',
      ].join(' '),
    },
  );

  // 1. Single-page on-page SEO audit
  server.registerTool(
    'seo_audit_page',
    {
      title: 'Audit one page for on-page SEO',
      description:
        'Fetches a live page and runs a 15-point on-page SEO audit (title, meta description, H1/heading order, canonical, indexability, content depth, image alt text, JSON-LD, Open Graph, internal links, lang, viewport, HTTPS, payload/response time). Returns a 0–100 score, grade, check table and prioritised fixes. `url` can be an absolute URL or a path on the configured site.',
      inputSchema: {
        url: z.string().optional().describe('Absolute URL or site-relative path (e.g. "/shopify" or "https://www.formiqstudio.in/blog/..."). Defaults to the homepage.'),
      },
      annotations: TOOL_ANNOTATIONS,
    },
    async (input) =>
      runSafe(input, async (args) => {
        const requested = joinUrl(config.siteUrl, (args.url ?? '/').trim() || '/');
        const response = await fetchText(requested, {
          timeoutMs: config.requestTimeoutMs,
          userAgent: config.userAgent,
        });
        const finalUrl = response.finalUrl || requested;
        const page = parsePage(response.text, finalUrl);
        const audit = auditSeo(page, {
          status: response.status,
          elapsedMs: response.elapsedMs,
          bytes: response.bytes,
          finalUrl,
        });
        return formatSingleAudit(audit, requested);
      }),
  );

  // 2. Site-wide crawl audit
  server.registerTool(
    'crawl_site_audit',
    {
      title: 'Crawl the site and audit pages',
      description:
        'Reads /sitemap.xml, selects a representative spread of pages (services, work, blog, company, home) and runs the on-page SEO audit on up to 40 pages. Returns per-page scores, the most common issues ranked by severity and an aggregated fix list. Pages are fetched live, so it reflects the deployed site.',
      inputSchema: {
        maxPages: z.number().int().min(1).max(40).optional().describe('Number of pages to audit (default 15, max 40).'),
        includeDetails: z.boolean().optional().describe('Include an "Issues by page" summary (default true).'),
      },
      annotations: TOOL_ANNOTATIONS,
    },
    async (input) =>
      runSafe(input, async (args) => {
        const result = await crawlSiteAudit({
          siteUrl: config.siteUrl,
          maxPages: args.maxPages ?? 15,
          concurrency: 5,
          timeoutMs: config.requestTimeoutMs,
          userAgent: config.userAgent,
        });
        if (!result.pages.length) {
          throw new Error('No pages could be audited. Check that the site is reachable and /sitemap.xml returns URLs.');
        }
        return formatSiteAudit(result, args.includeDetails !== false);
      }),
  );

  // 3. GEO / AI-search + Europe readiness audit
  server.registerTool(
    'geo_audit',
    {
      title: 'GEO / AI-search readiness audit (Europe focus)',
      description:
        'Audits how ready the site is to be cited by AI answer engines (ChatGPT, Perplexity, Gemini, Claude, Copilot) and to win European traffic. Checks robots.txt access for 12 AI/search crawlers, /llms.txt quality and Europe focus, entity JSON-LD + sameAs profiles, content citability (question headings, FAQ schema, lists/tables, answer depth, heading clarity), freshness/author signals, Europe market readiness (country pages, hreflang, European market mentions, EUR/GBP signals, Europe content) and discovery. Returns a 0–100 score with prioritised fixes.',
      inputSchema: {
        samplePages: z.number().int().min(1).max(12).optional().describe('Internal pages to sample alongside the homepage (default 6, max 12).'),
      },
      annotations: TOOL_ANNOTATIONS,
    },
    async (input) =>
      runSafe(input, async (args) => {
        const run = await runGeoAudit({
          siteUrl: config.siteUrl,
          samplePages: args.samplePages ?? 6,
          timeoutMs: config.requestTimeoutMs,
          userAgent: config.userAgent,
        });
        return formatGeoRun(run);
      }),
  );

  // 4. Keyword research by target market via live Google autocomplete
  server.registerTool(
    'europe_keyword_ideas',
    {
      title: 'Keyword ideas by market (Google autocomplete)',
      description:
        'Pulls live Google autocomplete suggestions from multiple target markets (UK, Ireland, Germany, Netherlands, France, Sweden, US, UAE, India and Australia by default) for one or more seeds. Each market uses its own Google country (gl) and country/city modifiers, plus "for <adjective> businesses" variants. Results are classified by intent (commercial, transactional, informational) and marked as Google Suggest vs pattern seeds. These are real query-demand signals, not search volumes — confirm volumes in Search Console / Google Ads.',
      inputSchema: {
        seeds: z.array(z.string().min(1)).min(1).max(8).describe('Seed topics or services, e.g. ["shopify development agency", "web design agency", "ai automation agency"].'),
        countries: z.array(z.string().min(2)).optional().describe('Country codes or names (GB, IE, DE, NL, FR, SE, DK, CH, BE, AT, ES, IT, NO, FI, PL, PT, US, AE, IN). Defaults to the configured target countries.'),
        maxKeywords: z.number().int().min(10).max(300).optional().describe('Maximum number of keywords to return (default 120, max 300).'),
      },
      annotations: TOOL_ANNOTATIONS,
    },
    async (input) =>
      runSafe(input, async (args) => {
        const research = await researchEuropeKeywords({
          seeds: args.seeds,
          countryCodes: args.countries,
          fallbackCountryCodes: config.targetCountries,
          maxKeywords: args.maxKeywords ?? 120,
          timeoutMs: Math.min(config.requestTimeoutMs, 10_000),
          userAgent: config.userAgent,
        });
        const lines: string[] = [];
        const countries = research.countries.map((code) => {
          const country = MARKETS[code];
          return country ? `${country.name} (${code})` : code;
        });
        lines.push('# Keyword ideas by market');
        lines.push('');
        lines.push(`Seeds: ${args.seeds.map((seed) => `"${seed}"`).join(', ')}`);
        lines.push(`Markets: ${countries.join(', ') || 'none'}`);
        if (research.unknownCountries.length) {
          lines.push(`Ignored unknown countries: ${research.unknownCountries.join(', ')}. Supported: ${Object.keys(MARKETS).join(', ')}.`);
        }
        lines.push(
          `**${research.ideas.length} keywords** · intent mix: ${research.byIntent.map((item) => `${item.intent} ${item.count}`).join(', ')} · autocomplete requests failed: ${research.failedRequests}`,
        );
        lines.push('');
        lines.push(
          '> These are live Google autocomplete signals plus structured pattern seeds, localised per country. They show what buyers type — validate search volume and position in Google Search Console / Google Ads before committing.',
        );
        lines.push('');
        lines.push('## Keywords by market');
        lines.push(markdownTable(['Market', 'Keywords'], research.byCountry.map((row) => [`${row.countryName} (${row.country})`, String(row.count)])));
        lines.push('');
        for (const code of research.countries) {
          const country = MARKETS[code];
          const ideas = research.ideas.filter((idea) => idea.country === code);
          if (!ideas.length) continue;
          // Prefer queries that mention this market so each table is genuinely local.
          const localIdeas = ideas.filter((idea) => idea.local);
          const pool = localIdeas.length ? localIdeas : ideas;
          const priority = pool.filter((idea) => idea.intent === 'commercial' || idea.intent === 'transactional');
          const shown = (priority.length ? priority : pool).slice(0, 15);
          lines.push(`### ${country ? country.name : code} (${code}${country ? `, ${country.currency}` : ''})`);
          lines.push(
            markdownTable(
              ['Keyword', 'Intent', 'Source'],
              shown.map((idea) => [idea.keyword, idea.intent, idea.source === 'autocomplete' ? 'Google Suggest' : 'pattern seed']),
            ),
          );
          lines.push('');
        }
        const priority = research.ideas.filter((idea) => idea.intent === 'commercial' || idea.intent === 'transactional');
        lines.push('## Commercial & transactional keywords to prioritise');
        if (priority.length) {
          lines.push(
            markdownTable(
              ['Keyword', 'Market', 'Intent', 'Source'],
              priority.slice(0, 40).map((idea) => [idea.keyword, idea.countryName, idea.intent, idea.source === 'autocomplete' ? 'Google Suggest' : 'pattern seed']),
            ),
          );
        } else {
          lines.push('No commercial/transactional keywords detected in this batch — try service seeds like "shopify agency", "web design services", "hire developers".');
        }
        return lines.join('\n');
      }),
  );

  // 5. Europe-targeted content brief (Groq free tier / Gemini or template)
  server.registerTool(
    'europe_content_brief',
    {
      title: 'Europe content brief (AI-assisted)',
      description:
        `Generates a full content brief for a target market (European countries, US, UAE or India): SEO title, meta description, H1, suggested URL, target keywords, answer-first outline with a quotable answer snippet, FAQs, schema recommendations, real internal links on ${STUDIO.url}, localisation signals and a CTA. Uses a free AI model when configured — Groq first (GROQ_API_KEY, default openai/gpt-oss-120b) or Gemini (GEMINI_API_KEY) — and falls back to a solid template brief automatically when no key is set or the model call fails, saying which was used.`,
      inputSchema: {
        topic: z.string().min(3).describe('Page topic or target query, e.g. "Shopify development agency" or "How much does a Shopify store cost".'),
        country: z.string().optional().describe('Target market code or name (GB, IE, DE, NL, FR, SE, US, AE, IN, DK, CH, ES, IT...). Defaults to GB.'),
        service: z.string().optional().describe('Service line (web, shopify, mobile, agents, marketing, brand). Defaults to the topic.'),
        audience: z.string().optional().describe('Who the page is for, e.g. "DTC founders in London doing £1M–£10M".'),
        angle: z.string().optional().describe('Optional angle or differentiator to weave into the brief.'),
        useAi: z.boolean().optional().describe('Set false to skip the AI model and return the instant template brief. Default true.'),
      },
      annotations: TOOL_ANNOTATIONS,
    },
    async (input) =>
      runSafe(input, async (args) => {
        const country = resolveCountry(args.country ?? 'GB');
        if (!country) {
          throw new Error(`Unknown market "${args.country}". Use one of: ${Object.keys(MARKETS).join(', ')}.`);
        }
        const result = await generateContentBrief(
          {
            topic: args.topic,
            countryCode: country.code,
            service: args.service,
            audience: args.audience,
            angle: args.angle,
            useAi: args.useAi,
          },
          aiProvider ?? undefined,
        );
        const brief = result.brief;
        const generator = result.aiGenerated
          ? `${result.provider === 'groq' ? 'Groq' : 'Gemini'} (${result.model})`
          : 'template fallback';
        const lines: string[] = [];
        lines.push(`# Content brief — ${brief.h1}`);
        lines.push('');
        lines.push(`_Market: ${country.name} (${country.code}, ${country.currency}) · Generated by: ${generator}${result.note ? ` — ${result.note}` : ''}_`);
        lines.push('');
        const titleLen = brief.title.length;
        const metaLen = brief.metaDescription.length;
        lines.push(
          markdownTable(
            ['Field', 'Value'],
            [
              ['SEO title', `${brief.title} (${titleLen} chars${titleLen < 30 || titleLen > 60 ? ' ⚠️ target 30–60' : ''})`],
              ['Meta description', `${brief.metaDescription} (${metaLen} chars${metaLen < 120 || metaLen > 155 ? ' ⚠️ target 120–155' : ''})`],
              ['H1', brief.h1],
              ['Suggested URL', brief.targetUrlSuggestion],
              ['Search intent', brief.searchIntent],
            ],
          ),
        );
        lines.push('');
        if (brief.outline[0]?.answerSnippet) {
          lines.push('## Answer-first opening (quote-ready for AI engines)');
          lines.push(`> ${brief.outline[0].answerSnippet}`);
          lines.push('');
        }
        lines.push(`## Target keywords`);
        lines.push(brief.targetKeywords.map((keyword) => `- ${keyword}`).join('\n'));
        lines.push('');
        lines.push('## Outline');
        for (const section of brief.outline) {
          lines.push(`### ${section.level === 3 ? 'H3' : 'H2'}: ${section.heading}`);
          if (section.answerSnippet && section !== brief.outline[0]) {
            lines.push(`> **Answer snippet:** ${section.answerSnippet}`);
          }
          for (const point of section.talkingPoints) lines.push(`- ${point}`);
          lines.push('');
        }
        lines.push('## FAQs (ready for FAQPage schema)');
        for (const faq of brief.faqs) {
          lines.push(`**Q: ${faq.question}**`);
          lines.push(`A: ${faq.answer}`);
          lines.push('');
        }
        lines.push('## Recommended schema');
        lines.push(brief.schemaTypes.map((type) => `\`${type}\``).join(', '));
        lines.push('');
        lines.push('## Internal links (real pages on the site)');
        lines.push(markdownTable(['Anchor text', 'URL'], brief.internalLinks.map((link) => [link.anchor, link.url])));
        lines.push('');
        lines.push(`## Local signals for ${country.name}`);
        lines.push(brief.localSignals.map((signal) => `- ${signal}`).join('\n'));
        lines.push('');
        lines.push('## Call to action');
        lines.push(brief.cta);
        return lines.join('\n');
      }),
  );

  // 6. JSON-LD generator
  const jsonLdTypes: JsonLdKind[] = ['organization', 'professional-service', 'service', 'faq', 'article', 'breadcrumbs', 'website'];
  server.registerTool(
    'generate_jsonld',
    {
      title: 'Generate JSON-LD structured data',
      description:
        'Builds valid schema.org JSON-LD (ready-to-paste <script type="application/ld+json">) from real FormiqStudio facts: Organization, ProfessionalService, Service, FAQPage, Article, BreadcrumbList or WebSite. areaServed defaults to the configured target markets (SEO_TARGET_COUNTRIES) and all schemas reference the Organization @id for a clean entity graph.',
      inputSchema: {
        type: z.enum(jsonLdTypes as [JsonLdKind, ...JsonLdKind[]]).describe('Schema type to generate.'),
        siteUrl: z.string().optional().describe('Site origin for @id/url values (defaults to the configured site URL).'),
        areaServed: z.array(z.string()).optional().describe('Countries/regions for areaServed (codes or names). Defaults to the configured target markets (SEO_TARGET_COUNTRIES).'),
        serviceName: z.string().optional().describe('Required for type "service".'),
        serviceDescription: z.string().optional().describe('For type "service".'),
        serviceUrl: z.string().optional().describe('For type "service" — the service page URL or path.'),
        faqs: z
          .array(z.object({ question: z.string(), answer: z.string() }))
          .optional()
          .describe('Required for type "faq" — questions and answers that are also visible on the page.'),
        article: z
          .object({
            headline: z.string(),
            description: z.string().optional(),
            url: z.string().optional(),
            datePublished: z.string().optional(),
            dateModified: z.string().optional(),
            authorName: z.string().optional(),
            image: z.string().optional(),
            section: z.string().optional(),
            keywords: z.array(z.string()).optional(),
          })
          .optional()
          .describe('Required for type "article". Dates should be ISO 8601 (YYYY-MM-DD).'),
        breadcrumbs: z
          .array(z.object({ name: z.string(), url: z.string().optional() }))
          .optional()
          .describe('Required for type "breadcrumbs" — ordered from home to current page.'),
      },
      annotations: TOOL_ANNOTATIONS,
    },
    async (input) =>
      runSafe(input, async (args) => {
        const result = generateJsonLd({
          type: args.type,
          siteUrl: args.siteUrl ?? config.siteUrl,
          areaServed: args.areaServed ?? config.targetCountries,
          serviceName: args.serviceName,
          serviceDescription: args.serviceDescription,
          serviceUrl: args.serviceUrl,
          faqs: args.faqs,
          article: args.article,
          breadcrumbs: args.breadcrumbs,
        });
        const lines: string[] = [];
        lines.push(`# JSON-LD — ${result.type}`);
        lines.push('');
        lines.push('Paste this into the page `<head>` (or render it from your Next.js page component):');
        lines.push('');
        lines.push('```html');
        lines.push(result.scriptTags.join('\n\n'));
        lines.push('```');
        lines.push('');
        if (result.notes.length) {
          lines.push('## Notes');
          for (const note of result.notes) lines.push(`- ${note}`);
        }
        lines.push('');
        lines.push('Validate after deploying with Google Rich Results Test and https://validator.schema.org/.');
        return lines.join('\n');
      }),
  );

  // 7. llms.txt drafting
  server.registerTool(
    'draft_llms_txt',
    {
      title: 'Draft llms.txt (Europe-first)',
      description:
        'Crawls the live sitemap, summarises real page titles/descriptions and drafts an /llms.txt file for AI answer engines. Focus "europe" positions FormiqStudio for UK/EU buyers (priority markets, currencies, working hours, Europe-focused pages); focus "global" covers all client regions. Optionally overwrites public/llms.txt in the local repo (refused on Vercel).',
      inputSchema: {
        focus: z.enum(['europe', 'global']).optional().describe('Positioning focus: europe (default) or global.'),
        write: z.boolean().optional().describe('Write the draft to public/llms.txt in the local repo (default false; never writes on Vercel).'),
        maxPages: z.number().int().min(5).max(50).optional().describe('Maximum live pages to summarise (default 24, max 50).'),
      },
      annotations: { ...TOOL_ANNOTATIONS, readOnlyHint: false },
    },
    async (input) =>
      runSafe(input, async (args) => {
        const draft = await buildLlmsTxtDraft({
          siteUrl: config.siteUrl,
          siteName: config.siteName,
          focus: args.focus ?? 'europe',
          maxPages: args.maxPages ?? 24,
          timeoutMs: config.requestTimeoutMs,
          userAgent: config.userAgent,
        });
        const lines: string[] = [];
        lines.push(`# llms.txt draft — ${args.focus === 'global' ? 'global' : 'Europe-first'} positioning`);
        lines.push('');
        lines.push(
          `Source: ${draft.source === 'sitemap' ? `sitemap (${draft.sitemapUrlCount} URLs)` : 'built-in core pages (sitemap unavailable)'} · pages summarised: ${draft.pagesUsed.length} · sections: ${draft.sections.map((entry) => `${entry.section} ${entry.count}`).join(', ') || 'services fallback'}`,
        );
        if (args.write) {
          const writeResult = writeLlmsTxtFile(draft.markdown);
          lines.push(
            writeResult.written
              ? `Written to \`${writeResult.path}\` (${writeResult.bytes} bytes). Review it, then deploy.`
              : `Not written: ${writeResult.reason}`,
          );
        } else {
          lines.push('Draft only — nothing was written. Save the markdown below as `public/llms.txt` (or call again with `write: true` locally).');
        }
        lines.push('');
        lines.push('````markdown');
        lines.push(draft.markdown);
        lines.push('````');
        lines.push('');
        lines.push('## Why this version is better for AI search');
        lines.push('- Opens with a one-paragraph summary that names the studio, services and European markets — the text answer engines quote.');
        lines.push('- Links only real, live pages with their actual titles and descriptions.');
        lines.push('- States market, currency and working-hours context so European buyers (and the models answering them) can judge fit.');
        lines.push('- Ends with direct Q&A that matches how buyers prompt ChatGPT, Perplexity and Gemini.');
        return lines.join('\n');
      }),
  );

  // 8. IndexNow submission
  server.registerTool(
    'indexnow_submit',
    {
      title: 'Submit URLs to IndexNow',
      description:
        'Submits URLs to IndexNow (https://api.indexnow.org/indexnow), the instant indexing protocol shared by Bing, Yandex, Seznam, Naver and other engines. Validates that the URLs belong to the site host and de-duplicates them. Use after deploying new or updated pages. Requires INDEXNOW_KEY plus the key file at /<key>.txt. Use dryRun: true to preview the payload without sending.',
      inputSchema: {
        urls: z.array(z.string().min(1)).min(1).max(10_000).describe('Absolute URLs on the configured site host to submit (max 10,000).'),
        dryRun: z.boolean().optional().describe('Validate and show the payload without sending it.'),
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    },
    async (input) =>
      runSafe(input, async (args) => {
        if (!config.indexNowKey) {
          throw new Error(
            'INDEXNOW_KEY is not configured. Generate a key (8–128 letters, numbers or dashes), add INDEXNOW_KEY to .env / Vercel, and publish public/<key>.txt containing the key.',
          );
        }
        const result = await submitIndexNow({
          urls: args.urls,
          siteUrl: config.siteUrl,
          key: config.indexNowKey,
          dryRun: args.dryRun === true,
          timeoutMs: config.requestTimeoutMs,
          userAgent: config.userAgent,
        });
        const lines: string[] = [];
        lines.push(`# IndexNow submission ${result.ok ? '✅' : '❌'}`);
        lines.push('');
        lines.push(
          markdownTable(
            ['Field', 'Value'],
            [
              ['Endpoint', result.endpoint],
              ['Host', result.payload.host],
              ['Key location', result.payload.keyLocation],
              ['URLs', String(result.submitted)],
              ['Mode', result.dryRun ? 'dry run (nothing sent)' : 'live'],
              ['HTTP status', result.status === null ? '—' : String(result.status)],
              ['Result', result.message],
            ],
          ),
        );
        lines.push('');
        if (result.dryRun) {
          lines.push('## Payload that would be sent');
          lines.push('```json');
          lines.push(JSON.stringify(result.payload, null, 2));
          lines.push('```');
        } else if (result.submitted <= 25) {
          lines.push('## URLs submitted');
          for (const url of result.payload.urlList) lines.push(`- ${url}`);
        }
        if (result.responseBody) {
          lines.push('');
          lines.push(`Response body: \`${truncate(result.responseBody.replace(/\s+/g, ' '), 250)}\``);
        }
        if (!result.ok) {
          lines.push('');
          lines.push('Tip: run `dryRun: true` to check the payload, confirm `INDEXNOW_KEY` and that `' + result.payload.keyLocation + '` returns the key text (HTTP 200).');
        }
        return lines.join('\n');
      }),
  );

  // Prompt: Europe traffic sprint playbook
  server.registerPrompt(
    'europe_traffic_sprint',
    {
      title: 'European traffic sprint (SEO + GEO)',
      description: 'Step-by-step playbook that uses every tool in this server to build a 30-day plan for winning SEO and AI-search traffic from a chosen market (European markets, US, UAE, India or Australia).',
      argsSchema: {
        country: z.string().optional().describe('Market code or name (GB, IE, DE, NL, FR, SE, US, AE, IN...; default GB).'),
        service: z.string().optional().describe('Service or topic to prioritise (default "Shopify development").'),
      },
    },
    async (args) => {
      const country = resolveCountry(args.country ?? 'GB') ?? resolveCountry('GB');
      const countryName = country?.name ?? 'United Kingdom';
      const countryCode = country?.code ?? 'GB';
      const service = (args.service ?? 'Shopify development').trim();
      const text = [
        `Act as FormiqStudio's SEO + GEO strategist. Build a 30-day sprint to win qualified traffic from ${countryName} (${countryCode}) for "${service}".`,
        '',
        'Run the tools in this order and use their real output (do not invent metrics or prices):',
        '1. `geo_audit` — baseline AI-search readiness and Europe gaps.',
        '2. `crawl_site_audit` with maxPages 15 — on-page issues across the site.',
        `3. \`europe_keyword_ideas\` with seeds ["${service}", "${service} pricing", "hire ${service}"] and countries ["${countryCode}", "GB", "DE"] — demand signals.`,
        `4. Pick the two strongest commercial opportunities and run \`europe_content_brief\` for each with country "${countryCode}".`,
        '5. Run `generate_jsonld` for a Service schema (and FAQPage with the brief FAQs) for the priority page.',
        '6. Run `draft_llms_txt` with focus "europe" (write false) and note exactly which sections need updating.',
        '7. Finish with a 30-day plan in markdown:',
        '   - Pages to create/rewrite (URL, title, target keyword, intent)',
        '   - Technical/on-page fixes ordered by impact',
        '   - Structured data to add',
        '   - llms.txt and robots.txt changes',
        '   - Internal links to add',
        '   - URLs to submit with `indexnow_submit` after deployment',
        '   - KPIs to track in Google Search Console (impressions/clicks in ${countryCode}, queries, indexed pages) — the Search Console MCP server can pull these once authenticated.',
      ].join('\n');
      return {
        messages: [
          {
            role: 'user',
            content: { type: 'text', text },
          },
        ],
      };
    },
  );

  return { server, config };
}
