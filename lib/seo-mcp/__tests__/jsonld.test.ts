import { describe, expect, it } from 'vitest';
import {
  areaServedEntries,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildProfessionalServiceJsonLd,
  generateJsonLd,
  scriptSafeJson,
} from '../jsonld';

describe('areaServedEntries', () => {
  it('defaults to all European markets as Country objects', () => {
    const areas = areaServedEntries();
    expect(areas).toHaveLength(16);
    expect(areas[0]).toEqual({ '@type': 'Country', name: 'United Kingdom' });
  });

  it('resolves codes/names and keeps unknown regions as Place', () => {
    const areas = areaServedEntries(['GB', 'Germany', 'gb', 'Europe']);
    expect(areas).toEqual([
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Germany' },
      { '@type': 'Place', name: 'Europe' },
    ]);
  });
});

describe('JSON-LD builders', () => {
  it('builds Organization with @id, sameAs and contact details', () => {
    const org = buildOrganizationJsonLd();
    expect(org['@type']).toBe('Organization');
    expect(org['@id']).toBe('https://www.formiqstudio.in/#organization');
    expect(org.sameAs).toContain('https://www.linkedin.com/company/formiqstudio');
    expect(org.email).toBe('hello@formiqstudio.in');
    expect((org.address as Record<string, unknown>).addressCountry).toBe('IN');
    expect((org.areaServed as unknown[]).length).toBe(16);
  });

  it('builds ProfessionalService with services, hours and Europe coverage', () => {
    const service = buildProfessionalServiceJsonLd({ siteUrl: 'https://example.com' });
    expect(service['@type']).toBe('ProfessionalService');
    expect(service['@id']).toBe('https://example.com/#professional-service');
    expect(service.telephone).toBe('+91-8918349445');
    expect((service.openingHoursSpecification as unknown[]).length).toBe(1);
    const catalog = service.hasOfferCatalog as { itemListElement: Array<{ itemOffered: { url: string } }> };
    expect(catalog.itemListElement.length).toBeGreaterThanOrEqual(5);
    expect(catalog.itemListElement[0].itemOffered.url.startsWith('https://example.com/')).toBe(true);
  });

  it('builds FAQPage, Article and BreadcrumbList', () => {
    const faq = buildFaqJsonLd([{ question: 'Q?', answer: 'A.' }]);
    expect(faq['@type']).toBe('FAQPage');
    expect((faq.mainEntity as Array<Record<string, unknown>>)[0]['@type']).toBe('Question');

    const article = buildArticleJsonLd(
      { headline: 'Title', url: '/blog/post', datePublished: '2026-01-01', keywords: ['seo', 'geo'] },
      { siteUrl: 'https://www.formiqstudio.in' },
    );
    expect(article['@type']).toBe('Article');
    expect(article.url).toBe('https://www.formiqstudio.in/blog/post');
    expect(article.dateModified).toBe('2026-01-01');
    expect((article.author as Record<string, unknown>).name).toBe('Shivay Sharma');
    expect(article.keywords).toBe('seo, geo');
    expect('image' in article).toBe(false);
    expect('description' in article).toBe(false);

    const crumbs = buildBreadcrumbJsonLd([{ name: 'Home', url: '/' }, { name: 'Shopify', url: '/shopify' }, { name: 'UK' }]);
    const items = crumbs.itemListElement as Array<Record<string, unknown>>;
    expect(items.map((item) => item.position)).toEqual([1, 2, 3]);
    expect(items[1].item).toBe('https://www.formiqstudio.in/shopify');
    expect('item' in items[2]).toBe(false);
  });
});

describe('generateJsonLd', () => {
  it('generates a Service script and references the Organization @id', () => {
    const result = generateJsonLd({
      type: 'service',
      serviceName: 'Shopify Development',
      serviceUrl: '/shopify',
      areaServed: ['GB', 'DE'],
    });
    expect(result.scriptTags).toHaveLength(1);
    expect(result.scriptTags[0].startsWith('<script type="application/ld+json">')).toBe(true);
    expect(result.text).toContain('"@type": "Service"');
    expect(result.text).toContain('"@id": "https://www.formiqstudio.in/shopify#service"');
    expect(result.text).toContain('"@id": "https://www.formiqstudio.in/#organization"');
    expect(result.text).toContain('"name": "Germany"');
    expect(result.notes.length).toBeGreaterThan(0);
  });

  it('requires the right inputs for each schema kind', () => {
    expect(() => generateJsonLd({ type: 'service' })).toThrow(/serviceName is required/);
    expect(() => generateJsonLd({ type: 'faq', faqs: [] })).toThrow(/At least one FAQ/);
    expect(() => generateJsonLd({ type: 'article' })).toThrow(/article.headline is required/);
    expect(() => generateJsonLd({ type: 'breadcrumbs' })).toThrow(/breadcrumb item is required/);
  });

  it('escapes closing script tags in FAQ answers', () => {
    const result = generateJsonLd({ type: 'faq', faqs: [{ question: 'Safe?', answer: 'Yes </script><script>alert(1)</script>' }] });
    expect(result.scriptTags[0]).not.toContain('</script><script>');
    expect(result.scriptTags[0]).toContain('\\u003c/script>');
    expect(scriptSafeJson({ html: '</script>' })).toBe('{\n  "html": "\\u003c/script>"\n}');
  });

  it('supports organization, website, professional-service, article and breadcrumbs types', () => {
    expect(generateJsonLd({ type: 'organization' }).text).toContain('"@type": "Organization"');
    expect(generateJsonLd({ type: 'website' }).text).toContain('"@type": "WebSite"');
    expect(generateJsonLd({ type: 'professional-service' }).text).toContain('"@type": "ProfessionalService"');
    const article = generateJsonLd({ type: 'article', article: { headline: 'Hello', url: '/blog/hello' } });
    expect(article.text).toContain('"headline": "Hello"');
    const crumbs = generateJsonLd({ type: 'breadcrumbs', breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }] });
    expect(crumbs.text).toContain('"@type": "BreadcrumbList"');
    expect(crumbs.text).toContain('"position": 2');
  });
});
