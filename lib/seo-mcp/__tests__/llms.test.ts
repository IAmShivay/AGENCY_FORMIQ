import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  buildLlmsTxtDraft,
  classifyLlmsPath,
  cleanPageTitle,
  composeLlmsTxt,
  selectLlmsCandidates,
  titleFromPath,
  writeLlmsTxtFile,
  type LlmsPage,
} from '../llms';

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.VERCEL;
  delete process.env.VERCEL_ENV;
});

describe('classifyLlmsPath', () => {
  it('maps live routes to llms.txt sections', () => {
    expect(classifyLlmsPath('/about')).toBe('company');
    expect(classifyLlmsPath('/contact/')).toBe('company');
    expect(classifyLlmsPath('/web')).toBe('services');
    expect(classifyLlmsPath('/shopify')).toBe('services');
    expect(classifyLlmsPath('/services')).toBe('services');
    expect(classifyLlmsPath('/work/clearcrm')).toBe('work');
    expect(classifyLlmsPath('/portfolio/websites')).toBe('portfolio');
    expect(classifyLlmsPath('/blog/best-shopify-agencies')).toBe('insights');
    expect(classifyLlmsPath('/europe')).toBe('europe');
    expect(classifyLlmsPath('/shopify-agency-germany')).toBe('europe');
    expect(classifyLlmsPath('/webdesign-agentur-berlin')).toBe('europe');
    expect(classifyLlmsPath('/webdesign-agentur-muenchen')).toBe('europe');
    expect(classifyLlmsPath('/website-laten-maken')).toBe('europe');
    expect(classifyLlmsPath('/agence-web-france')).toBe('europe');
    expect(classifyLlmsPath('/blog/best-shopify-agencies-uk')).toBe('europe');
  });

  it('excludes home, legal, taxonomy and dead routes', () => {
    expect(classifyLlmsPath('/')).toBeNull();
    expect(classifyLlmsPath('/privacy')).toBeNull();
    expect(classifyLlmsPath('/terms')).toBeNull();
    expect(classifyLlmsPath('/blog/tag/shopify')).toBeNull();
    expect(classifyLlmsPath('/blog/category/seo')).toBeNull();
    expect(classifyLlmsPath('/services/hosting')).toBeNull();
    expect(classifyLlmsPath('/landing/foo')).toBeNull();
    expect(classifyLlmsPath('/login')).toBeNull();
  });
});

describe('title helpers', () => {
  it('strips the brand suffix from page titles', () => {
    expect(cleanPageTitle('Shopify Development in the UK | FormiqStudio')).toBe('Shopify Development in the UK');
    expect(cleanPageTitle('FormiqStudio — Web Design')).toBe('Web Design');
    expect(cleanPageTitle('ClearCRM: One CRM for small teams | Formiq')).toBe('ClearCRM: One CRM for small teams');
    expect(cleanPageTitle('NULLFORGE: Desk gear | Formiq | FormiqStudio')).toBe('NULLFORGE: Desk gear');
    expect(cleanPageTitle('Just a title')).toBe('Just a title');
    expect(cleanPageTitle('FormiqStudio')).toBe('FormiqStudio');
  });

  it('derives a readable title from a path', () => {
    expect(titleFromPath('/work/clearcrm')).toBe('Clearcrm');
    expect(titleFromPath('/web-design-uk/')).toBe('Web Design Uk');
  });
});

describe('selectLlmsCandidates', () => {
  it('round-robins across sections and de-duplicates', () => {
    const entries: Array<{ url: string; section: LlmsPage['section'] }> = [
      { url: 'https://x.test/services', section: 'services' },
      { url: 'https://x.test/web', section: 'services' },
      { url: 'https://x.test/shopify', section: 'services' },
      { url: 'https://x.test/work/a', section: 'work' },
      { url: 'https://x.test/europe', section: 'europe' },
      { url: 'https://x.test/europe', section: 'europe' },
      { url: 'https://x.test/blog/1', section: 'insights' },
    ];
    const picked = selectLlmsCandidates(entries, 4);
    expect(picked.map((item) => item.url)).toEqual([
      'https://x.test/europe',
      'https://x.test/services',
      'https://x.test/work/a',
      'https://x.test/blog/1',
    ]);
    expect(selectLlmsCandidates(entries, 10)).toHaveLength(6);
  });
});

