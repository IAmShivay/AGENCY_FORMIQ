/**
 * Runtime configuration for the FormiqStudio SEO MCP server.
 * Every value can be overridden with environment variables so the same code
 * works locally (stdio), in `next dev`, and on Vercel.
 */

import type { AiProviderOptions } from './content-brief';

export const DEFAULT_SITE_URL = 'https://www.formiqstudio.in';
export const DEFAULT_SITE_NAME = 'FormiqStudio';
export const DEFAULT_TARGET_COUNTRIES = 'GB,IE,DE,NL,FR,SE,US,AE,IN,AU';
/** Groq's strongest production chat model on the free tier (Llama models are paid/enterprise only). */
export const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-120b';
export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';
export const DEFAULT_REQUEST_TIMEOUT_MS = 12_000;
export const DEFAULT_USER_AGENT = 'FormiqSEO-MCP/1.0 (+https://www.formiqstudio.in; SEO audit)';

export const SERVER_NAME = 'formiq-seo';
export const SERVER_VERSION = '1.0.0';

export type SeoAiProviderPreference = 'auto' | 'groq' | 'gemini';

export interface SeoMcpConfig {
  /** Absolute origin of the live site, no trailing slash. */
  siteUrl: string;
  siteName: string;
  /** ISO-3166 alpha-2 codes of the markets to target by default (Europe first, plus US, AE, IN and AU). */
  targetCountries: string[];
  /** auto = Groq when configured, otherwise Gemini. groq/gemini = only that provider. */
  aiProvider: SeoAiProviderPreference;
  groqApiKey: string;
  groqModel: string;
  geminiApiKey: string;
  geminiModel: string;
  indexNowKey: string;
  requestTimeoutMs: number;
  userAgent: string;
}

const stripTrailingSlash = (value: string) => value.replace(/\/+$/, '');
const clean = (value: string | undefined, fallback = ''): string => (value ?? '').trim() || fallback;

/** Normalise a site URL: trim, add https:// if missing, drop trailing slash. */
export function normaliseSiteUrl(raw: string | undefined | null): string {
  const value = (raw ?? '').trim() || DEFAULT_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return stripTrailingSlash(withProtocol);
}

export function parseCountryList(raw: string | undefined | null, fallback: string): string[] {
  const source = (raw ?? '').trim() || fallback;
  const codes = source
    .split(/[\s,;]+/)
    .map((code) => code.trim().toUpperCase())
    .filter(Boolean);
  return codes.length ? codes : fallback.split(',');
}

export function parseAiProviderPreference(raw: string | undefined | null): SeoAiProviderPreference {
  const value = (raw ?? '').trim().toLowerCase();
  return value === 'groq' || value === 'gemini' ? value : 'auto';
}

export function getSeoMcpConfig(env: Record<string, string | undefined> = process.env): SeoMcpConfig {
  const timeoutRaw = Number(env.SEO_MCP_TIMEOUT_MS);
  const timeout = Number.isFinite(timeoutRaw) && timeoutRaw >= 1000 ? timeoutRaw : DEFAULT_REQUEST_TIMEOUT_MS;
  return {
    siteUrl: normaliseSiteUrl(env.SEO_MCP_SITE_URL || env.SITE_URL),
    siteName: clean(env.SEO_MCP_SITE_NAME, DEFAULT_SITE_NAME),
    targetCountries: parseCountryList(env.SEO_TARGET_COUNTRIES || env.TARGET_COUNTRIES, DEFAULT_TARGET_COUNTRIES),
    aiProvider: parseAiProviderPreference(env.SEO_MCP_AI_PROVIDER),
    groqApiKey: clean(env.GROQ_API_KEY),
    groqModel: clean(env.GROQ_MODEL, DEFAULT_GROQ_MODEL),
    geminiApiKey: clean(env.GEMINI_API_KEY),
    geminiModel: clean(env.GEMINI_MODEL, DEFAULT_GEMINI_MODEL),
    indexNowKey: clean(env.INDEXNOW_KEY),
    requestTimeoutMs: timeout,
    userAgent: clean(env.SEO_MCP_USER_AGENT, DEFAULT_USER_AGENT),
  };
}

/**
 * Pick the AI provider for `europe_content_brief`.
 * - auto: Groq when GROQ_API_KEY is set (free tier), otherwise Gemini when GEMINI_API_KEY is set.
 * - groq / gemini: only that provider; if its key is missing no provider is returned (template fallback),
 *   so a forced choice never silently bills/switches to the other provider.
 */
export function resolveAiProvider(
  config: Pick<SeoMcpConfig, 'aiProvider' | 'groqApiKey' | 'groqModel' | 'geminiApiKey' | 'geminiModel'>,
): AiProviderOptions | null {
  const groq = (): AiProviderOptions | null =>
    config.groqApiKey ? { provider: 'groq', apiKey: config.groqApiKey, model: config.groqModel.trim() || DEFAULT_GROQ_MODEL } : null;
  const gemini = (): AiProviderOptions | null =>
    config.geminiApiKey
      ? { provider: 'gemini', apiKey: config.geminiApiKey, model: config.geminiModel.trim() || DEFAULT_GEMINI_MODEL }
      : null;
  if (config.aiProvider === 'groq') return groq();
  if (config.aiProvider === 'gemini') return gemini();
  return groq() ?? gemini();
}

/** The bearer token that protects the hosted /api/mcp/seo endpoint. */
export function getSeoMcpToken(env: Record<string, string | undefined> = process.env): string {
  return (env.SEO_MCP_TOKEN || '').trim();
}
