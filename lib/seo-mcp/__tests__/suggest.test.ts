import { afterEach, describe, expect, it, vi } from 'vitest';
import { resolveCountry } from '../countries';
import { buildSeedVariants, classifyIntent, isLocalizedKeyword, parseSuggestResponse, researchEuropeKeywords, suggestUrl } from '../suggest';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('autocomplete helpers', () => {
  it('parses Google suggest JSON and tolerates junk', () => {
    expect(parseSuggestResponse('["shopify agency",["shopify agency london","shopify agency uk"],{}]')).toEqual([
      'shopify agency london',
      'shopify agency uk',
    ]);
    expect(parseSuggestResponse('not json')).toEqual([]);
    expect(parseSuggestResponse('{"a":1}')).toEqual([]);
    expect(parseSuggestResponse('["q","not-an-array"]')).toEqual([]);
  });

  it('classifies search intent', () => {
    expect(classifyIntent('hire shopify developer')).toBe('transactional');
    expect(classifyIntent('get a quote web design')).toBe('transactional');
    expect(classifyIntent('best shopify agency london')).toBe('commercial');
    expect(classifyIntent('shopify development cost uk')).toBe('commercial');
    expect(classifyIntent('how to migrate to shopify')).toBe('informational');
    expect(classifyIntent('shopify')).toBe('other');
  });

  it('builds country-qualified seed variants', () => {
    const variants = buildSeedVariants('shopify agency', resolveCountry('DE')!);
    expect(variants[0]).toBe('shopify agency');
    expect(variants).toContain('shopify agency germany');
    expect(variants).toContain('shopify agency berlin');
    expect(variants).toContain('shopify agency for german businesses');
    expect(variants).not.toContain('shopify agency munich');
  });

  it('detects queries that mention the target market', () => {
    expect(isLocalizedKeyword('shopify agency london', resolveCountry('GB')!)).toBe(true);
    expect(isLocalizedKeyword('shopify agency uk', resolveCountry('GB')!)).toBe(true);
    expect(isLocalizedKeyword('shopify agentur berlin', resolveCountry('DE')!)).toBe(true);
    expect(isLocalizedKeyword('shopify agency in berlin', resolveCountry('DE')!)).toBe(true);
    expect(isLocalizedKeyword('shopify agency usa', resolveCountry('GB')!)).toBe(false);
    expect(isLocalizedKeyword('shopify agency usa', resolveCountry('DE')!)).toBe(false);
    expect(isLocalizedKeyword('europe shopify agency', resolveCountry('FR')!)).toBe(true);
  });

  it('builds Google suggest URLs with the country parameter', () => {
    const url = suggestUrl('shopify agency', resolveCountry('GB')!);
    const parsed = new URL(url);
    expect(parsed.hostname).toBe('suggestqueries.google.com');
    expect(parsed.searchParams.get('gl')).toBe('gb');
    expect(parsed.searchParams.get('client')).toBe('firefox');
    expect(parsed.searchParams.get('q')).toBe('shopify agency');
    expect(new URL(suggestUrl('shopify agency', resolveCountry('DE')!)).searchParams.get('gl')).toBe('de');
  });

  it('supports the US, UAE, India and Australia markets outside Europe', () => {
    const us = resolveCountry('USA')!;
    expect(us.code).toBe('US');
    expect(us.currency).toBe('USD');
    expect(resolveCountry('United States')?.code).toBe('US');
    const ae = resolveCountry('UAE')!;
    expect(ae.code).toBe('AE');
    expect(ae.currency).toBe('AED');
    expect(resolveCountry('United Arab Emirates')?.code).toBe('AE');
    const india = resolveCountry('India')!;
    expect(india.code).toBe('IN');
    expect(india.currency).toBe('INR');
    expect(resolveCountry('IN')?.code).toBe('IN');

    expect(buildSeedVariants('shopify agency', us)).toEqual(
      expect.arrayContaining(['shopify agency usa', 'shopify agency new york', 'shopify agency for american businesses']),
    );
    expect(buildSeedVariants('shopify agency', ae)).toEqual(
      expect.arrayContaining(['shopify agency uae', 'shopify agency dubai', 'shopify agency for uae businesses']),
    );
    expect(buildSeedVariants('shopify agency', india)).toEqual(
      expect.arrayContaining(['shopify agency india', 'shopify agency mumbai', 'shopify agency for indian businesses']),
    );

    expect(new URL(suggestUrl('shopify agency', us)).searchParams.get('gl')).toBe('us');
    expect(new URL(suggestUrl('shopify agency', ae)).searchParams.get('gl')).toBe('ae');
    expect(new URL(suggestUrl('shopify agency', india)).searchParams.get('gl')).toBe('in');

    expect(isLocalizedKeyword('shopify agency usa', us)).toBe(true);
    expect(isLocalizedKeyword('shopify agency new york', us)).toBe(true);
    expect(isLocalizedKeyword('shopify agency dubai', ae)).toBe(true);
    expect(isLocalizedKeyword('shopify agency usa', ae)).toBe(false);
    expect(isLocalizedKeyword('shopify agency india', india)).toBe(true);
    expect(isLocalizedKeyword('shopify agency for indian businesses', india)).toBe(true);

    const australia = resolveCountry('Australia')!;
    expect(australia.code).toBe('AU');
    expect(australia.currency).toBe('AUD');
    expect(resolveCountry('AU')?.code).toBe('AU');
    expect(buildSeedVariants('shopify agency', australia)).toEqual(
      expect.arrayContaining(['shopify agency australia', 'shopify agency sydney', 'shopify agency for australian businesses']),
    );
    expect(new URL(suggestUrl('shopify agency', australia)).searchParams.get('gl')).toBe('au');
    expect(isLocalizedKeyword('shopify agency sydney', australia)).toBe(true);
    expect(isLocalizedKeyword('shopify agency sydney', us)).toBe(false);
  });
});

