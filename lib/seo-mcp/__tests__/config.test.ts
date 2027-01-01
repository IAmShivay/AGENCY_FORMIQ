import { describe, expect, it } from 'vitest';
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_GROQ_MODEL,
  getSeoMcpConfig,
  parseAiProviderPreference,
  resolveAiProvider,
} from '../config';

describe('getSeoMcpConfig', () => {
  it('defaults to Groq settings and no provider when no keys are set', () => {
    const config = getSeoMcpConfig({});
    expect(config.groqModel).toBe(DEFAULT_GROQ_MODEL);
    expect(config.groqModel).toBe('openai/gpt-oss-120b');
    expect(config.geminiModel).toBe(DEFAULT_GEMINI_MODEL);
    expect(config.aiProvider).toBe('auto');
    expect(config.groqApiKey).toBe('');
    expect(config.geminiApiKey).toBe('');
    expect(config.targetCountries).toEqual(['GB', 'IE', 'DE', 'NL', 'FR', 'SE', 'US', 'AE', 'IN', 'AU']);
    expect(resolveAiProvider(config)).toBeNull();
  });

  it('parses SEO_TARGET_COUNTRIES, including US, UAE and India aliases', () => {
    expect(getSeoMcpConfig({ SEO_TARGET_COUNTRIES: 'GB, us, AE, India' }).targetCountries).toEqual(['GB', 'US', 'AE', 'INDIA']);
    expect(getSeoMcpConfig({}).targetCountries).toEqual(expect.arrayContaining(['US', 'AE', 'IN']));
  });

  it('reads AI provider keys and models from the environment', () => {
    const config = getSeoMcpConfig({
      GROQ_API_KEY: '  gsk_test  ',
      GROQ_MODEL: ' openai/gpt-oss-20b ',
      GEMINI_API_KEY: 'gem-key',
      SEO_MCP_AI_PROVIDER: 'GEMINI',
    });
    expect(config.groqApiKey).toBe('gsk_test');
    expect(config.groqModel).toBe('openai/gpt-oss-20b');
    expect(config.aiProvider).toBe('gemini');
  });

  it('falls back to default models when model overrides are blank', () => {
    const config = getSeoMcpConfig({ GROQ_MODEL: '   ', GEMINI_MODEL: '   ' });
    expect(config.groqModel).toBe(DEFAULT_GROQ_MODEL);
    expect(config.geminiModel).toBe(DEFAULT_GEMINI_MODEL);
  });

  it('treats unknown provider values as auto', () => {
    expect(parseAiProviderPreference(undefined)).toBe('auto');
    expect(parseAiProviderPreference('openai')).toBe('auto');
    expect(parseAiProviderPreference(' Groq ')).toBe('groq');
    expect(parseAiProviderPreference('gemini')).toBe('gemini');
  });
});

describe('resolveAiProvider', () => {
  const base = getSeoMcpConfig({});

  it('auto prefers Groq when both keys are configured', () => {
    const provider = resolveAiProvider({ ...base, groqApiKey: 'gsk_key', geminiApiKey: 'gem-key' });
    expect(provider).toEqual({ provider: 'groq', apiKey: 'gsk_key', model: DEFAULT_GROQ_MODEL });
  });

  it('auto uses Gemini when only GEMINI_API_KEY is configured', () => {
    const provider = resolveAiProvider({ ...base, geminiApiKey: 'gem-key' });
    expect(provider).toEqual({ provider: 'gemini', apiKey: 'gem-key', model: DEFAULT_GEMINI_MODEL });
  });

  it('honours an explicit provider and never silently switches to the other one', () => {
    expect(resolveAiProvider({ ...base, aiProvider: 'gemini', groqApiKey: 'gsk_key' })).toBeNull();
    expect(resolveAiProvider({ ...base, aiProvider: 'groq', geminiApiKey: 'gem-key' })).toBeNull();
    expect(resolveAiProvider({ ...base, aiProvider: 'groq', groqApiKey: 'gsk_key', geminiApiKey: 'gem-key' })?.provider).toBe('groq');
    expect(
      resolveAiProvider({ ...base, aiProvider: 'gemini', groqApiKey: 'gsk_key', geminiApiKey: 'gem-key' })?.provider,
    ).toBe('gemini');
  });
});
