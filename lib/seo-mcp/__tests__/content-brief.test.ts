import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  buildFallbackBrief,
  generateContentBrief,
  normaliseBrief,
  parseAiJson,
} from '../content-brief';
import { resolveCountry } from '../countries';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('buildFallbackBrief', () => {
  it('builds a complete UK brief from the template', () => {
    const country = resolveCountry('GB')!;
    const brief = buildFallbackBrief({ topic: 'Shopify development agency', countryCode: 'GB' }, country);
    expect(brief.title.length).toBeLessThanOrEqual(60);
    expect(brief.title).toContain('FormiqStudio');
    expect(brief.metaDescription.length).toBeLessThanOrEqual(155);
    expect(brief.targetUrlSuggestion).toMatch(/^\/[a-z0-9-]+-gb$/);
    expect(brief.targetKeywords).toEqual(
      expect.arrayContaining(['shopify development agency uk', 'shopify development agency united kingdom']),
    );
    expect(brief.outline.length).toBeGreaterThanOrEqual(6);
    expect(brief.outline[0].answerSnippet).toBeTruthy();
    expect(brief.faqs.length).toBeGreaterThanOrEqual(4);
    expect(brief.faqs[0].question).toContain('United Kingdom');
    expect(brief.schemaTypes).toEqual(['Service', 'FAQPage', 'BreadcrumbList']);
    expect(brief.internalLinks.map((link) => link.url)).toContain('https://www.formiqstudio.in/shopify');
    expect(brief.internalLinks.map((link) => link.url)).toContain('https://www.formiqstudio.in/portfolio');
    expect(brief.localSignals.join(' ')).toContain('GBP');
  });

  it('treats question-style topics as blog articles', () => {
    const country = resolveCountry('DE')!;
    const brief = buildFallbackBrief({ topic: 'How much does a Shopify store cost', countryCode: 'DE' }, country);
    expect(brief.schemaTypes[0]).toBe('Article');
    expect(brief.targetUrlSuggestion.startsWith('/blog/')).toBe(true);
    expect(brief.targetUrlSuggestion.endsWith('-de')).toBe(true);
    expect(brief.localSignals.join(' ')).toContain('EUR');
  });

  it('builds US, UAE and India briefs with region-aware wording and no duplicate keywords', () => {
    const us = buildFallbackBrief({ topic: 'Shopify development agency', countryCode: 'US' }, resolveCountry('US')!);
    expect(us.targetKeywords).toEqual(
      expect.arrayContaining([
        'shopify development agency usa',
        'shopify development agency united states',
        'shopify development agency new york',
      ]),
    );
    expect(new Set(us.targetKeywords).size).toBe(us.targetKeywords.length);
    expect(us.outline[0].answerSnippet).toContain('across North America');
    expect(us.outline[0].answerSnippet).not.toContain('across Europe');
    expect(us.localSignals.join(' ')).toContain('US spelling');
    expect(us.localSignals.join(' ')).toContain('USD');

    const ae = buildFallbackBrief({ topic: 'Shopify development agency', countryCode: 'AE' }, resolveCountry('AE')!);
    expect(ae.targetKeywords).toEqual(
      expect.arrayContaining(['shopify development agency uae', 'shopify development agency dubai']),
    );
    expect(new Set(ae.targetKeywords).size).toBe(ae.targetKeywords.length);
    expect(ae.outline[0].answerSnippet).toContain('across the Middle East');
    expect(ae.localSignals.join(' ')).toContain('AED');
    expect(ae.localSignals.join(' ')).toContain('GST');

    const india = buildFallbackBrief({ topic: 'Shopify development agency', countryCode: 'IN' }, resolveCountry('IN')!);
    expect(india.targetKeywords).toEqual(
      expect.arrayContaining(['shopify development agency india', 'shopify development agency mumbai']),
    );
    expect(india.outline[0].answerSnippet).toContain('across South Asia');
    expect(india.localSignals.join(' ')).toContain('INR');
    expect(india.targetUrlSuggestion.endsWith('-in')).toBe(true);
  });
});

