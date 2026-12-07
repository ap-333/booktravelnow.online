"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { analyticsConfig } from "@/config/site";
import { useConsent } from "@/lib/useConsent";

// The card is a separate chunk, fetched only when a trigger fires.
const CallPopupCard = dynamic(() => import("@/components/CallPopupCard"), { ssr: false });

const STORAGE_KEY = "btn_call_popup_dismissed";
const DELAY_MS = 15000; // show after 15 seconds on site
const PAUSE_MS = 2000; // or after the visitor scrolls, then pauses this long
const MIN_SCROLL_DEPTH = 0.15;

// Policy and contact pages: the visitor is already reading about or finding the number.
const SUPPRESSED = [
  "/contact-us/",
  "/privacy-policy/",
  "/terms-and-conditions/",
  "/cancellation-policy/",
  "/refund-policy/",
  "/advertiser-disclosure/",
];

function wasDismissed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Lazy call-to-action pop-up. Appears once per session, either 15 seconds after
 * load or when the visitor scrolls and then pauses, whichever happens first.
 * Waits for the cookie banner to be answered so the two never overlap.
 */
export function CallPopup() {
  const pathname = usePathname() ?? "/";
  const consent = useConsent();
  const [triggered, setTriggered] = useState(false);
  const [closed, setClosed] = useState(false);

  const suppressed = SUPPRESSED.includes(pathname);
  const bannerOpen = (!!analyticsConfig.gtmId || !!analyticsConfig.ga4Id) && consent === null;

  useEffect(() => {
    if (triggered || suppressed || wasDismissed()) return;

    let idle: ReturnType<typeof setTimeout> | undefined;
    const fire = () => setTriggered(true);
    const timer = setTimeout(fire, DELAY_MS);

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0 || window.scrollY / max < MIN_SCROLL_DEPTH) return;
      clearTimeout(idle);
      idle = setTimeout(fire, PAUSE_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
    };
  }, [triggered, suppressed]);

  const close = useCallback(() => {
    setClosed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* private mode: just close for this page view */
    }
  }, []);

  const open = triggered && !closed && !suppressed && !bannerOpen;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;
  return <CallPopupCard onClose={close} onCall={close} />;
}
