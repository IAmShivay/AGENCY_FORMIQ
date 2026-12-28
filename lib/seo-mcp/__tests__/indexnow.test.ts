import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  buildIndexNowPayload,
  describeIndexNowStatus,
  hostFromUrl,
  INDEXNOW_ENDPOINT,
  isValidIndexNowKey,
  originFromUrl,
  submitIndexNow,
} from '../indexnow';

afterEach(() => {
  vi.unstubAllGlobals();
});

const KEY = 'formiq-indexnow-key-2026';

describe('IndexNow payload validation', () => {
  it('validates key format and derives host/origin', () => {
    expect(isValidIndexNowKey(KEY)).toBe(true);
    expect(isValidIndexNowKey('short')).toBe(false);
    expect(isValidIndexNowKey('has_underscore_key')).toBe(false);
    expect(isValidIndexNowKey('x'.repeat(129))).toBe(false);
    expect(hostFromUrl('https://www.formiqstudio.in/')).toBe('www.formiqstudio.in');
    expect(hostFromUrl('formiqstudio.in')).toBe('formiqstudio.in');
    expect(originFromUrl('https://www.formiqstudio.in/blog')).toBe('https://www.formiqstudio.in');
  });

  it('de-duplicates URLs, strips hashes and keeps query strings', () => {
    const payload = buildIndexNowPayload({
      urls: [
        'https://www.formiqstudio.in/shopify',
        'https://www.formiqstudio.in/shopify#pricing',
        'https://www.formiqstudio.in/blog/post?utm_source=x',
        'https://www.formiqstudio.in/blog/post?utm_source=x',
      ],
      host: 'www.formiqstudio.in',
      key: KEY,
      keyLocation: '',
    });
    expect(payload.urlList).toEqual([
      'https://www.formiqstudio.in/shopify',
      'https://www.formiqstudio.in/blog/post?utm_source=x',
    ]);
    expect(payload.keyLocation).toBe(`https://www.formiqstudio.in/${KEY}.txt`);
    expect(payload.host).toBe('www.formiqstudio.in');
    expect(payload.key).toBe(KEY);
  });

  it('rejects invalid input with clear errors', () => {
    const base = { host: 'www.formiqstudio.in', key: KEY, keyLocation: `https://www.formiqstudio.in/${KEY}.txt` };
    expect(() => buildIndexNowPayload({ ...base, urls: [] })).toThrow(/At least one URL/);
    expect(() => buildIndexNowPayload({ ...base, key: 'bad key!', urls: ['https://www.formiqstudio.in/'] })).toThrow(/INDEXNOW_KEY/);
    expect(() => buildIndexNowPayload({ ...base, urls: ['https://www.formiqstudio.in/'] })).not.toThrow();
    expect(() => buildIndexNowPayload({ ...base, urls: ['https://other-site.com/page'] })).toThrow(/does not belong to host/);
    expect(() => buildIndexNowPayload({ ...base, urls: ['not-a-url'] })).toThrow(/not a valid absolute URL/);
    expect(() => buildIndexNowPayload({ ...base, urls: ['ftp://www.formiqstudio.in/file'] })).toThrow(/http or https/);
    expect(() => buildIndexNowPayload({ ...base, keyLocation: 'relative/key.txt', urls: ['https://www.formiqstudio.in/'] })).toThrow(/keyLocation/);
  });

  it('describes API statuses', () => {
    expect(describeIndexNowStatus(200)).toContain('submitted successfully');
    expect(describeIndexNowStatus(202)).toContain('Accepted');
    expect(describeIndexNowStatus(403)).toContain('key is not valid');
    expect(describeIndexNowStatus(429)).toContain('Too many requests');
  });
});

describe('submitIndexNow', () => {
  it('does not call the network in dry-run mode', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const result = await submitIndexNow({
      urls: ['https://www.formiqstudio.in/shopify'],
      siteUrl: 'https://www.formiqstudio.in',
      key: KEY,
      dryRun: true,
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.ok).toBe(true);
    expect(result.dryRun).toBe(true);
    expect(result.status).toBeNull();
    expect(result.payload.keyLocation).toBe(`https://www.formiqstudio.in/${KEY}.txt`);
  });

  it('POSTs the JSON payload to IndexNow and reports success', async () => {
    const fetchMock = vi.fn(async () => new Response('', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const result = await submitIndexNow({
      urls: ['https://www.formiqstudio.in/shopify', 'https://www.formiqstudio.in/shopify'],
      siteUrl: 'https://www.formiqstudio.in/',
      key: KEY,
    });
    expect(result.ok).toBe(true);
    expect(result.status).toBe(200);
    expect(result.submitted).toBe(1);
    expect(result.endpoint).toBe(INDEXNOW_ENDPOINT);
    expect(result.message).toContain('submitted successfully');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(INDEXNOW_ENDPOINT);
    expect(init.method).toBe('POST');
    const sent = JSON.parse(String(init.body));
    expect(sent).toEqual({
      host: 'www.formiqstudio.in',
      key: KEY,
      keyLocation: `https://www.formiqstudio.in/${KEY}.txt`,
      urlList: ['https://www.formiqstudio.in/shopify'],
    });
    expect((init.headers as Record<string, string>)['content-type']).toContain('application/json');
  });

  it('handles 403/422 responses as failures with guidance', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('Key not found', { status: 403 })));
    const result = await submitIndexNow({
      urls: ['https://www.formiqstudio.in/shopify'],
      siteUrl: 'https://www.formiqstudio.in',
      key: KEY,
    });
    expect(result.ok).toBe(false);
    expect(result.status).toBe(403);
    expect(result.message).toContain('key is not valid');
    expect(result.responseBody).toBe('Key not found');
  });

  it('reports network failures without throwing', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new Error('socket hang up'))));
    const result = await submitIndexNow({
      urls: ['https://www.formiqstudio.in/shopify'],
      siteUrl: 'https://www.formiqstudio.in',
      key: KEY,
    });
    expect(result.ok).toBe(false);
    expect(result.status).toBeNull();
    expect(result.message).toContain('IndexNow request failed');
  });
});