describe('normaliseBrief', () => {
  const country = resolveCountry('IE')!;
  const fallback = buildFallbackBrief({ topic: 'Web design services', countryCode: 'IE' }, country);

  it('returns the fallback for non-object input', () => {
    expect(normaliseBrief(null, fallback)).toEqual(fallback);
    expect(normaliseBrief('nope', fallback)).toEqual(fallback);
  });

  it('keeps valid model fields and fills gaps from the fallback', () => {
    const result = normaliseBrief(
      {
        title: 'x'.repeat(120),
        h1: 'Custom H1',
        outline: [{ heading: 'Answer first', talkingPoints: ['a', 'b'], answerSnippet: 'Direct answer.', level: 2 }, { level: 3 }],
        faqs: [{ question: 'Q1?', answer: 'A1.' }, { question: 'Missing answer' }],
        internalLinks: [{ anchor: 'Shopify', url: 'https://www.formiqstudio.in/shopify' }, { anchor: 'Bad', url: '/relative' }],
        targetKeywords: ['web design ireland'],
        unknownKey: 'ignored',
      },
      fallback,
    );
    expect(result.title.length).toBe(70);
    expect(result.h1).toBe('Custom H1');
    expect(result.metaDescription).toBe(fallback.metaDescription);
    expect(result.outline).toHaveLength(1);
    expect(result.outline[0].answerSnippet).toBe('Direct answer.');
    expect(result.faqs).toEqual([{ question: 'Q1?', answer: 'A1.' }]);
    expect(result.internalLinks).toHaveLength(1);
    expect(result.targetKeywords).toEqual(['web design ireland']);
    expect(result.localSignals).toEqual(fallback.localSignals);
  });
});

describe('parseAiJson', () => {
  it('parses raw, fenced and prose-wrapped JSON', () => {
    expect(parseAiJson('{"a":1}')).toEqual({ a: 1 });
    expect(parseAiJson('```json\n{"a":2}\n```')).toEqual({ a: 2 });
    expect(parseAiJson('```\n{"a":3}\n```')).toEqual({ a: 3 });
    expect(parseAiJson('Here is the brief:\n{"a":4}\nHope this helps.')).toEqual({ a: 4 });
  });

  it('throws when no JSON object is present', () => {
    expect(() => parseAiJson('not json at all')).toThrow();
  });
});

const groqResponse = (text: string): Response =>
  new Response(JSON.stringify({ choices: [{ message: { role: 'assistant', content: text } }] }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });

const geminiResponse = (text: string): Response =>
  new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });

