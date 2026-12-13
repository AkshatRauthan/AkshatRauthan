import { track as vercelTrack } from '@vercel/analytics';

export type AnalyticsProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    umami?: {
      track: (eventName?: string, eventData?: AnalyticsProps) => void;
    };
  }
}

const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();
const UMAMI_WEBSITE_ID = (import.meta.env.VITE_UMAMI_WEBSITE_ID as string | undefined)?.trim();
const UMAMI_SCRIPT_URL =
  (import.meta.env.VITE_UMAMI_SCRIPT_URL as string | undefined)?.trim() ||
  'https://cloud.umami.is/script.js';

let initialized = false;
const viewedSections = new Set<string>();

function isConfigured(value: string | undefined): value is string {
  return Boolean(value && !value.startsWith('YOUR_') && value !== 'G-XXXXXXXXXX');
}

function injectScript(src: string, attributes: Record<string, string> = {}): void {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  for (const [key, val] of Object.entries(attributes)) {
    script.setAttribute(key, val);
  }
  document.head.appendChild(script);
}

/**
 * Initializes configured traffic providers (GA4, Umami) and records initial
 * referrer / UTM attribution once per page load.
 */
export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  if (isConfigured(GA_MEASUREMENT_ID)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // gtag.js requires the native Arguments object rather than a plain Array
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      send_page_view: false,
      anonymize_ip: true,
    });
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`);
  }

  if (isConfigured(UMAMI_WEBSITE_ID)) {
    injectScript(UMAMI_SCRIPT_URL, {
      'data-website-id': UMAMI_WEBSITE_ID,
    });
  }

  trackTrafficAttribution();
}

function trackTrafficAttribution(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const props: AnalyticsProps = {};

    const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
    for (const key of utmKeys) {
      const value = params.get(key);
      if (value) props[key] = value;
    }

    if (document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        if (refUrl.hostname !== window.location.hostname) {
          props.referrer_host = refUrl.hostname;
        }
      } catch {
        props.referrer_host = document.referrer;
      }
    }

    if (Object.keys(props).length > 0) {
      trackEvent('traffic_source', props);
    }
  } catch {
    // Never let analytics break page rendering
  }
}

/**
 * Tracks SPA route transitions across configured analytics providers.
 */
export function trackPageView(path: string, title?: string): void {
  if (typeof window === 'undefined') return;

  if (isConfigured(GA_MEASUREMENT_ID) && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_location: window.location.href,
      page_title: title ?? document.title,
    });
  }
}

/**
 * Sends a custom event to Vercel Analytics, GA4, and Umami when configured.
 */
export function trackEvent(name: string, props?: AnalyticsProps): void {
  try {
    vercelTrack(name, props);
  } catch {
    // Ignore Vercel Analytics errors in local dev or ad-blocked environments
  }

  if (typeof window === 'undefined') return;

  try {
    if (isConfigured(GA_MEASUREMENT_ID) && window.gtag) {
      window.gtag('event', name, props ?? {});
    }
  } catch {
    // Ignore GA4 errors
  }

  try {
    if (isConfigured(UMAMI_WEBSITE_ID) && window.umami?.track) {
      window.umami.track(name, props);
    }
  } catch {
    // Ignore Umami errors
  }
}

/**
 * Observes portfolio sections and fires a single `section_view` event per
 * section per session when it enters the viewport.
 */
export function observeSectionViews(sectionIds: string[]): () => void {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.id;
        if (!id || viewedSections.has(id)) continue;
        viewedSections.add(id);
        trackEvent('section_view', { section: id });
      }
    },
    { threshold: 0.35 }
  );

  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  }

  return () => observer.disconnect();
}
