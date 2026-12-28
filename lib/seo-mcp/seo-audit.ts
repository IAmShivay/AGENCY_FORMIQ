import type { ParsedPage } from './html';
import { sameUrlLoose } from './http';

export type IssueSeverity = 'critical' | 'warning' | 'info';
export type CheckStatus = 'pass' | 'warn' | 'partial' | 'fail';

export interface AuditIssue {
  id: string;
  severity: IssueSeverity;
  title: string;
  detail: string;
  fix: string;
}

export interface SeoCheck {
  id: string;
  label: string;
  status: CheckStatus;
  points: number;
  max: number;
  detail: string;
}

export interface SeoAudit {
  url: string;
  finalUrl: string;
  status: number;
  score: number;
  grade: string;
  metrics: {
    titleLength: number;
    metaDescriptionLength: number;
    wordCount: number;
    h1Count: number;
    images: number;
    imagesMissingAlt: number;
    internalLinks: number;
    externalLinks: number;
    jsonLdBlocks: number;
    schemaTypes: string[];
    htmlBytes: number;
    responseMs: number;
  };
  checks: SeoCheck[];
  issues: AuditIssue[];
}

export interface PageMeta {
  status: number;
  elapsedMs: number;
  bytes: number;
  /** Final URL after redirects (defaults to page.url). */
  finalUrl?: string;
}

