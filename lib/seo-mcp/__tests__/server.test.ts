import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_TARGET_COUNTRIES, type SeoMcpConfig } from '../config';
import { buildSeoMcpServer } from '../server';
import { LLMS_GOOD, ROBOTS_ALLOW_ALL, GOOD_URL, goodPageHtml } from './fixtures';

afterEach(() => {
  vi.unstubAllGlobals();
});

const EXPECTED_TOOLS = [
  'seo_audit_page',
  'crawl_site_audit',
  'geo_audit',
  'europe_keyword_ideas',
  'europe_content_brief',
  'generate_jsonld',
  'draft_llms_txt',
  'indexnow_submit',
];

async function connect(overrides: Partial<SeoMcpConfig> = {}): Promise<{ client: Client; close: () => Promise<void> }> {
  const { server } = buildSeoMcpServer({
    siteUrl: 'https://example.com',
    targetCountries: DEFAULT_TARGET_COUNTRIES.split(','),
    aiProvider: 'auto',
    groqApiKey: '',
    geminiApiKey: '',
    indexNowKey: '',
    requestTimeoutMs: 5000,
    ...overrides,
  });
  const client = new Client({ name: 'vitest-client', version: '1.0.0' });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
  return {
    client,
    close: async () => {
      await client.close();
      await server.close();
    },
  };
}

async function callText(client: Client, name: string, args: Record<string, unknown> = {}): Promise<{ text: string; isError: boolean }> {
  const result = await client.callTool({ name, arguments: args });
  const content = Array.isArray(result.content) ? result.content : [];
  const text = content.map((item) => (item.type === 'text' ? item.text : '')).join('\n');
  return { text, isError: result.isError === true };
}

const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://example.com/</loc><lastmod>2026-01-15</lastmod></url>
  <url><loc>https://example.com/shopify</loc><lastmod>2026-01-15</lastmod></url>
  <url><loc>https://example.com/europe</loc><lastmod>2026-01-15</lastmod></url>
  <url><loc>https://example.com/web-design-uk</loc><lastmod>2026-01-15</lastmod></url>
  <url><loc>https://example.com/blog/selling-in-germany</loc><lastmod>2026-01-15</lastmod></url>
