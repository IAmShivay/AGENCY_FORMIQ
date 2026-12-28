import { resolveCountries, type MarketCountry } from './countries';
import { mapWithConcurrency } from './crawl';
import { fetchText } from './http';

export type KeywordIntent = 'transactional' | 'commercial' | 'informational' | 'other';

export interface KeywordIdea {
  keyword: string;
  country: string;
  countryName: string;
  source: 'autocomplete' | 'pattern';
  intent: KeywordIntent;
  /** True when the query mentions the target country/city or came from a country-qualified seed. */
  local: boolean;
}

export type SuggestFetcher = (url: string) => Promise<string>;

/** Parse Google's suggest JSON (`[query, [suggestions...], ...]`). */
export function parseSuggestResponse(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const suggestions = parsed[1];
    if (!Array.isArray(suggestions)) return [];
    return suggestions.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
  } catch {
    return [];
  }
}

export function classifyIntent(keyword: string): KeywordIntent {
  const text = keyword.toLowerCase();
  if (/\b(hire|book|contact|get started|get a quote|quote|request|buy|order|sign up|enquiry|enquire)\b/.test(text)) return 'transactional';
  if (/\b(best|top|agency|agencies|company|companies|service|services|pricing|price|cost|costs|cheap|affordable|budget|near me|freelance|freelancer|consultant|firm|partner|vs|compare|alternative|alternatives)\b/.test(text)) return 'commercial';
  if (/\b(how|what|why|guide|tips|ideas|examples|benefits|meaning|checklist|mistakes|trends|statistics|tutorial|learn)\b/.test(text)) return 'informational';
  return 'other';
}

/** Seed queries for a topic in one country: base + country/city qualified variants. */
export function buildSeedVariants(seed: string, country: MarketCountry): string[] {
  const base = seed.trim();
  const variants: string[] = [base];
  const terms: string[] = [];
  for (const term of country.searchTerms) {
    if (term && variants.indexOf(`${base} ${term}`) === -1) terms.push(term);
  }
  for (const term of terms.slice(0, 2)) variants.push(`${base} ${term}`);
  const forCountry = `${base} for ${country.adjective.toLowerCase()} businesses`;
  variants.push(forCountry);
  return variants;
}

export function suggestUrl(term: string, country: MarketCountry, hl = 'en'): string {
  const params = new URLSearchParams({ client: 'firefox', hl, gl: country.gl, q: term });
  return `https://suggestqueries.google.com/complete/search?${params.toString()}`;
}

/** Does a keyword mention the target market (country name, adjective, city) or Europe? */
export function isLocalizedKeyword(keyword: string, country: MarketCountry): boolean {
  const haystack = ` ${keyword.toLowerCase()} `;
  const terms = [country.name, country.adjective].concat(country.searchTerms);
  for (const term of terms) {
    const needle = term.trim().toLowerCase();
    if (!needle) continue;
    const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`).test(haystack)) return true;
  }
  return /\b(europe|european)\b/.test(haystack);
}

export interface KeywordResearchInput {
  seeds: string[];
  countryCodes?: string[];
  fallbackCountryCodes: string[];
  maxKeywords?: number;
  timeoutMs?: number;
  userAgent?: string;
}

export interface KeywordResearchResult {
  countries: string[];
  unknownCountries: string[];
  ideas: KeywordIdea[];
  byCountry: Array<{ country: string; countryName: string; count: number }>;
  byIntent: Array<{ intent: KeywordIntent; count: number }>;
  failedRequests: number;
}

/** Live Google autocomplete research across several target markets (European markets, US, UAE). */
export async function researchEuropeKeywords(input: KeywordResearchInput): Promise<KeywordResearchResult> {
  const { countries, unknown } = resolveCountries(input.countryCodes, input.fallbackCountryCodes);
  const seeds = input.seeds.map((seed) => seed.trim()).filter(Boolean).slice(0, 8);
  const maxKeywords = Math.max(10, Math.min(input.maxKeywords ?? 120, 300));

  interface Task {
    term: string;
    country: MarketCountry;
    source: 'autocomplete' | 'pattern';
    local: boolean;
  }
  const tasks: Task[] = [];
  for (const country of countries) {
    for (const seed of seeds) {
      for (const variant of buildSeedVariants(seed, country)) {
        const local = variant !== seed;
        tasks.push({ term: variant, country, source: 'pattern', local });
        tasks.push({ term: variant, country, source: 'autocomplete', local });
      }
    }
  }

  let failedRequests = 0;
  const rawResults = await mapWithConcurrency(tasks, 5, async (task) => {
    if (task.source === 'pattern') return { task, suggestions: [task.term] };
    try {
      const response = await fetchText(suggestUrl(task.term, task.country), {
        timeoutMs: input.timeoutMs ?? 8000,
        userAgent: input.userAgent,
        accept: 'application/json,text/plain,*/*',
      });
      if (!response.ok) {
        failedRequests += 1;
        return { task, suggestions: [] as string[] };
      }
      return { task, suggestions: parseSuggestResponse(response.text) };
    } catch {
      failedRequests += 1;
      return { task, suggestions: [] as string[] };
    }
  });

  const seen: Record<string, boolean> = {};
  const ideas: KeywordIdea[] = [];
  // Autocomplete results first so they win dedupe over plain pattern seeds.
  const ordered = rawResults.slice().sort((a, b) => (a.task.source === 'autocomplete' ? -1 : 1) - (b.task.source === 'autocomplete' ? -1 : 1));
  for (const entry of ordered) {
    for (const suggestion of entry.suggestions) {
      const keyword = suggestion.replace(/\s+/g, ' ').trim();
      if (!keyword) continue;
      const key = `${entry.task.country.code}|${keyword.toLowerCase()}`;
      if (seen[key]) continue;
      seen[key] = true;
      ideas.push({
        keyword,
        country: entry.task.country.code,
        countryName: entry.task.country.name,
        source: entry.task.source,
        intent: classifyIntent(keyword),
        local: entry.task.local || isLocalizedKeyword(keyword, entry.task.country),
      });
    }
  }

  const trimmed = ideas.slice(0, maxKeywords);
  const byCountryMap: Record<string, { country: string; countryName: string; count: number }> = {};
  const byIntentMap: Record<string, number> = {};
  for (const idea of trimmed) {
    if (!byCountryMap[idea.country]) byCountryMap[idea.country] = { country: idea.country, countryName: idea.countryName, count: 0 };
    byCountryMap[idea.country].count += 1;
    byIntentMap[idea.intent] = (byIntentMap[idea.intent] ?? 0) + 1;
  }

  return {
    countries: countries.map((country) => country.code),
    unknownCountries: unknown,
    ideas: trimmed,
    byCountry: countries.map((country) => byCountryMap[country.code] ?? { country: country.code, countryName: country.name, count: 0 }),
    byIntent: (['commercial', 'transactional', 'informational', 'other'] as KeywordIntent[]).map((intent) => ({ intent, count: byIntentMap[intent] ?? 0 })),
    failedRequests,
  };
}