describe('generateContentBrief', () => {
  const country = resolveCountry('DE')!;
  const fallback = buildFallbackBrief({ topic: 'Shopify development agency', countryCode: 'DE' }, country);
  const modelJson = {
    ...fallback,
    title: 'Shopify Agentur für Deutschland | FormiqStudio',
    h1: 'Shopify development agency for German brands',
    targetKeywords: ['shopify agentur', 'shopify entwicklung agentur'],
  };

  it('rejects countries outside the supported market list', async () => {
    await expect(generateContentBrief({ topic: 'Shopify agency', countryCode: 'BR' })).rejects.toThrow(/Unknown market/);
  });

  it('supports US, UAE, India and Australia as target markets', async () => {
    for (const [code, name, currency] of [
      ['US', 'United States', 'USD'],
      ['AE', 'United Arab Emirates', 'AED'],
      ['IN', 'India', 'INR'],
      ['AU', 'Australia', 'AUD'],
    ] as const) {
      const result = await generateContentBrief({ topic: 'Shopify development agency', countryCode: code });
      expect(result.aiGenerated).toBe(false);
      expect(result.country.code).toBe(code);
      expect(result.brief.title).toContain(name);
      expect(result.brief.localSignals.join(' ')).toContain(currency);
    }
  });

  it('returns the template brief when no AI provider is configured', async () => {
    const result = await generateContentBrief({ topic: 'Shopify development agency', countryCode: 'GB' });
    expect(result.aiGenerated).toBe(false);
    expect(result.provider).toBeUndefined();
    expect(result.country.code).toBe('GB');
    expect(result.note).toContain('GROQ_API_KEY');
    expect(result.note).toContain('GEMINI_API_KEY');
    expect(result.brief.title).toContain('Shopify development agency');
  });

  it('returns the template brief when the provider has no API key', async () => {
    const result = await generateContentBrief(
      { topic: 'Shopify development agency', countryCode: 'GB' },
      { provider: 'groq', apiKey: '', model: 'openai/gpt-oss-120b' },
    );
    expect(result.aiGenerated).toBe(false);
    expect(result.note).toContain('No AI provider configured');
  });

  it('skips the AI model when useAi is false', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const result = await generateContentBrief(
      { topic: 'Shopify development agency', countryCode: 'GB', useAi: false },
      { provider: 'groq', apiKey: 'test-key', model: 'openai/gpt-oss-120b' },
    );
    expect(result.aiGenerated).toBe(false);
    expect(result.note).toContain('AI disabled');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('uses Groq when configured and normalises its JSON', async () => {
    const fetchMock = vi.fn(async () => groqResponse('```json\n' + JSON.stringify(modelJson) + '\n```'));
    vi.stubGlobal('fetch', fetchMock);
    const result = await generateContentBrief(
      { topic: 'Shopify development agency', countryCode: 'DE' },
      { provider: 'groq', apiKey: 'gsk_test_key', model: 'openai/gpt-oss-120b' },
    );
    expect(result.aiGenerated).toBe(true);
    expect(result.provider).toBe('groq');
    expect(result.model).toBe('openai/gpt-oss-120b');
    expect(result.brief.title).toBe('Shopify Agentur für Deutschland | FormiqStudio');
    expect(result.brief.targetKeywords).toContain('shopify agentur');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.groq.com/openai/v1/chat/completions');
    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers.Authorization).toBe('Bearer gsk_test_key');
    const body = JSON.parse(String(init.body));
    expect(body.model).toBe('openai/gpt-oss-120b');
    expect(body.response_format).toEqual({ type: 'json_object' });
    expect(body.reasoning_effort).toBe('low');
    expect(body.max_completion_tokens).toBe(4096);
    expect(body.messages[0].role).toBe('system');
    expect(body.messages[0].content).toContain('JSON');
    expect(body.messages[1].role).toBe('user');
    expect(body.messages[1].content).toContain('Germany (DE)');
  });

  it('does not send reasoning_effort to Groq models that do not support it', async () => {
    const fetchMock = vi.fn(async () => groqResponse(JSON.stringify(modelJson)));
    vi.stubGlobal('fetch', fetchMock);
    const result = await generateContentBrief(
      { topic: 'Shopify development agency', countryCode: 'DE' },
      { provider: 'groq', apiKey: 'gsk_test_key', model: 'custom/non-reasoning-model' },
    );
    expect(result.aiGenerated).toBe(true);
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const body = JSON.parse(String(init.body));
    expect(body.reasoning_effort).toBeUndefined();
    expect(body.model).toBe('custom/non-reasoning-model');
  });

  it('uses Gemini when explicitly selected and normalises its JSON', async () => {
    const fetchMock = vi.fn(async () => geminiResponse('```json\n' + JSON.stringify(modelJson) + '\n```'));
    vi.stubGlobal('fetch', fetchMock);
    const result = await generateContentBrief(
      { topic: 'Shopify development agency', countryCode: 'DE' },
      { provider: 'gemini', apiKey: 'secret-key', model: 'gemini-2.5-flash' },
    );
    expect(result.aiGenerated).toBe(true);
    expect(result.provider).toBe('gemini');
    expect(result.model).toBe('gemini-2.5-flash');
    expect(result.brief.title).toBe('Shopify Agentur für Deutschland | FormiqStudio');
    expect(result.brief.targetKeywords).toContain('shopify agentur');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain('models/gemini-2.5-flash:generateContent');
    expect(url).toContain('key=secret-key');
    expect(init.method).toBe('POST');
    const body = JSON.parse(String(init.body));
    expect(body.generationConfig.responseMimeType).toBe('application/json');
    expect(body.contents[0].parts[0].text).toContain('Germany (DE)');
  });

  it('falls back to the template when Groq fails, surfacing its error message', async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(
          JSON.stringify({ error: { message: 'Rate limit reached for model openai/gpt-oss-120b. Please try again in 4.2s.' } }),
          { status: 429 },
        ),
    );
    vi.stubGlobal('fetch', fetchMock);
    const result = await generateContentBrief(
      { topic: 'Web design agency', countryCode: 'NL' },
      { provider: 'groq', apiKey: 'gsk_test_key', model: 'openai/gpt-oss-120b' },
    );
    expect(result.aiGenerated).toBe(false);
    expect(result.provider).toBeUndefined();
    expect(result.note).toContain('Groq call failed');
    expect(result.note).toContain('HTTP 429');
    expect(result.note).toContain('Rate limit reached');
    expect(result.brief.h1).toContain('Netherlands');
  });

  it('falls back to the template when the model returns invalid JSON', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => groqResponse('Sorry, I cannot produce that brief.')));
    const result = await generateContentBrief(
      { topic: 'Web design agency', countryCode: 'NL' },
      { provider: 'groq', apiKey: 'gsk_test_key', model: 'openai/gpt-oss-120b' },
    );
    expect(result.aiGenerated).toBe(false);
    expect(result.note).toContain('Groq call failed');
    expect(result.brief.h1).toContain('Netherlands');
  });

  it('falls back to the template when Gemini errors', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('quota exceeded', { status: 429 })));
    const result = await generateContentBrief(
      { topic: 'Web design agency', countryCode: 'NL' },
      { provider: 'gemini', apiKey: 'secret-key', model: 'gemini-2.5-flash' },
    );
    expect(result.aiGenerated).toBe(false);
    expect(result.note).toContain('Gemini call failed');
    expect(result.note).toContain('HTTP 429');
    expect(result.brief.h1).toContain('Netherlands');
  });
});
