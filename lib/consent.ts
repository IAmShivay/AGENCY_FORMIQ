import {
  CONSENT_CHANGED_EVENT,
  CONSENT_STATUS,
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
  GA4_MEASUREMENT_ID,
  GA4_SCRIPT_URL,
  META_PIXEL_ID,
  META_PIXEL_SCRIPT_URL,
  OPEN_COOKIE_SETTINGS_EVENT,
  type ConsentStatus,
} from '@/lib/tracking-config';

type StoredConsent = { version: number; status: ConsentStatus; updatedAt: string };

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: unknown;
  loaded?: boolean;
  version?: string;
};

type GtagFn = (...args: unknown[]) => void;

type TrackingWindow = Window & {
  fbq?: FbqFn;
  _fbq?: FbqFn;
  dataLayer?: unknown[];
  gtag?: GtagFn;
  __formiqGa4Loaded?: boolean;
};

const isBrowser = () => typeof window !== 'undefined';

export const getStoredConsent = (): ConsentStatus | null => {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (parsed.version !== CONSENT_VERSION) return null;
    if (parsed.status === CONSENT_STATUS.GRANTED || parsed.status === CONSENT_STATUS.DENIED) {
      return parsed.status;
    }
    return null;
  } catch {
    return null;
  }
};

export const hasTrackingConsent = () => getStoredConsent() === CONSENT_STATUS.GRANTED;

const storeConsent = (status: ConsentStatus) => {
  try {
    const value: StoredConsent = { version: CONSENT_VERSION, status, updatedAt: new Date().toISOString() };
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(value));
  } catch {
  }
};

export const loadMetaPixel = () => {
  if (!isBrowser()) return;
  const w = window as TrackingWindow;
  if (w.fbq) {
    w.fbq('consent', 'grant');
    return;
  }

  const fbq: FbqFn = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue!.push(args);
  } as FbqFn;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  w.fbq = fbq;
  if (!w._fbq) w._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = META_PIXEL_SCRIPT_URL;
  document.head.appendChild(script);

  fbq('consent', 'grant');
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
};

const revokeMetaPixel = () => {
  const w = window as TrackingWindow;
  if (typeof w.fbq === 'function') w.fbq('consent', 'revoke');
};

// Google Analytics 4 is only injected after cookie consent, matching the banner's
// "Nothing loads until you say so". GA4's enhanced measurement tracks SPA history
// changes, so Next.js client-side navigations count as page views.
export const loadGa4 = () => {
  if (!isBrowser()) return;
  const w = window as TrackingWindow;
  if (w.__formiqGa4Loaded) return;
  w.__formiqGa4Loaded = true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    w.dataLayer!.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', GA4_MEASUREMENT_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `${GA4_SCRIPT_URL}?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
  document.head.appendChild(script);
};

export const applyConsent = (status: ConsentStatus) => {
  if (!isBrowser()) return;
  if (status === CONSENT_STATUS.GRANTED) {
    loadMetaPixel();
    loadGa4();
  } else {
    revokeMetaPixel();
  }
};

export const setConsent = (status: ConsentStatus) => {
  if (!isBrowser()) return;
  storeConsent(status);
  applyConsent(status);
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: { status } }));
};

export const openCookieSettings = () => {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
};
