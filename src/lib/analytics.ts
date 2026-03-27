"use client";

type EventParams = Record<string, string | number | boolean | undefined>;
type ConsentValue = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    grantAnalyticsConsent?: () => void;
    denyAnalyticsConsent?: () => void;
  }
}

export const CONSENT_KEY = "analytics_consent";

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

export function isAnalyticsEnabled() {
  return Boolean(GA_MEASUREMENT_ID);
}

function getGtag() {
  if (typeof window === "undefined" || !isAnalyticsEnabled()) return null;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
  }

  return window.gtag;
}

export function trackPageView(path: string) {
  const gtag = getGtag();
  if (!gtag) return;

  gtag("event", "page_view", {
    page_path: path,
    page_location: `${window.location.origin}${path}`,
    page_title: document.title,
  });
}

export function trackEvent(eventName: string, params?: EventParams) {
  const gtag = getGtag();
  if (!gtag) return;
  gtag("event", eventName, params ?? {});
}

export function getStoredAnalyticsConsent() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(CONSENT_KEY);
}

export function setStoredAnalyticsConsent(value: ConsentValue) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_KEY, value);
}

export function updateAnalyticsConsent(value: ConsentValue) {
  setStoredAnalyticsConsent(value);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("analytics-consent-changed", { detail: value }));
  }
  const gtag = getGtag();
  if (!gtag) return;
  gtag("consent", "update", {
    analytics_storage: value,
  });
}

export function grantAnalyticsConsent() {
  updateAnalyticsConsent("granted");
}

export function denyAnalyticsConsent() {
  updateAnalyticsConsent("denied");
}
