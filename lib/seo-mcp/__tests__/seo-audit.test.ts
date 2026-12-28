import { describe, expect, it } from 'vitest';
import { parsePage } from '../html';
import { auditSeo, gradeFor, rollupAudits } from '../seo-audit';
import { GOOD_URL, goodPageHtml, thinPageHtml } from './fixtures';

describe('auditSeo', () => {
  it('scores a well-optimised page 100 (grade A)', () => {
    const page = parsePage(goodPageHtml(), GOOD_URL);
    const audit = auditSeo(page, { status: 200, elapsedMs: 400, bytes: 40_000, finalUrl: GOOD_URL });
    expect(audit.score).toBe(100);
    expect(audit.grade).toBe('A');
    expect(audit.issues).toHaveLength(0);
    expect(audit.checks).toHaveLength(15);
    expect(audit.metrics.schemaTypes).toContain('FAQPage');
    expect(audit.metrics.schemaTypes).toContain('ProfessionalService');
  });

  it('flags critical problems on a thin, noindex page', () => {
    const url = 'http://www.formiqstudio.in/old';
    const page = parsePage(thinPageHtml(), url);
    const audit = auditSeo(page, { status: 200, elapsedMs: 200, bytes: 800, finalUrl: url });
    expect(audit.score).toBeLessThan(20);
    expect(audit.grade).toBe('F');
    const criticalIds = audit.issues.filter((issue) => issue.severity === 'critical').map((issue) => issue.id);
    expect(criticalIds).toEqual(expect.arrayContaining(['meta-description', 'h1', 'indexability', 'content-depth', 'structured-data', 'https']));
    const warnIds = audit.issues.map((issue) => issue.id);
    expect(warnIds).toEqual(expect.arrayContaining(['title', 'heading-structure', 'canonical', 'image-alt', 'social-cards', 'internal-links', 'lang', 'viewport']));
  });

  it('treats a page returning 404 as not indexable', () => {
    const page = parsePage(goodPageHtml(), GOOD_URL);
    const audit = auditSeo(page, { status: 404, elapsedMs: 300, bytes: 30_000, finalUrl: GOOD_URL });
    const indexability = audit.checks.filter((check) => check.id === 'indexability')[0];
    expect(indexability.status).toBe('fail');
    expect(indexability.points).toBe(0);
    expect(audit.issues.some((issue) => issue.id === 'indexability' && issue.severity === 'critical')).toBe(true);
  });

  it('accepts a canonical that matches the final URL after a redirect', () => {
    const finalUrl = 'https://www.formiqstudio.in/shopify';
    const html = goodPageHtml().replace('href="https://www.formiqstudio.in/shopify"', `href="${finalUrl}"`);
    const page = parsePage(html, finalUrl);
    const audit = auditSeo(page, { status: 200, elapsedMs: 300, bytes: 30_000, finalUrl: 'https://formiqstudio.in/shopify' });
    const canonical = audit.checks.filter((check) => check.id === 'canonical')[0];
    expect(canonical.points).toBe(8);
  });

  it('maps scores to grades', () => {
    expect(gradeFor(95)).toBe('A');
    expect(gradeFor(85)).toBe('B');
    expect(gradeFor(72)).toBe('C');
    expect(gradeFor(61)).toBe('D');
    expect(gradeFor(40)).toBe('F');
  });
});

describe('rollupAudits', () => {
  it('aggregates page audits and sorts issues by severity then count', () => {
    const good = auditSeo(parsePage(goodPageHtml(), GOOD_URL), { status: 200, elapsedMs: 400, bytes: 40_000, finalUrl: GOOD_URL });
    const badUrl = 'http://www.formiqstudio.in/old';
    const bad = auditSeo(parsePage(thinPageHtml(), badUrl), { status: 200, elapsedMs: 200, bytes: 800, finalUrl: badUrl });
    const badAgain = auditSeo(parsePage(thinPageHtml(), badUrl), { status: 404, elapsedMs: 200, bytes: 800, finalUrl: badUrl });
    const rollup = rollupAudits([good, bad, badAgain]);
    expect(rollup.pageCount).toBe(3);
    expect(rollup.averageScore).toBe(Math.round((good.score + bad.score + badAgain.score) / 3));
    expect(rollup.issueTypes[0].severity).toBe('critical');
    const metaIssue = rollup.issueTypes.filter((issue) => issue.id === 'meta-description')[0];
    expect(metaIssue.count).toBe(2);
    const severities = rollup.issueTypes.map((issue) => issue.severity);
    expect(severities.indexOf('critical')).toBeLessThan(severities.indexOf('warning'));
  });
});
