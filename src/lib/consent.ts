export type ConsentState = "granted" | "denied" | null;

const KEY = "btn_consent_v1";
export const CONSENT_EVENT = "btn:consent-change";

export function getConsent(): ConsentState {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Exclude<ConsentState, null>) {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* storage unavailable: choice applies for this page view only */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export function resetConsent() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: null }));
}
