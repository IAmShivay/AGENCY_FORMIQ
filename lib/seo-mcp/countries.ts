/**
 * Target markets the SEO MCP can research, write briefs for and add to JSON-LD:
 * 16 European markets plus the US, UAE, India and Australia (markets FormiqStudio serves) — 20 in all.
 * `gl` is the Google country parameter; `searchTerms` are the local modifiers
 * added to seeds when querying autocomplete (country + major business cities).
 */
export type MarketRegion = 'Europe' | 'North America' | 'Middle East' | 'South Asia' | 'Oceania';

export interface MarketCountry {
  code: string;
  name: string;
  adjective: string;
  gl: string;
  currency: string;
  language: string;
  region: MarketRegion;
  searchTerms: string[];
}

export const MARKETS: Record<string, MarketCountry> = {
  // Europe
  GB: { code: 'GB', name: 'United Kingdom', adjective: 'UK', gl: 'gb', currency: 'GBP', language: 'en', region: 'Europe', searchTerms: ['uk', 'london', 'manchester'] },
  IE: { code: 'IE', name: 'Ireland', adjective: 'Irish', gl: 'ie', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['ireland', 'dublin'] },
  DE: { code: 'DE', name: 'Germany', adjective: 'German', gl: 'de', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['germany', 'berlin', 'munich'] },
  NL: { code: 'NL', name: 'Netherlands', adjective: 'Dutch', gl: 'nl', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['netherlands', 'amsterdam'] },
  FR: { code: 'FR', name: 'France', adjective: 'French', gl: 'fr', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['france', 'paris'] },
  SE: { code: 'SE', name: 'Sweden', adjective: 'Swedish', gl: 'se', currency: 'SEK', language: 'en', region: 'Europe', searchTerms: ['sweden', 'stockholm'] },
  DK: { code: 'DK', name: 'Denmark', adjective: 'Danish', gl: 'dk', currency: 'DKK', language: 'en', region: 'Europe', searchTerms: ['denmark', 'copenhagen'] },
  CH: { code: 'CH', name: 'Switzerland', adjective: 'Swiss', gl: 'ch', currency: 'CHF', language: 'en', region: 'Europe', searchTerms: ['switzerland', 'zurich'] },
  BE: { code: 'BE', name: 'Belgium', adjective: 'Belgian', gl: 'be', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['belgium', 'brussels'] },
  AT: { code: 'AT', name: 'Austria', adjective: 'Austrian', gl: 'at', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['austria', 'vienna'] },
  ES: { code: 'ES', name: 'Spain', adjective: 'Spanish', gl: 'es', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['spain', 'madrid', 'barcelona'] },
  IT: { code: 'IT', name: 'Italy', adjective: 'Italian', gl: 'it', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['italy', 'milan'] },
  NO: { code: 'NO', name: 'Norway', adjective: 'Norwegian', gl: 'no', currency: 'NOK', language: 'en', region: 'Europe', searchTerms: ['norway', 'oslo'] },
  FI: { code: 'FI', name: 'Finland', adjective: 'Finnish', gl: 'fi', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['finland', 'helsinki'] },
  PL: { code: 'PL', name: 'Poland', adjective: 'Polish', gl: 'pl', currency: 'PLN', language: 'en', region: 'Europe', searchTerms: ['poland', 'warsaw'] },
  PT: { code: 'PT', name: 'Portugal', adjective: 'Portuguese', gl: 'pt', currency: 'EUR', language: 'en', region: 'Europe', searchTerms: ['portugal', 'lisbon'] },
  // Additional markets outside Europe
  US: { code: 'US', name: 'United States', adjective: 'American', gl: 'us', currency: 'USD', language: 'en', region: 'North America', searchTerms: ['usa', 'new york', 'us', 'america', 'california'] },
  AE: { code: 'AE', name: 'United Arab Emirates', adjective: 'UAE', gl: 'ae', currency: 'AED', language: 'en', region: 'Middle East', searchTerms: ['uae', 'dubai', 'abu dhabi'] },
  IN: { code: 'IN', name: 'India', adjective: 'Indian', gl: 'in', currency: 'INR', language: 'en', region: 'South Asia', searchTerms: ['india', 'mumbai', 'delhi', 'bangalore'] },
  AU: { code: 'AU', name: 'Australia', adjective: 'Australian', gl: 'au', currency: 'AUD', language: 'en', region: 'Oceania', searchTerms: ['australia', 'sydney', 'melbourne'] },
};

const ALIASES: Record<string, string> = {
  UK: 'GB',
  'UNITED KINGDOM': 'GB',
  BRITAIN: 'GB',
  ENGLAND: 'GB',
  IRELAND: 'IE',
  GERMANY: 'DE',
  DEUTSCHLAND: 'DE',
  NETHERLANDS: 'NL',
  HOLLAND: 'NL',
  FRANCE: 'FR',
  SWEDEN: 'SE',
  DENMARK: 'DK',
  SWITZERLAND: 'CH',
  BELGIUM: 'BE',
  AUSTRIA: 'AT',
  SPAIN: 'ES',
  ITALY: 'IT',
  NORWAY: 'NO',
  FINLAND: 'FI',
  POLAND: 'PL',
  PORTUGAL: 'PT',
  USA: 'US',
  'UNITED STATES': 'US',
  'UNITED STATES OF AMERICA': 'US',
  AMERICA: 'US',
  UAE: 'AE',
  'UNITED ARAB EMIRATES': 'AE',
  EMIRATES: 'AE',
  INDIA: 'IN',
  BHARAT: 'IN',
  AU: 'AU',
  AUSTRALIA: 'AU',
};

/** Resolve a user-supplied code or name (uk, USA, UAE, Germany…) to a MarketCountry. */
export function resolveCountry(input: string): MarketCountry | null {
  const key = input.trim().toUpperCase();
  if (!key) return null;
  if (MARKETS[key]) return MARKETS[key];
  const aliased = ALIASES[key];
  if (aliased) return MARKETS[aliased] ?? null;
  return null;
}

/** Resolve a list of codes/names; falls back to the configured default list. */
export function resolveCountries(inputs: string[] | undefined, fallback: string[]): { countries: MarketCountry[]; unknown: string[] } {
  const source = inputs && inputs.length ? inputs : fallback;
  const countries: MarketCountry[] = [];
  const unknown: string[] = [];
  const seen: Record<string, boolean> = {};
  for (const raw of source) {
    const country = resolveCountry(raw);
    if (!country) {
      if (raw.trim()) unknown.push(raw);
      continue;
    }
    if (!seen[country.code]) {
      seen[country.code] = true;
      countries.push(country);
    }
  }
  return { countries, unknown };
}
