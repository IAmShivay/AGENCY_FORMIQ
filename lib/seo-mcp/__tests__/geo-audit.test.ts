import { describe, expect, it } from 'vitest';
import { auditGeo, isBotAllowed, isEuropeContentPath, isEuropeLandingPath, parseRobotsGroups } from '../geo-audit';
import { parsePage } from '../html';
import { GOOD_URL, LLMS_GOOD, ROBOTS_ALLOW_ALL, ROBOTS_BLOCK_AI, goodPageHtml, thinPageHtml } from './fixtures';

describe('robots.txt parsing', () => {
  it('groups user-agents with their rules', () => {
    const groups = parseRobotsGroups(ROBOTS_BLOCK_AI);
    expect(groups).toHaveLength(3);
    expect(groups[1].agents).toEqual(['gptbot']);
    expect(groups[1].rules).toEqual([{ allow: false, path: '/' }]);
  });

  it('allows bots sharing a group with Allow: /', () => {
    expect(isBotAllowed(ROBOTS_ALLOW_ALL, 'GPTBot', '/')).toBe(true);
    expect(isBotAllowed(ROBOTS_ALLOW_ALL, 'ClaudeBot', '/blog/post')).toBe(true);
    expect(isBotAllowed(ROBOTS_ALLOW_ALL, 'GPTBot', '/api/leads')).toBe(false);
  });

  it('lets a specific bot group override the wildcard group', () => {
    expect(isBotAllowed(ROBOTS_ALLOW_ALL, 'Googlebot', '/')).toBe(true);
    expect(isBotAllowed(ROBOTS_BLOCK_AI, 'GPTBot', '/')).toBe(false);
    expect(isBotAllowed(ROBOTS_BLOCK_AI, 'ClaudeBot', '/shopify')).toBe(false);
    expect(isBotAllowed(ROBOTS_BLOCK_AI, 'PerplexityBot', '/')).toBe(true);
  });

  it('uses longest-match with Allow winning ties', () => {
    const robots = 'User-agent: *\nDisallow: /shop\nAllow: /shop\nDisallow: /private\nAllow: /private/public\n';
    expect(isBotAllowed(robots, 'GPTBot', '/shop')).toBe(true);
    expect(isBotAllowed(robots, 'GPTBot', '/shop/cart')).toBe(true);
    expect(isBotAllowed(robots, 'GPTBot', '/private/data')).toBe(false);
    expect(isBotAllowed(robots, 'GPTBot', '/private/public/page')).toBe(true);
  });

  it('allows everything when robots.txt is missing or empty', () => {
    expect(isBotAllowed(null, 'GPTBot', '/')).toBe(true);
    expect(isBotAllowed('', 'GPTBot', '/')).toBe(true);
  });
});

describe('Europe path helpers', () => {
  it('separates European landing pages from European content', () => {
    expect(isEuropeLandingPath('/europe')).toBe(true);
    expect(isEuropeLandingPath('/web-design-uk')).toBe(true);
    expect(isEuropeLandingPath('/shopify-agency-germany')).toBe(true);
    expect(isEuropeLandingPath('/webdesign-agentur-berlin')).toBe(true);
    expect(isEuropeLandingPath('/webdesign-agentur-muenchen')).toBe(true);
    expect(isEuropeLandingPath('/website-laten-maken')).toBe(true);
    expect(isEuropeLandingPath('/agence-web-france')).toBe(true);
    expect(isEuropeLandingPath('/shopify')).toBe(false);
    expect(isEuropeLandingPath('/')).toBe(false);
    expect(isEuropeLandingPath('/blog/selling-in-germany')).toBe(false);
    expect(isEuropeContentPath('/blog/selling-in-germany')).toBe(true);
    expect(isEuropeContentPath('/work/uk-skincare-launch')).toBe(true);
    expect(isEuropeContentPath('/work/clearcrm')).toBe(false);
  });
});

