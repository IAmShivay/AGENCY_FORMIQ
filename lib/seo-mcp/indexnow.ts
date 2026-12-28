import { fetchText } from './http';

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
export const INDEXNOW_MAX_URLS = 10_000;

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

export interface IndexNowSubmitInput {
  urls: string[];
  siteUrl: string;
  key: string;
  keyLocation?: string;
  endpoint?: string;
  dryRun?: boolean;
  timeoutMs?: number;
  userAgent?: string;
}

export interface IndexNowResult {
  ok: boolean;
  dryRun: boolean;
  status: number | null;
  endpoint: string;
  submitted: number;
  payload: IndexNowPayload;
  message: string;
  responseBody?: string;
}

/** IndexNow keys are 8–128 characters: letters, digits and dashes only. */
export function isValidIndexNowKey(key: string): boolean {
  return /^[A-Za-z0-9-]{8,128}$/.test(key.trim());
}

/** Hostname (with any subdomain) from a site URL, lower-cased. */
export function hostFromUrl(siteUrl: string): string {
  const value = siteUrl.trim();
  try {
    return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`).hostname.toLowerCase();
  } catch {
    return value.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').toLowerCase();
  }
}

export function originFromUrl(siteUrl: string): string {
  const value = siteUrl.trim();
  try {
    return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`).origin;
  } catch {
    return `https://${hostFromUrl(value)}`;
  }
}

/** Validate and de-duplicate URLs for an IndexNow submission. */
export function buildIndexNowPayload(input: { urls: string[]; host: string; key: string; keyLocation: string }): IndexNowPayload {
  const key = input.key.trim();
  if (!isValidIndexNowKey(key)) {
    throw new Error('INDEXNOW_KEY must be 8–128 characters using only letters, numbers and dashes.');
  }
  const host = input.host.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  if (!host) throw new Error('An IndexNow host is required.');

  const seen: Record<string, boolean> = {};
  const urlList: string[] = [];
  for (const raw of input.urls) {
    const value = (raw ?? '').trim();
    if (!value) continue;
    let parsed: URL;
    try {
      parsed = new URL(value);
    } catch {
      throw new Error(`"${value}" is not a valid absolute URL.`);
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error(`"${value}" must use http or https.`);
    }
    if (parsed.hostname.toLowerCase() !== host) {
      throw new Error(`"${value}" does not belong to host ${host}. Submit only URLs from the verified host.`);
    }
    parsed.hash = '';
    const normalised = parsed.toString();
    if (!seen[normalised]) {
      seen[normalised] = true;
      urlList.push(normalised);
    }
  }
  if (!urlList.length) throw new Error('At least one URL is required for IndexNow.');
  if (urlList.length > INDEXNOW_MAX_URLS) {
    throw new Error(`IndexNow accepts at most ${INDEXNOW_MAX_URLS} URLs per request (received ${urlList.length}).`);
  }

  const keyLocation = input.keyLocation.trim() || `https://${host}/${key}.txt`;
  try {
    const location = new URL(keyLocation);
    if (location.protocol !== 'http:' && location.protocol !== 'https:') throw new Error('protocol');
  } catch {
    throw new Error('keyLocation must be an absolute http(s) URL.');
  }

  return { host, key, keyLocation, urlList };
}

export function describeIndexNowStatus(status: number): string {
  switch (status) {
    case 200:
      return 'URLs submitted successfully.';
    case 202:
      return 'Accepted — IndexNow will validate the key asynchronously. Make sure the key file is live at keyLocation.';
    case 400:
      return 'Bad request — the payload format was invalid.';
    case 403:
      return 'Forbidden — the key is not valid. Check that the key file is live at keyLocation and matches INDEXNOW_KEY.';
    case 422:
      return 'Unprocessable entity — URLs do not belong to the host or the key does not match.';
    case 429:
      return 'Too many requests — wait before submitting again.';
    default:
      return `Unexpected HTTP ${status} from IndexNow.`;
  }
}

/**
 * Submit URLs to IndexNow (shared endpoint used by Bing, Yandex, Seznam, Naver…).
 * Never throws for network/HTTP problems — the result object reports them.
 */
export async function submitIndexNow(input: IndexNowSubmitInput): Promise<IndexNowResult> {
  const host = hostFromUrl(input.siteUrl);
  const origin = originFromUrl(input.siteUrl);
  const key = input.key.trim();
  const keyLocation = input.keyLocation || `${origin}/${key}.txt`;
  const endpoint = input.endpoint || INDEXNOW_ENDPOINT;
  const payload = buildIndexNowPayload({ urls: input.urls, host, key, keyLocation });

  if (input.dryRun) {
    return {
      ok: true,
      dryRun: true,
      status: null,
      endpoint,
      submitted: payload.urlList.length,
      payload,
      message: 'Dry run only — nothing was sent. Remove dryRun to submit these URLs to IndexNow.',
    };
  }

  try {
    const response = await fetchText(endpoint, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'content-type': 'application/json; charset=utf-8' },
      accept: 'application/json,text/plain,*/*',
      timeoutMs: input.timeoutMs,
      userAgent: input.userAgent,
    });
    const ok = response.status === 200 || response.status === 202;
    return {
      ok,
      dryRun: false,
      status: response.status,
      endpoint,
      submitted: payload.urlList.length,
      payload,
      message: describeIndexNowStatus(response.status),
      responseBody: response.text ? response.text.slice(0, 300) : undefined,
    };
  } catch (error) {
    return {
      ok: false,
      dryRun: false,
      status: null,
      endpoint,
      submitted: payload.urlList.length,
      payload,
      message: `IndexNow request failed: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}
