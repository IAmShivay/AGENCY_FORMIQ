import { DEFAULT_REQUEST_TIMEOUT_MS, DEFAULT_USER_AGENT } from './config';

export interface FetchTextOptions {
  timeoutMs?: number;
  headers?: Record<string, string>;
  accept?: string;
  userAgent?: string;
  method?: string;
  body?: string;
}

export interface TextResponse {
  requestedUrl: string;
  finalUrl: string;
  status: number;
  ok: boolean;
  contentType: string;
  text: string;
  bytes: number;
  elapsedMs: number;
}

export class HttpRequestError extends Error {
  readonly url: string;
  readonly status?: number;

  constructor(message: string, url: string, status?: number) {
    super(message);
    this.name = 'HttpRequestError';
    this.url = url;
    this.status = status;
  }
}

/** fetch() with a hard timeout, friendly UA and no Next.js caching. */
export async function fetchText(url: string, options: FetchTextOptions = {}): Promise<TextResponse> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const startedAt = Date.now();

  try {
    const response = await fetch(url, {
      method: options.method ?? 'GET',
      body: options.body,
      redirect: 'follow',
      signal: controller.signal,
      cache: 'no-store',
      headers: {
        'user-agent': options.userAgent ?? DEFAULT_USER_AGENT,
        accept: options.accept ?? 'text/html,application/xhtml+xml,application/xml;q=0.9,text/plain;q=0.8,*/*;q=0.5',
        'accept-language': 'en-GB,en;q=0.9',
        ...(options.headers ?? {}),
      },
    });
    const text = await response.text();
    return {
      requestedUrl: url,
      finalUrl: response.url || url,
      status: response.status,
      ok: response.ok,
      contentType: response.headers.get('content-type') ?? '',
      text,
      bytes: Buffer.byteLength(text, 'utf8'),
      elapsedMs: Date.now() - startedAt,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const aborted = /abort/i.test(message);
    throw new HttpRequestError(
      aborted ? `Request timed out after ${timeoutMs}ms` : `Request failed: ${message}`,
      url,
    );
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchJson<T>(url: string, options: FetchTextOptions = {}): Promise<T> {
  const response = await fetchText(url, {
    ...options,
    accept: options.accept ?? 'application/json,text/plain,*/*',
  });
  try {
    return JSON.parse(response.text) as T;
  } catch {
    throw new HttpRequestError('Response was not valid JSON', url, response.status);
  }
}

/** Collapse whitespace and trim. */
export const cleanText = (value: string | null | undefined): string =>
  (value ?? '').replace(/\s+/g, ' ').trim();

/** Hostname without a leading www., lower-cased. */
export function hostKey(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./i, '').toLowerCase();
  } catch {
    return '';
  }
}

/** Join a site base and path without double slashes. */
export function joinUrl(base: string, pathOrUrl: string): string {
  const value = (pathOrUrl ?? '').trim();
  if (/^https?:\/\//i.test(value)) return value;
  const baseClean = base.replace(/\/+$/, '');
  if (!value) return baseClean;
  return `${baseClean}/${value.replace(/^\/+/, '')}`;
}

/** Compare two URLs ignoring protocol, www., trailing slash, hash and query. */
export function sameUrlLoose(a: string, b: string): boolean {
  try {
    const ua = new URL(a);
    const ub = new URL(b);
    const hostA = ua.hostname.replace(/^www\./i, '').toLowerCase();
    const hostB = ub.hostname.replace(/^www\./i, '').toLowerCase();
    const pathA = ua.pathname.replace(/\/+$/, '') || '/';
    const pathB = ub.pathname.replace(/\/+$/, '') || '/';
    return hostA === hostB && pathA === pathB;
  } catch {
    return a === b;
  }
}
