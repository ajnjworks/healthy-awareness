'use client';

export type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;

/**
 * Safely dispatches a custom Google Analytics 4 event when gtag is loaded.
 * Cleanly no-ops when GA is disabled (e.g. local dev without NEXT_PUBLIC_GA_ID).
 */
export function trackAnalyticsEvent(
  eventName: string,
  params?: AnalyticsEventParams
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
  } catch {
    // Non-fatal: never interrupt user interaction for telemetry
  }
}
