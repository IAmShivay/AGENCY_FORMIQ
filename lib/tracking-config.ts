export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '28091008350601343';

export const META_PIXEL_SCRIPT_URL = 'https://connect.facebook.net/en_US/fbevents.js';

// Google Analytics 4 measurement ID. GA4 loads only after cookie consent,
// alongside the Meta Pixel (no Tag Manager container is loaded on the site).
export const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || 'G-7QJXG87BFG';
export const GA4_SCRIPT_URL = 'https://www.googletagmanager.com/gtag/js';

// Bump CONSENT_VERSION whenever the set of trackers or the banner copy changes
// materially; stored choices with an older version are ignored and the banner shows again.
// v2: Google Analytics 4 added alongside the Meta Pixel.
export const CONSENT_VERSION = 2;
export const CONSENT_STORAGE_KEY = 'formiq-cookie-consent';

export const CONSENT_STATUS = {
  GRANTED: 'granted',
  DENIED: 'denied',
} as const;

export type ConsentStatus = (typeof CONSENT_STATUS)[keyof typeof CONSENT_STATUS];

export const OPEN_COOKIE_SETTINGS_EVENT = 'open-cookie-settings';
export const CONSENT_CHANGED_EVENT = 'cookie-consent-changed';

export const PRIVACY_POLICY_PATH = '/privacy';
