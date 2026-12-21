export type AnalyticsEventName =
  | 'page_view'
  | 'cta_click'
  | 'contact_form_start'
  | 'contact_form_submit'
  | 'contact_form_success'
  | 'contact_form_error'
  | 'rfp_form_start'
  | 'rfp_form_submit'
  | 'rfp_form_success'
  | 'rfp_form_error'
  | 'service_page_view'
  | 'industry_page_view';

type AnalyticsEventParameters = Record<string, string | number | boolean>;

const CONSENT_KEY = 'tav_analytics_consent';
const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();
let initialized = false;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getAnalyticsConsent(): 'granted' | 'denied' | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(consent: 'granted' | 'denied'): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, consent);
  } catch {
    return;
  }

  if (consent === 'denied') {
    window.dataLayer = [];
    window.gtag = undefined;
    initialized = false;
    document
      .querySelectorAll<HTMLScriptElement>('script[data-tav-analytics="true"]')
      .forEach((script) => script.remove());
    document.cookie
      .split(';')
      .map((cookie) => cookie.trim().split('=')[0])
      .filter((name) => /^_ga(?:$|_)/.test(name) || /^_gid$/.test(name) || /^_gat/.test(name))
      .forEach((name) => {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
      });
    return;
  }

  initializeAnalytics();
}

export function initializeAnalytics(): void {
  if (initialized || getAnalyticsConsent() !== 'granted' || !GA_ID) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || ((...args: unknown[]) => window.dataLayer?.push(args));
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  script.dataset.tavAnalytics = 'true';
  document.head.appendChild(script);
  initialized = true;
}

export function trackAnalyticsEvent(
  name: AnalyticsEventName,
  parameters: AnalyticsEventParameters = {}
): void {
  if (getAnalyticsConsent() !== 'granted' || !GA_ID || !initialized) return;
  window.gtag?.('event', name, parameters);
}
