// Paste the Google Analytics Measurement ID here (starts with G-)
export const GA_MEASUREMENT_ID = '';

export const COOKIE_CONSENT_STORAGE_KEY = 'ccl_cookie_consent';

export type CookieConsent = {
  essential: true;
  analytics: boolean;
  updatedAt: string;
};

export type AnalyticsEventName = 'contact_click' | 'contact_form_submit';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

const GA_SCRIPT_ID = 'ccl-ga4-script';
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;

let analyticsEnabled = false;
let gaInitialized = false;

function getValidMeasurementId(): string | null {
  const trimmed = GA_MEASUREMENT_ID.trim();
  if (!trimmed || !GA_ID_PATTERN.test(trimmed)) {
    return null;
  }
  return trimmed;
}

export function readStoredCookieConsent(): CookieConsent | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;
    if (
      parsed &&
      parsed.essential === true &&
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.updatedAt === 'string'
    ) {
      return {
        essential: true,
        analytics: parsed.analytics,
        updatedAt: parsed.updatedAt,
      };
    }
  } catch {
    // Ignore storage access or malformed JSON errors
  }
  return null;
}

export function saveCookieConsent(analytics: boolean): CookieConsent {
  const consent: CookieConsent = {
    essential: true,
    analytics,
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(
      COOKIE_CONSENT_STORAGE_KEY,
      JSON.stringify(consent)
    );
  } catch {
    // Ignore storage access restrictions
  }

  return consent;
}

/**
 * Deletes all browser cookies whose name starts with "_ga" across current and parent domains/paths.
 */
export function deleteGoogleAnalyticsCookies(): void {
  if (typeof document === 'undefined' || !document.cookie) return;

  const cookieEntries = document.cookie.split(';');
  const gaCookieNames = cookieEntries
    .map((entry) => entry.split('=')[0]?.trim() ?? '')
    .filter((name) => name.startsWith('_ga'));

  if (gaCookieNames.length === 0) return;

  const hostname = window.location.hostname;
  const hostParts = hostname.split('.');
  const domainCandidates: Array<string | null> = [null, hostname, `.${hostname}`];

  for (let i = 1; i < hostParts.length - 1; i += 1) {
    const parent = hostParts.slice(i).join('.');
    domainCandidates.push(parent, `.${parent}`);
  }

  const paths = Array.from(new Set(['/', window.location.pathname || '/']));
  const expiry = 'Thu, 01 Jan 1970 00:00:00 GMT';

  for (const name of gaCookieNames) {
    for (const path of paths) {
      for (const domain of domainCandidates) {
        const domainAttr = domain ? `; domain=${domain}` : '';
        document.cookie = `${name}=; expires=${expiry}; max-age=0; path=${path}${domainAttr}; SameSite=Lax`;
      }
    }
  }
}

function ensureGtagFunction(): void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

/**
 * Loads Google Analytics 4 strictly after consent AND only when GA_MEASUREMENT_ID is configured.
 */
export function enableAnalytics(): void {
  analyticsEnabled = true;

  const measurementId = getValidMeasurementId();
  if (!measurementId) {
    // Never load any Google Analytics script while GA_MEASUREMENT_ID is empty
    return;
  }

  window[`ga-disable-${measurementId}`] = false;
  ensureGtagFunction();

  if (!document.getElementById(GA_SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      measurementId
    )}`;
    document.head.appendChild(script);
  }

  if (!gaInitialized) {
    window.gtag?.('js', new Date());
    window.gtag?.('config', measurementId, {
      send_page_view: false,
    });
    gaInitialized = true;
  } else {
    window.gtag?.('consent', 'update', {
      analytics_storage: 'granted',
    });
  }
}

/**
 * Stops Google Analytics tracking and removes any "_ga*" cookies.
 */
export function disableAnalytics(): void {
  analyticsEnabled = false;

  const measurementId = getValidMeasurementId();
  if (measurementId) {
    window[`ga-disable-${measurementId}`] = true;
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
      });
    }
  }

  const existingScript = document.getElementById(GA_SCRIPT_ID);
  if (existingScript) {
    existingScript.remove();
  }

  deleteGoogleAnalyticsCookies();
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  if (!analyticsEnabled) return;
  const measurementId = getValidMeasurementId();
  if (!measurementId || typeof window.gtag !== 'function') return;

  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href,
  });
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string>
): void {
  if (!analyticsEnabled) return;
  const measurementId = getValidMeasurementId();
  if (!measurementId || typeof window.gtag !== 'function') return;

  window.gtag('event', eventName, params ?? {});
}