</urlset>`;

function stubSiteFetch(): ReturnType<typeof vi.fn> {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith('/robots.txt')) return new Response(ROBOTS_ALLOW_ALL, { status: 200, headers: { 'content-type': 'text/plain' } });
    if (url.endsWith('/llms.txt')) return new Response(LLMS_GOOD, { status: 200, headers: { 'content-type': 'text/plain' } });
    if (url.endsWith('/sitemap.xml')) return new Response(SITEMAP_XML, { status: 200, headers: { 'content-type': 'application/xml' } });
    if (url.includes('suggestqueries.google.com')) {
      const q = new URL(url).searchParams.get('q') ?? '';
      return new Response(JSON.stringify([q, [`${q} london`, `best ${q}`], {}]), { status: 200 });
    }
    return new Response(goodPageHtml().replace(GOOD_URL, url), { status: 200, headers: { 'content-type': 'text/html' } });
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('SEO MCP server registration', () => {
  it('exposes the expected tools and prompt', async () => {
    const { client, close } = await connect();
    try {
      const tools = await client.listTools();
      expect(tools.tools.map((tool) => tool.name).sort()).toEqual(EXPECTED_TOOLS.slice().sort());
      for (const tool of tools.tools) {
        expect(tool.description && tool.description.length).toBeGreaterThan(30);
        expect(tool.inputSchema.type).toBe('object');
      }
      const prompts = await client.listPrompts();
      expect(prompts.prompts.map((prompt) => prompt.name)).toEqual(['europe_traffic_sprint']);
    } finally {
      await close();
    }
  });

  it('renders the Europe traffic sprint prompt with the chosen market', async () => {
    const { client, close } = await connect();
    try {
      const prompt = await client.getPrompt({ name: 'europe_traffic_sprint', arguments: { country: 'DE', service: 'Shopify development' } });
      expect(prompt.messages).toHaveLength(1);
      const content = prompt.messages[0].content;
      expect(content.type).toBe('text');
      const text = content.type === 'text' ? content.text : '';
      expect(text).toContain('Germany (DE)');
      expect(text).toContain('Shopify development');
      expect(text).toContain('geo_audit');
      expect(text).toContain('draft_llms_txt');
      expect(text).toContain('indexnow_submit');
    } finally {
      await close();
    }
  });
});

describe('SEO MCP tools (in-memory)', () => {
  it('generate_jsonld returns valid script tags and reports validation errors', async () => {
    const { client, close } = await connect();
    try {
      const service = await callText(client, 'generate_jsonld', {
        type: 'service',
        serviceName: 'Shopify Development',
        serviceUrl: '/shopify',
        areaServed: ['GB', 'DE'],
      });
      expect(service.isError).toBe(false);
      expect(service.text).toContain('<script type="application/ld+json">');
      expect(service.text).toContain('"@type": "Service"');
      expect(service.text).toContain('"name": "United Kingdom"');

      const invalid = await callText(client, 'generate_jsonld', { type: 'faq' });
      expect(invalid.isError).toBe(true);
      expect(invalid.text).toContain('At least one FAQ');
    } finally {
      await close();
    }
  });

  it('europe_content_brief works without an AI provider and validates the country', async () => {
    const { client, close } = await connect();
    try {
      const brief = await callText(client, 'europe_content_brief', { topic: 'Shopify development agency', country: 'GB', useAi: false });
      expect(brief.isError).toBe(false);
      expect(brief.text).toContain('# Content brief');
      expect(brief.text).toContain('United Kingdom (GB, GBP)');
      expect(brief.text).toContain('template fallback');
      expect(brief.text).toContain('## Outline');
      expect(brief.text).toContain('FAQPage');
      expect(brief.text).toContain('https://www.formiqstudio.in/shopify');

      const noKey = await callText(client, 'europe_content_brief', { topic: 'Shopify development agency', country: 'GB' });
      expect(noKey.isError).toBe(false);
      expect(noKey.text).toContain('template fallback');
      expect(noKey.text).toContain('GROQ_API_KEY');

      const bad = await callText(client, 'europe_content_brief', { topic: 'Shopify', country: 'BR' });
      expect(bad.isError).toBe(true);
      expect(bad.text).toContain('Unknown market');
    } finally {
      await close();
    }
  });

  it('europe_content_brief uses Groq when configured and reports the generator', async () => {
    const { client, close } = await connect({ groqApiKey: 'gsk_test_key', groqModel: 'openai/gpt-oss-120b' });
    try {
      const fetchSpy = vi.fn(
        async () =>
          new Response(
            JSON.stringify({
              choices: [
                {
                  message: {
                    content: JSON.stringify({
                      title: 'Shopify development agency UK | FormiqStudio',
                      metaDescription: 'Shopify builds for UK brands.',
                      h1: 'Shopify development agency for UK brands',
                      targetUrlSuggestion: '/shopify-development-uk',
                      targetKeywords: ['shopify development agency uk'],
                      outline: [
                        {
                          level: 2,
                          heading: 'The short answer',
                          talkingPoints: ['Fixed quotes'],
                          answerSnippet: 'FormiqStudio builds Shopify stores for UK brands.',
                        },
                      ],
                      faqs: [{ question: 'How much does it cost?', answer: 'Fixed quote after a free call.' }],
                    }),
                  },
                },
              ],
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
      );
      vi.stubGlobal('fetch', fetchSpy);
      const brief = await callText(client, 'europe_content_brief', { topic: 'Shopify development agency', country: 'GB' });
      expect(brief.isError).toBe(false);
      expect(brief.text).toContain('Generated by: Groq (openai/gpt-oss-120b)');
      expect(brief.text).toContain('# Content brief — Shopify development agency for UK brands');
      expect(fetchSpy).toHaveBeenCalledTimes(1);
    } finally {
      await close();
    }
  });

  it('indexnow_submit validates configuration and supports dry runs', async () => {
    const missing = await connect();
    try {
      const result = await callText(missing.client, 'indexnow_submit', { urls: ['https://example.com/shopify'] });
      expect(result.isError).toBe(true);
      expect(result.text).toContain('INDEXNOW_KEY is not configured');
    } finally {
      await missing.close();
    }

    const configured = await connect({ indexNowKey: 'formiq-indexnow-key-2026' });
    try {
      const fetchSpy = vi.fn();
      vi.stubGlobal('fetch', fetchSpy);
      const dry = await callText(configured.client, 'indexnow_submit', {
        urls: ['https://example.com/shopify', 'https://example.com/blog'],
        dryRun: true,
      });
      expect(dry.isError).toBe(false);
      expect(dry.text).toContain('dry run (nothing sent)');
      expect(dry.text).toContain('https://example.com/formiq-indexnow-key-2026.txt');
      expect(dry.text).toContain('"urlList"');
      expect(fetchSpy).not.toHaveBeenCalled();

      const wrongHost = await callText(configured.client, 'indexnow_submit', { urls: ['https://other.example/x'], dryRun: true });
      expect(wrongHost.isError).toBe(true);
      expect(wrongHost.text).toContain('does not belong to host');
    } finally {
      await configured.close();
    }
  });

  it('seo_audit_page audits a live page', async () => {
    stubSiteFetch();
    const { client, close } = await connect();
    try {
      const result = await callText(client, 'seo_audit_page', { url: '/shopify' });
      expect(result.isError).toBe(false);
      expect(result.text).toContain('# On-page SEO audit — https://example.com/shopify');
      expect(result.text).toContain('100/100 · Grade A');
      expect(result.text).toContain('## Checks');
      expect(result.text).toContain('Structured data (JSON-LD)');
    } finally {
      await close();
    }
  });

  it('crawl_site_audit aggregates page scores and common issues', async () => {
    stubSiteFetch();
    const { client, close } = await connect();
    try {
      const result = await callText(client, 'crawl_site_audit', { maxPages: 4 });
      expect(result.isError).toBe(false);
      expect(result.text).toContain('# Site-wide SEO audit — https://example.com');
      expect(result.text).toContain('Pages audited: 4');
      expect(result.text).toContain('Average score: 100/100 (Grade A)');
      expect(result.text).toContain('## Page scores');
      expect(result.text).toContain('## Issues by page');
    } finally {
      await close();
    }
  });

  it('geo_audit reports sections, AI bots and fixes', async () => {
    stubSiteFetch();
    const { client, close } = await connect();
    try {
      const result = await callText(client, 'geo_audit', { samplePages: 3 });
      expect(result.isError).toBe(false);
      expect(result.text).toContain('# GEO / AI-search readiness audit — https://example.com');
      expect(result.text).toContain('## AI crawler access (robots.txt)');
      expect(result.text).toContain('OAI-SearchBot');
      expect(result.text).toContain('## Europe market readiness');
      expect(result.text).toContain('## Priority fixes');
    } finally {
      await close();
    }
  });

  it('europe_keyword_ideas returns per-market tables', async () => {
    stubSiteFetch();
    const { client, close } = await connect();
    try {
      const result = await callText(client, 'europe_keyword_ideas', { seeds: ['shopify agency'], countries: ['GB'], maxKeywords: 30 });
      expect(result.isError).toBe(false);
      expect(result.text).toContain('# Keyword ideas by market');
      expect(result.text).toContain('United Kingdom (GB)');
      expect(result.text).toContain('Google Suggest');
      expect(result.text).toContain('## Commercial & transactional keywords to prioritise');
    } finally {
      await close();
    }
  });

  it('europe_keyword_ideas supports US, UAE, India and Australia markets', async () => {
    stubSiteFetch();
    const { client, close } = await connect();
    try {
      const result = await callText(client, 'europe_keyword_ideas', {
        seeds: ['shopify agency'],
        countries: ['US', 'AE', 'IN', 'AU'],
        maxKeywords: 80,
      });
      expect(result.isError).toBe(false);
      expect(result.text).toContain('United States (US, USD)');
      expect(result.text).toContain('United Arab Emirates (AE, AED)');
      expect(result.text).toContain('India (IN, INR)');
      expect(result.text).toContain('Australia (AU, AUD)');
      expect(result.text).toContain('shopify agency usa');
      expect(result.text).toContain('shopify agency dubai');
      expect(result.text).toContain('shopify agency mumbai');
      expect(result.text).toContain('shopify agency sydney');
      expect(result.text).not.toContain('Ignored unknown countries');
    } finally {
      await close();
    }
  });

  it('generate_jsonld areaServed defaults to the configured target markets', async () => {
    const { client, close } = await connect();
    try {
      const result = await callText(client, 'generate_jsonld', { type: 'organization' });
      expect(result.isError).toBe(false);
      for (const name of ['United States', 'United Arab Emirates', 'India', 'Australia', 'United Kingdom']) {
        expect(result.text).toContain(`"name": "${name}"`);
      }
    } finally {
      await close();
    }
  });

  it('draft_llms_txt crawls the sitemap and returns a Europe-first draft', async () => {
    stubSiteFetch();
    const { client, close } = await connect();
    try {
      const result = await callText(client, 'draft_llms_txt', { focus: 'europe' });
      expect(result.isError).toBe(false);
      expect(result.text).toContain('# llms.txt draft — Europe-first positioning');
      expect(result.text).toContain('Source: sitemap (5 URLs)');
      expect(result.text).toContain('# FormiqStudio — llms.txt');
      expect(result.text).toContain('## Europe-focused pages');
      expect(result.text).toContain('https://example.com/web-design-uk');
      expect(result.text).toContain('## Why this version is better for AI search');
      expect(result.text).toContain('Draft only');
    } finally {
      await close();
    }
  });
});