describe('researchEuropeKeywords', () => {
  it('collects, de-duplicates and classifies live suggestions across markets', async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = new URL(String(input));
      const q = url.searchParams.get('q') ?? '';
      const gl = url.searchParams.get('gl') ?? '';
      const suggestions = [`${q} london`, `best ${q}`, `${q} ${gl}`, `${q} london`];
      return new Response(JSON.stringify([q, suggestions, {}]), { status: 200, headers: { 'content-type': 'application/json' } });
    });
    vi.stubGlobal('fetch', fetchMock);

    const result = await researchEuropeKeywords({
      seeds: ['shopify agency'],
      countryCodes: ['GB', 'de'],
      fallbackCountryCodes: ['GB'],
      maxKeywords: 100,
    });
    expect(result.countries).toEqual(['GB', 'DE']);
    expect(result.unknownCountries).toEqual([]);
    expect(result.failedRequests).toBe(0);
    expect(fetchMock).toHaveBeenCalledTimes(8); // 4 variants × 2 countries
    expect(result.ideas.length).toBeGreaterThan(8);
    expect(result.byCountry.every((row) => row.count > 0)).toBe(true);
    expect(result.byCountry.reduce((sum, row) => sum + row.count, 0)).toBe(result.ideas.length);
    expect(result.byIntent.reduce((sum, row) => sum + row.count, 0)).toBe(result.ideas.length);
    const gbIdeas = result.ideas.filter((idea) => idea.country === 'GB').map((idea) => idea.keyword);
    expect(gbIdeas).toContain('best shopify agency');
    expect(gbIdeas.filter((keyword) => keyword === 'shopify agency london')).toHaveLength(1); // deduped
    expect(result.ideas.some((idea) => idea.source === 'autocomplete' && idea.intent === 'commercial')).toBe(true);
    expect(result.ideas.some((idea) => idea.source === 'pattern')).toBe(true);
    // `shopify agency london` arrives from the base GB query and is still flagged as UK-local.
    expect(result.ideas.filter((idea) => idea.keyword === 'shopify agency london' && idea.country === 'GB')[0].local).toBe(true);
    // The German market has country-qualified ideas marked local.
    expect(result.ideas.some((idea) => idea.country === 'DE' && idea.local)).toBe(true);
  });

  it('falls back to pattern seeds when autocomplete fails and reports unknown countries', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new Error('network down'))));
    const result = await researchEuropeKeywords({
      seeds: ['web design'],
      countryCodes: ['GB', 'ZZ'],
      fallbackCountryCodes: ['GB'],
      maxKeywords: 50,
    });
    expect(result.countries).toEqual(['GB']);
    expect(result.unknownCountries).toEqual(['ZZ']);
    expect(result.failedRequests).toBe(4);
    expect(result.ideas.length).toBe(4);
    expect(result.ideas.every((idea) => idea.source === 'pattern' && idea.country === 'GB')).toBe(true);
    expect(result.ideas.map((idea) => idea.keyword)).toEqual(
      expect.arrayContaining(['web design', 'web design uk', 'web design london', 'web design for uk businesses']),
    );
  });

  it('respects maxKeywords', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('["q",[]]', { status: 200 })));
    const result = await researchEuropeKeywords({
      seeds: ['shopify agency', 'web design'],
      countryCodes: ['GB', 'DE', 'FR'],
      fallbackCountryCodes: ['GB'],
      maxKeywords: 10,
    });
    expect(result.ideas).toHaveLength(10);
  });
});
