import { getConsent } from "@/lib/consent";

/**
 * Centralized analytics layer.
 *
 * - Events are pushed to `window.dataLayer` (read by GTM and/or gtag).
 * - Nothing is pushed unless the visitor has granted analytics consent.
 * - Payloads never contain personal data: no names, phone numbers, emails,
 *   dates of travel or free text. Only a fixed click location label.
 * - A click-to-call is NOT a completed booking. Completed bookings must be
 *   imported separately (CRM / offline conversion upload).
 */

export type CallLocation =
  | "header"
  | "hero"
  | "mobile"
  | "footer"
  | "cta_band"
  | "service_card"
  | "page_hero"
  | "contact"
  | "inline"
  | "popup";

export type AnalyticsEventName =
  | "click_to_call"
  | "hero_call_click"
  | "mobile_call_click"
  | "footer_call_click"
  | "booking_page_view"
  | "contact_form_submit";

type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(name: AnalyticsEventName, params: Params = {}) {
  if (typeof window === "undefined") return;
  if (getConsent() !== "granted") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
  } catch {
    /* analytics must never break navigation or tel: links */
  }
}

const specificEvent: Partial<Record<CallLocation, AnalyticsEventName>> = {
  hero: "hero_call_click",
  mobile: "mobile_call_click",
  footer: "footer_call_click",
};

/**
 * Fires `click_to_call` for every call link (use this as the Google Ads
 * call-intent conversion trigger) plus a location-specific event where one exists.
 */
export function trackCallClick(location: CallLocation, pagePath: string) {
  const params: Params = { click_location: location, page_path: pagePath };
  trackEvent("click_to_call", params);
  const specific = specificEvent[location];
  if (specific) trackEvent(specific, params);
}

export function trackBookingPageView(pagePath: string) {
  trackEvent("booking_page_view", { page_path: pagePath });
}
