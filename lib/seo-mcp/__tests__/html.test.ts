import { describe, expect, it } from 'vitest';
import { findInJsonLd, isQuestionHeading, parsePage, sameAsUrls } from '../html';
import { GOOD_DESCRIPTION, GOOD_TITLE, GOOD_URL, goodPageHtml } from './fixtures';

describe('parsePage', () => {
  it('extracts on-page signals from a rich page', () => {
    const page = parsePage(goodPageHtml(), GOOD_URL);
    expect(page.title).toBe(GOOD_TITLE);
    expect(page.metaDescription).toBe(GOOD_DESCRIPTION);
    expect(page.canonical).toBe(GOOD_URL);
    expect(page.lang).toBe('en-GB');
    expect(page.viewport).toContain('width=device-width');
    expect(page.h1).toEqual(['Shopify Development Agency for UK Brands']);
    expect(page.h2.length).toBeGreaterThanOrEqual(5);
    expect(page.headings[0].level).toBe(1);
    expect(page.images).toEqual({ total: 1, missingAlt: 0, emptyAlt: 0 });
    expect(page.internalLinks).toHaveLength(5);
    expect(page.externalLinks).toHaveLength(1);
    expect(page.schemaTypes).toEqual(expect.arrayContaining(['ProfessionalService', 'Article', 'FAQPage']));
    expect(page.hasFaqSchema).toBe(true);
    expect(page.hasArticleSchema).toBe(true);
    expect(page.hreflang.map((link) => link.lang)).toEqual(['en-GB', 'en']);
    expect(page.og['og:title']).toBe(GOOD_TITLE);
    expect(page.twitter['twitter:card']).toBe('summary_large_image');
    expect(page.wordCount).toBeGreaterThan(600);
    expect(page.listItems).toBeGreaterThanOrEqual(3);
    expect(page.tables).toBe(1);
    expect(page.questionsInHeadings).toBeGreaterThanOrEqual(2);
    expect(page.jsonLd.every((block) => block.valid)).toBe(true);
  });

  it('resolves relative canonicals and ignores non-http links', () => {
    const html = `<html><head><title>T</title><link rel="canonical" href="/about"></head>
      <body><a href="mailto:hi@example.com">Mail</a><a href="#top">Top</a><a href="https://external.example/x">Ext</a><a href="/about">About</a></body></html>`;
    const page = parsePage(html, 'https://www.formiqstudio.in/blog/post');
    expect(page.canonical).toBe('https://www.formiqstudio.in/about');
    expect(page.externalLinks).toEqual(['https://external.example/x']);
    expect(page.internalLinks).toEqual(['https://www.formiqstudio.in/about']);
    expect(page.lang).toBeNull();
    expect(page.metaDescription).toBe('');
  });

  it('flags invalid JSON-LD blocks and counts image alt problems', () => {
    const html = `<html><body>
      <img src="a.png" /><img src="b.png" alt="" /><img src="c.png" alt="Chart" />
      <script type="application/ld+json">{ broken </script>
      <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Web"}]}</script>
    </body></html>`;
    const page = parsePage(html, 'https://www.formiqstudio.in/services');
    expect(page.images).toEqual({ total: 3, missingAlt: 1, emptyAlt: 1 });
    expect(page.jsonLd).toHaveLength(2);
    expect(page.jsonLd[0].valid).toBe(false);
    expect(page.jsonLd[0].error).toBeTruthy();
    expect(page.jsonLd[1].valid).toBe(true);
    expect(page.schemaTypes).toEqual(['Service']);
  });

  it('handles meta description and robots edge cases', () => {
    const html = `<html><head><meta name="description" content="  A   short   description "><meta name="robots" content="noindex, follow"></head><body>x</body></html>`;
    const page = parsePage(html, 'https://www.formiqstudio.in/x');
    expect(page.metaDescription).toBe('A short description');
    expect(page.robotsMeta).toBe('noindex, follow');
    expect(page.questionsInHeadings).toBe(0);
  });
});

describe('JSON-LD helpers', () => {
  it('collects sameAs profile URLs from @graph blocks', () => {
    const page = parsePage(goodPageHtml(), GOOD_URL);
    const profiles = sameAsUrls(page.jsonLd);
    expect(profiles).toContain('https://www.linkedin.com/company/formiqstudio');
    expect(profiles).toHaveLength(3);
  });

  it('finds matching strings in nested JSON-LD', () => {
    const page = parsePage(goodPageHtml(), GOOD_URL);
    const dates = findInJsonLd(page.jsonLd, (record) => (typeof record.dateModified === 'string' ? [record.dateModified] : []));
    expect(dates).toEqual(['2026-01-15']);
  });
});

describe('isQuestionHeading', () => {
  it('detects question-style headings', () => {
    expect(isQuestionHeading('How much does a Shopify store cost?')).toBe(true);
    expect(isQuestionHeading('What you get')).toBe(true);
    expect(isQuestionHeading('do you work with UK brands')).toBe(true);
    expect(isQuestionHeading('Pricing & timelines')).toBe(false);
    expect(isQuestionHeading('')).toBe(false);
  });
});
