"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_EVENT, getConsent, type ConsentState } from "@/lib/consent";

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  return () => window.removeEventListener(CONSENT_EVENT, cb);
}

/** Returns "unknown" during server render / hydration, then the stored choice. */
export function useConsent(): ConsentState | "unknown" {
  return useSyncExternalStore<ConsentState | "unknown">(subscribe, getConsent, () => "unknown");
}