describe('composeLlmsTxt', () => {
  const pages: LlmsPage[] = [
    { url: 'https://www.formiqstudio.in/europe', path: '/europe', section: 'europe', title: 'Europe', description: 'Web design and Shopify for European brands.' },
    { url: 'https://www.formiqstudio.in/shopify', path: '/shopify', section: 'services', title: 'Shopify Development', description: 'Shopify stores built to sell.' },
    { url: 'https://www.formiqstudio.in/work/clearcrm', path: '/work/clearcrm', section: 'work', title: 'ClearCRM case study', description: 'CRM platform build.' },
  ];

  it('writes a Europe-first llms.txt', () => {
    const md = composeLlmsTxt({ pages, focus: 'europe' });
    expect(md.startsWith('# FormiqStudio — llms.txt')).toBe(true);
    expect(md).toMatch(/^> .*UK, Ireland, Germany/m);
    expect(md).toContain('## European markets we serve');
    expect(md).toContain('Priority European markets: United Kingdom (GBP), Ireland (EUR), Germany (EUR), Netherlands (EUR), France (EUR), Sweden (SEK).');
    expect(md).toContain('## Europe-focused pages');
    expect(md).toContain('- [Europe](https://www.formiqstudio.in/europe): Web design and Shopify for European brands.');
    expect(md).toContain('## Services');
    expect(md).toContain('[Shopify Development](https://www.formiqstudio.in/shopify): Shopify stores built to sell.');
    expect(md).toContain('## Case studies & selected work');
    expect(md).toContain('## Contact');
    expect(md).toContain('hello@formiqstudio.in');
    expect(md).toContain('https://www.linkedin.com/company/formiqstudio');
    expect(md).toContain('## Common questions');
    expect(md).not.toContain('## Insights & guides');
    expect(md).not.toContain('## Portfolio');
  });

  it('falls back to built-in services when no service pages were found', () => {
    const md = composeLlmsTxt({ pages: [], focus: 'europe' });
    expect(md).toContain('## Services');
    expect(md).toContain('https://www.formiqstudio.in/shopify');
    expect(md).toContain('https://www.formiqstudio.in/agents');
    expect(md).not.toContain('## Europe-focused pages');
  });

  it('switches positioning for the global focus', () => {
    const md = composeLlmsTxt({ pages, focus: 'global' });
    expect(md).toContain('the US, the UAE and India');
    expect(md).toContain('## Markets we serve');
    expect(md).toContain('Global client regions: United Kingdom, Europe, United States, United Arab Emirates, India.');
  });

  it('uses a custom site URL and appends a generated comment', () => {
    const md = composeLlmsTxt({ pages, siteUrl: 'https://example.com/', generatedAt: '2026-12-26' });
    expect(md).toContain('<!-- Drafted with FormiqStudio SEO MCP (draft_llms_txt) on 2026-12-26 -->');
    expect(md).not.toContain('https://www.formiqstudio.in#pricing');
  });
});