export function gradeFor(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

const TITLE_MIN = 30;
const TITLE_MAX = 60;
const DESC_MIN = 120;
const DESC_MAX = 160;

/**
 * Audits one parsed page for classic on-page SEO.
 * Weights total 100; every failed/warned check becomes an actionable issue.
 */
export function auditSeo(page: ParsedPage, meta: PageMeta): SeoAudit {
  const checks: SeoCheck[] = [];
  const issues: AuditIssue[] = [];

  const add = (
    id: string,
    label: string,
    points: number,
    max: number,
    detail: string,
    opts?: { status?: CheckStatus; issue?: { severity: IssueSeverity; title: string; fix: string } },
  ) => {
    const status: CheckStatus = opts?.status ? opts.status : points >= max ? 'pass' : points > 0 ? 'warn' : 'fail';
    checks.push({ id, label, status, points, max, detail });
    if (status !== 'pass' && opts?.issue) {
      issues.push({ id, severity: opts.issue.severity, title: opts.issue.title, detail, fix: opts.issue.fix });
    }
  };

  // 1. Title — 12
  const titleLength = page.title.length;
  if (titleLength === 0) {
    add('title', 'Title tag', 0, 12, 'No <title> found.', {
      issue: { severity: 'critical', title: 'Missing title tag', fix: `Write a unique ${TITLE_MIN}–${TITLE_MAX} character title with the primary keyword and brand name.` },
    });
  } else if (titleLength >= TITLE_MIN && titleLength <= TITLE_MAX) {
    add('title', 'Title tag', 12, 12, `${titleLength} chars: "${page.title}"`);
  } else if (titleLength >= 20 && titleLength <= 65) {
    add('title', 'Title tag', 8, 12, `${titleLength} chars (target ${TITLE_MIN}–${TITLE_MAX}): "${page.title}"`, {
      issue: { severity: 'warning', title: 'Title length is not ideal', fix: `Trim or expand the title to ${TITLE_MIN}–${TITLE_MAX} characters so it is not truncated in search/AI answers.` },
    });
  } else {
    add('title', 'Title tag', 4, 12, `${titleLength} chars (target ${TITLE_MIN}–${TITLE_MAX}): "${page.title}"`, {
      issue: { severity: 'warning', title: titleLength > 65 ? 'Title is too long' : 'Title is too short', fix: `Rewrite the title to ${TITLE_MIN}–${TITLE_MAX} characters, front-loading the primary keyword.` },
    });
  }

  // 2. Meta description — 10
  const descLength = page.metaDescription.length;
  if (descLength === 0) {
    add('meta-description', 'Meta description', 0, 10, 'No meta description found.', {
      issue: { severity: 'critical', title: 'Missing meta description', fix: `Add a ${DESC_MIN}–${DESC_MAX} character description with the offer, audience and a reason to click.` },
    });
  } else if (descLength >= DESC_MIN && descLength <= DESC_MAX) {
    add('meta-description', 'Meta description', 10, 10, `${descLength} chars`);
  } else if (descLength >= 80 && descLength <= 175) {
    add('meta-description', 'Meta description', 7, 10, `${descLength} chars (target ${DESC_MIN}–${DESC_MAX})`, {
      issue: { severity: 'warning', title: 'Meta description length is not ideal', fix: `Tighten the description to ${DESC_MIN}–${DESC_MAX} characters.` },
    });
  } else {
    add('meta-description', 'Meta description', 3, 10, `${descLength} chars (target ${DESC_MIN}–${DESC_MAX})`, {
      issue: { severity: 'warning', title: descLength > 175 ? 'Meta description is too long' : 'Meta description is too short', fix: `Rewrite the description to ${DESC_MIN}–${DESC_MAX} characters.` },
    });
  }

  // 3. H1 — 10
  const h1Count = page.h1.length;
  if (h1Count === 1) {
    add('h1', 'H1 heading', 10, 10, `"${page.h1[0]}"`);
  } else if (h1Count === 0) {
    add('h1', 'H1 heading', 0, 10, 'No H1 found.', {
      issue: { severity: 'critical', title: 'Missing H1', fix: 'Add exactly one H1 that states what the page is about in plain language.' },
    });
  } else {
    add('h1', 'H1 heading', 5, 10, `${h1Count} H1 tags found.`, {
      issue: { severity: 'warning', title: 'Multiple H1 headings', fix: 'Keep one H1 and demote the others to H2/H3.' },
    });
  }

  // 4. Heading hierarchy — 6
  const firstHeading = page.headings[0];
  let skippedLevel = false;
  for (let i = 1; i < page.headings.length; i += 1) {
    if (page.headings[i].level - page.headings[i - 1].level > 1) {
      skippedLevel = true;
      break;
    }
  }
  if (!firstHeading) {
    add('heading-structure', 'Heading hierarchy', 0, 6, 'No headings found on the page.', {
      issue: { severity: 'warning', title: 'No heading structure', fix: 'Structure the content with one H1 and descriptive H2/H3 sections.' },
    });
  } else if (firstHeading.level === 1 && !skippedLevel) {
    add('heading-structure', 'Heading hierarchy', 6, 6, `${page.headings.length} headings in a clean order.`);
  } else {
    const reason = firstHeading.level !== 1 ? 'the first heading is not an H1' : 'a heading level is skipped';
    add('heading-structure', 'Heading hierarchy', 3, 6, `${page.headings.length} headings; ${reason}.`, {
      issue: { severity: 'warning', title: 'Heading order needs cleanup', fix: 'Start with the H1 and descend one level at a time (H1 → H2 → H3). AI engines use headings to split and quote sections.' },
    });
  }

  // 5. Canonical — 8
  if (!page.canonical) {
    add('canonical', 'Canonical URL', 0, 8, 'No canonical link found.', {
      issue: { severity: 'warning', title: 'Missing canonical tag', fix: 'Add <link rel="canonical"> pointing to the preferred absolute URL of this page.' },
    });
  } else if (sameUrlLoose(page.canonical, meta.finalUrl ?? page.url)) {
    add('canonical', 'Canonical URL', 8, 8, page.canonical);
  } else {
    add('canonical', 'Canonical URL', 5, 8, `Points to a different URL: ${page.canonical}`, {
      issue: { severity: 'warning', title: 'Canonical differs from page URL', fix: 'Confirm the canonical points to the version you want indexed (absolute, https, preferred host).' },
    });
  }

  // 6. Indexability + status — 8
  const robots = (page.robotsMeta ?? '').toLowerCase();
  if (/noindex|\bnone\b/.test(robots)) {
    add('indexability', 'Indexability', 0, 8, `robots meta = "${page.robotsMeta}"`, {
      issue: { severity: 'critical', title: 'Page is blocked from search indexing', fix: 'Remove noindex/none from the meta robots tag if this page should rank.' },
    });
  } else if (meta.status >= 400) {
    add('indexability', 'Indexability', 0, 8, `HTTP ${meta.status}`, {
      issue: { severity: 'critical', title: 'Page returns an error status', fix: `Fix the URL or redirect it to a working page (HTTP ${meta.status}).` },
    });
  } else {
    add('indexability', 'Indexability', 8, 8, `HTTP ${meta.status}, indexable`);
  }

  // 7. Content depth — 10
  const wc = page.wordCount;
  if (wc >= 600) add('content-depth', 'Content depth', 10, 10, `${wc} words`);
  else if (wc >= 300) {
    add('content-depth', 'Content depth', 7, 10, `${wc} words (600+ recommended for competitive terms)`, {
      issue: { severity: 'warning', title: 'Thin content', fix: 'Expand to 600+ words of useful, specific copy: who it is for, process, proof, pricing, FAQs.' },
    });
  } else if (wc >= 150) {
    add('content-depth', 'Content depth', 4, 10, `${wc} words`, {
      issue: { severity: 'warning', title: 'Thin content', fix: 'Add substantive sections: an answer-first intro, proof, pricing/timeline detail and FAQs.' },
    });
  } else {
    add('content-depth', 'Content depth', 1, 10, `${wc} words`, {
      issue: { severity: 'critical', title: 'Very thin content', fix: 'Write real page copy (at least 300–600 words). AI engines have little to quote from a near-empty page.' },
    });
  }

  // 8. Image alt text — 6
  const { total: images, missingAlt } = page.images;
  if (images === 0) add('image-alt', 'Image alt text', 6, 6, 'No images on the page.');
  else if (missingAlt === 0) add('image-alt', 'Image alt text', 6, 6, `All ${images} images have alt text.`);
  else if (missingAlt / images <= 0.2) {
    add('image-alt', 'Image alt text', 4, 6, `${missingAlt} of ${images} images missing alt.`, {
      issue: { severity: 'warning', title: 'Images without alt text', fix: 'Add descriptive alt text (what the image shows + context), not keyword stuffing.' },
    });
  } else {
    add('image-alt', 'Image alt text', missingAlt / images > 0.5 ? 1 : 2, 6, `${missingAlt} of ${images} images missing alt.`, {
      issue: { severity: 'warning', title: 'Many images without alt text', fix: 'Add descriptive alt text to every meaningful image; use empty alt for decoration.' },
    });
  }

  // 9. Structured data — 8
  const validBlocks = page.jsonLd.filter((block) => block.valid);
  if (validBlocks.length > 0 && page.schemaTypes.length > 0) {
    add('structured-data', 'Structured data (JSON-LD)', 8, 8, `Types: ${page.schemaTypes.join(', ')}`);
  } else if (page.jsonLd.length > 0) {
    add('structured-data', 'Structured data (JSON-LD)', 2, 8, 'JSON-LD present but invalid JSON.', {
      issue: { severity: 'critical', title: 'Invalid JSON-LD', fix: 'Fix the JSON syntax and validate with Google Rich Results Test / Schema Markup Validator.' },
    });
  } else {
    add('structured-data', 'Structured data (JSON-LD)', 0, 8, 'No JSON-LD found.', {
      issue: { severity: 'warning', title: 'No structured data', fix: 'Add JSON-LD (Organization/Service/FAQPage/Article/BreadcrumbList) so search and AI engines can parse the entity.' },
    });
  }

  // 10. Social cards — 5
  const socialSignals = ['og:title', 'og:description', 'og:image'].filter((key) => Boolean(page.og[key])).length;
  if (socialSignals === 3) add('social-cards', 'Open Graph tags', 5, 5, 'og:title, og:description and og:image present.');
  else if (socialSignals > 0) {
    add('social-cards', 'Open Graph tags', 3, 5, `${socialSignals} of 3 core OG tags present.`, {
      issue: { severity: 'warning', title: 'Incomplete Open Graph tags', fix: 'Add og:title, og:description, og:image and og:url so shared links render a rich preview.' },
    });
  } else {
    add('social-cards', 'Open Graph tags', 0, 5, 'No Open Graph tags found.', {
      issue: { severity: 'warning', title: 'No Open Graph tags', fix: 'Add og:title, og:description, og:image and og:url.' },
    });
  }

  // 11. Internal links — 6
  const internal = page.internalLinks.length;
  if (internal >= 5) add('internal-links', 'Internal links', 6, 6, `${internal} internal links.`);
  else if (internal >= 2) {
    add('internal-links', 'Internal links', 4, 6, `${internal} internal links.`, {
      issue: { severity: 'warning', title: 'Few internal links', fix: 'Link to at least 5 relevant pages with descriptive anchor text so crawlers discover the cluster.' },
    });
  } else {
    add('internal-links', 'Internal links', internal === 1 ? 2 : 0, 6, `${internal} internal links.`, {
      issue: { severity: 'warning', title: 'Almost no internal linking', fix: 'Add contextual links to services, case studies and related articles.' },
    });
  }

  // 12. Language — 3
  if (page.lang) add('lang', 'HTML lang attribute', 3, 3, `lang="${page.lang}"`);
  else {
    add('lang', 'HTML lang attribute', 0, 3, 'Missing lang on <html>.', {
      issue: { severity: 'warning', title: 'Missing lang attribute', fix: 'Set <html lang="en-GB"> (or en) for English pages targeting the UK/Europe.' },
    });
  }

  // 13. Viewport — 3
  if ((page.viewport ?? '').toLowerCase().includes('width=device-width')) add('viewport', 'Mobile viewport', 3, 3, page.viewport ?? '');
  else {
    add('viewport', 'Mobile viewport', 0, 3, 'No responsive viewport meta.', {
      issue: { severity: 'warning', title: 'Missing mobile viewport', fix: 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.' },
    });
  }

  // 14. HTTPS — 2
  if (page.url.toLowerCase().startsWith('https://')) add('https', 'HTTPS', 2, 2, 'Page served over HTTPS.');
  else {
    add('https', 'HTTPS', 0, 2, 'Page is not on HTTPS.', {
      issue: { severity: 'critical', title: 'Not served over HTTPS', fix: 'Serve the page over HTTPS and redirect HTTP to HTTPS.' },
    });
  }

  // 15. Performance signals — 3
  const bytes = meta.bytes || page.htmlBytes;
  const ms = meta.elapsedMs;
  if (bytes <= 150_000 && ms <= 1500) add('perf-signals', 'Payload & response', 3, 3, `${Math.round(bytes / 1024)} KB HTML in ${ms} ms.`);
  else if (bytes <= 400_000 && ms <= 3500) {
    add('perf-signals', 'Payload & response', 2, 3, `${Math.round(bytes / 1024)} KB HTML in ${ms} ms.`, {
      issue: { severity: 'info', title: 'Heavy HTML or slow response', fix: 'Trim server-rendered HTML and cache where possible; aim for <150 KB HTML and fast TTFB.' },
    });
  } else {
    add('perf-signals', 'Payload & response', 0, 3, `${Math.round(bytes / 1024)} KB HTML in ${ms} ms.`, {
      issue: { severity: 'warning', title: 'Heavy HTML or slow response', fix: 'Reduce HTML payload (move data client-side) and improve server response/caching.' },
    });
  }

  const earned = checks.reduce((sum, check) => sum + check.points, 0);
  const max = checks.reduce((sum, check) => sum + check.max, 0);
  const score = Math.round((earned / max) * 100);

  return {
    url: page.url,
    finalUrl: page.url,
    status: meta.status,
    score,
    grade: gradeFor(score),
    metrics: {
      titleLength,
      metaDescriptionLength: descLength,
      wordCount: wc,
      h1Count,
      images,
      imagesMissingAlt: missingAlt,
      internalLinks: internal,
      externalLinks: page.externalLinks.length,
      jsonLdBlocks: page.jsonLd.length,
      schemaTypes: page.schemaTypes,
      htmlBytes: bytes,
      responseMs: ms,
    },
    checks,
    issues,
  };
}

export interface AuditRollup {
  averageScore: number;
  pageCount: number;
  issueCount: number;
  issueTypes: Array<{ id: string; title: string; severity: IssueSeverity; count: number; fix: string }>;
}

/** Aggregate many page audits into the most common issues across the site. */
export function rollupAudits(audits: SeoAudit[]): AuditRollup {
  const byId: Record<string, { id: string; title: string; severity: IssueSeverity; count: number; fix: string }> = {};
  for (const audit of audits) {
    for (const issue of audit.issues) {
      const existing = byId[issue.id];
      if (existing) existing.count += 1;
      else byId[issue.id] = { id: issue.id, title: issue.title, severity: issue.severity, count: 1, fix: issue.fix };
    }
  }
  const severityRank: Record<IssueSeverity, number> = { critical: 0, warning: 1, info: 2 };
  const issueTypes = Object.keys(byId)
    .map((key) => byId[key])
    .sort((a, b) => severityRank[a.severity] - severityRank[b.severity] || b.count - a.count);
  const total = audits.reduce((sum, audit) => sum + audit.score, 0);
  return {
    averageScore: audits.length ? Math.round(total / audits.length) : 0,
    pageCount: audits.length,
    issueCount: issueTypes.reduce((sum, item) => sum + item.count, 0),
    issueTypes,
  };
}
