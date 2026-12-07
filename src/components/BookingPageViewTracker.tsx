"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackBookingPageView } from "@/lib/analytics";
import { CONSENT_EVENT, getConsent } from "@/lib/consent";

/**
 * Fires `booking_page_view` once per visit to the bus booking landing page:
 * immediately if analytics consent exists, otherwise once consent is granted.
 */
export function BookingPageViewTracker() {
  const pathname = usePathname() ?? "/bus-bookings/";
  useEffect(() => {
    if (getConsent() === "granted") {
      trackBookingPageView(pathname);
      return;
    }
    const onConsent = () => {
      if (getConsent() === "granted") {
        trackBookingPageView(pathname);
        window.removeEventListener(CONSENT_EVENT, onConsent);
      }
    };
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, [pathname]);
  return null;
}