describe('buildLlmsTxtDraft', () => {
  it('crawls the sitemap and summarises live pages', async () => {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        <url><loc>https://example.com/</loc></url>
        <url><loc>https://example.com/shopify</loc></url>
        <url><loc>https://example.com/web-design-uk</loc></url>
        <url><loc>https://example.com/blog/shopify-cost</loc></url>
        <url><loc>https://example.com/privacy</loc></url>
      </urlset>`;
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith('/sitemap.xml')) {
        return new Response(sitemap, { status: 200, headers: { 'content-type': 'application/xml' } });
      }
      const pathname = new URL(url).pathname;
      const titles: Record<string, string> = {
        '/shopify': 'Shopify Development Services | FormiqStudio',
        '/web-design-uk': 'Web Design for UK Brands | FormiqStudio',
        '/blog/shopify-cost': 'How Much Does a Shopify Store Cost? | FormiqStudio',
      };
      return new Response(
        `<html><head><title>${titles[pathname] ?? 'Page'}</title><meta name="description" content="Description for ${pathname}"></head><body><h1>Hi</h1></body></html>`,
        { status: 200, headers: { 'content-type': 'text/html' } },
      );
    });
    vi.stubGlobal('fetch', fetchMock);

    const draft = await buildLlmsTxtDraft({ siteUrl: 'https://example.com', focus: 'europe' });
    expect(draft.source).toBe('sitemap');
    expect(draft.sitemapUrlCount).toBe(5);
    expect(draft.pagesUsed.map((page) => page.section)).toEqual(['europe', 'services', 'insights']);
    const shopifyPage = draft.pagesUsed.filter((page) => page.path === '/shopify')[0];
    expect(shopifyPage.title).toBe('Shopify Development Services');
    expect(shopifyPage.description).toBe('Description for /shopify');
    expect(draft.markdown).toContain('[Web Design for UK Brands](https://example.com/web-design-uk): Description for /web-design-uk');
    expect(draft.markdown).toContain('## Insights & guides');
    expect(draft.markdown).not.toContain('/privacy');
    expect(fetchMock.mock.calls.length).toBe(4); // sitemap + 3 pages
  });

  it('falls back to core pages when the sitemap is unavailable', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('not found', { status: 404 })));
    const draft = await buildLlmsTxtDraft({ siteUrl: 'https://example.com', maxPages: 8 });
    expect(draft.source).toBe('core');
    expect(draft.pagesUsed.length).toBe(8);
    expect(draft.pagesUsed.map((page) => page.url)).toContain('https://example.com/shopify');
    expect(draft.markdown).toContain('## Services');
    expect(draft.markdown).toContain('## Common questions');
  });

  it('replaces duplicated boilerplate titles/descriptions with page-specific ones', async () => {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        <url><loc>https://example.com/web</loc></url>
        <url><loc>https://example.com/shopify</loc></url>
        <url><loc>https://example.com/about</loc></url>
        <url><loc>https://example.com/blog/unique-guide</loc></url>
      </urlset>`;
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith('/sitemap.xml')) {
        return new Response(sitemap, { status: 200, headers: { 'content-type': 'application/xml' } });
      }
      const pathname = new URL(url).pathname;
      if (pathname === '/blog/unique-guide') {
        return new Response(
          '<html><head><title>Unique Guide | FormiqStudio</title><meta name="description" content="Its own description."></head><body><h1>Guide</h1></body></html>',
          { status: 200, headers: { 'content-type': 'text/html' } },
        );
      }
      // Service and company pages share the same boilerplate metadata.
      return new Response(
        '<html><head><title>Brand, website &amp; Shopify studio | FormiqStudio</title><meta name="description" content="Independent design and development studio."></head><body><h1>Hi</h1></body></html>',
        { status: 200, headers: { 'content-type': 'text/html' } },
      );
    });
    vi.stubGlobal('fetch', fetchMock);

    const draft = await buildLlmsTxtDraft({ siteUrl: 'https://example.com', maxPages: 8 });
    const web = draft.pagesUsed.filter((page) => page.path === '/web')[0];
    const shopify = draft.pagesUsed.filter((page) => page.path === '/shopify')[0];
    const about = draft.pagesUsed.filter((page) => page.path === '/about')[0];
    const unique = draft.pagesUsed.filter((page) => page.path === '/blog/unique-guide')[0];
    expect(web.title).toBe('Web development');
    expect(web.description).toContain('Next.js, React and TypeScript');
    expect(shopify.title).toBe('Shopify development');
    expect(shopify.description).toContain('Shopify storefronts');
    expect(about.title).toBe('About');
    expect(about.description).toContain('Shivay Sharma');
    expect(unique.title).toBe('Unique Guide');
    expect(unique.description).toBe('Its own description.');
    expect(draft.markdown).toContain('[Web development](https://example.com/web): Fast, conversion-focused');
    expect(draft.markdown).not.toContain('Brand, website & Shopify studio');
    expect(draft.markdown).not.toContain('Independent design and development studio.');
  });
});

describe('writeLlmsTxtFile', () => {
  it('refuses to write on Vercel', () => {
    process.env.VERCEL = '1';
    const result = writeLlmsTxtFile('# Test');
    expect(result.written).toBe(false);
    expect(result.reason).toContain('Vercel');
  });

  it('writes public/llms.txt locally', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'seo-mcp-llms-'));
    const result = writeLlmsTxtFile('# FormiqStudio — llms.txt\n\n> Summary', root);
    expect(result.written).toBe(true);
    expect(result.path).toBe(path.join(root, 'public', 'llms.txt'));
    const content = fs.readFileSync(path.join(root, 'public', 'llms.txt'), 'utf8');
    expect(content.endsWith('\n')).toBe(true);
    expect(content).toContain('# FormiqStudio — llms.txt');
    fs.rmSync(root, { recursive: true, force: true });
  });
});