describe('auditGeo', () => {
  it('scores 100 when every GEO and Europe signal is present', () => {
    const html = goodPageHtml();
    const homepage = parsePage(html, GOOD_URL);
    const result = auditGeo({
      siteUrl: 'https://www.formiqstudio.in',
      homepage,
      sampledPages: [parsePage(goodPageHtml(), 'https://www.formiqstudio.in/web-design-uk')],
      robotsTxt: ROBOTS_ALLOW_ALL,
      llmsTxt: LLMS_GOOD,
      sitemapUrls: [
        'https://www.formiqstudio.in/',
        'https://www.formiqstudio.in/europe',
        'https://www.formiqstudio.in/web-design-uk',
        'https://www.formiqstudio.in/blog/how-to-sell-in-germany',
      ],
      sitemapHasLastmod: true,
    });
    expect(result.score).toBe(100);
    expect(result.grade).toBe('A');
    expect(result.issues).toHaveLength(0);
    expect(result.sections.map((section) => section.max)).toEqual([20, 15, 15, 20, 10, 15, 5]);
    expect(result.aiBots.every((bot) => bot.allowed)).toBe(true);
    expect(result.stats.sitemapUrls).toBe(4);
    expect(result.stats.pagesAnalyzed).toBe(2);
  });

  it('penalises blocked AI crawlers, missing llms.txt, no schema and no Europe signals', () => {
    const homepage = parsePage(thinPageHtml(), 'http://www.formiqstudio.in/');
    const result = auditGeo({
      siteUrl: 'http://www.formiqstudio.in',
      homepage,
      sampledPages: [],
      robotsTxt: ROBOTS_BLOCK_AI,
      llmsTxt: null,
      sitemapUrls: ['http://www.formiqstudio.in/', 'http://www.formiqstudio.in/about'],
      sitemapHasLastmod: false,
    });
    expect(result.score).toBeLessThan(25);
    expect(result.grade).toBe('F');
    const issueIds = result.issues.map((issue) => issue.id);
    expect(issueIds).toEqual(
      expect.arrayContaining([
        'ai-crawler-access',
        'llms-txt-exists',
        'homepage-jsonld',
        'faq-schema',
        'content-dates',
        'author-signals',
        'europe-pages',
        'hreflang',
        'homepage-market',
        'europe-commercial-signals',
        'europe-content',
      ]),
    );
    const blocked = result.aiBots.filter((bot) => !bot.allowed).map((bot) => bot.bot);
    expect(blocked).toEqual(['GPTBot', 'ClaudeBot']);
  });

  it('gives partial credit for a weak llms.txt and one Europe page', () => {
    const homepage = parsePage(goodPageHtml(), GOOD_URL);
    const result = auditGeo({
      siteUrl: 'https://www.formiqstudio.in',
      homepage,
      sampledPages: [],
      robotsTxt: ROBOTS_ALLOW_ALL,
      llmsTxt: '# FormiqStudio\n\nNo summary block, no links.',
      sitemapUrls: ['https://www.formiqstudio.in/', 'https://www.formiqstudio.in/europe'],
      sitemapHasLastmod: false,
    });
    const llmsSection = result.sections.filter((section) => section.id === 'llms-txt')[0];
    expect(llmsSection.score).toBe(7); // 5 exists + 2 title only + 0 structure + 0 market
    const europe = result.sections.filter((section) => section.id === 'europe-market-readiness')[0];
    const europePages = europe.checks.filter((check) => check.id === 'europe-pages')[0];
    expect(europePages.points).toBe(3);
  });

  it('gives partial credit for llms.txt with bare URLs but no markdown links', () => {
    const homepage = parsePage(goodPageHtml(), GOOD_URL);
    const bareLlms = `# FormiqStudio — llms.txt

> FormiqStudio builds websites for UK and European brands.

## Services
- Web: https://www.formiqstudio.in/web
- Shopify: https://www.formiqstudio.in/shopify
- Mobile: https://www.formiqstudio.in/mobile

## Company
- About: https://www.formiqstudio.in/about
`;
    const result = auditGeo({
      siteUrl: 'https://www.formiqstudio.in',
      homepage,
      sampledPages: [],
      robotsTxt: ROBOTS_ALLOW_ALL,
      llmsTxt: bareLlms,
      sitemapUrls: ['https://www.formiqstudio.in/'],
      sitemapHasLastmod: false,
    });
    const structure = result.sections
      .filter((section) => section.id === 'llms-txt')[0]
      .checks.filter((check) => check.id === 'llms-txt-structure')[0];
    expect(structure.points).toBe(2);
    expect(structure.detail).toContain('0 markdown links');
    expect(structure.detail).toContain('4 bare URLs');
    expect(structure.fix).toContain('Convert the bare URLs');
    expect(structure.status).toBe('partial');
  });
});
