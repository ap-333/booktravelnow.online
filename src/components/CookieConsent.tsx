"use client";

import Link from "next/link";
import { setConsent, resetConsent } from "@/lib/consent";
import { useConsent } from "@/lib/useConsent";
import { analyticsConfig } from "@/config/site";

/**
 * Compact, non-blocking consent banner. Only rendered when a measurement ID is
 * configured; with no analytics there is nothing to consent to.
 * Sits above the mobile call bar so the phone CTA is never covered.
 */
export function CookieConsent() {
  const choice = useConsent();

  if (!analyticsConfig.gtmId && !analyticsConfig.ga4Id) return null;
  if (choice !== null) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 z-40 mx-auto max-w-xl rounded-xl border border-line bg-white p-4 shadow-lg md:inset-x-auto md:bottom-5 md:left-5 md:mx-0"
      style={{ bottom: "calc(5.25rem + env(safe-area-inset-bottom))" }}
    >
      <p className="text-sm leading-relaxed text-ink">
        We use analytics and advertising cookies to measure how visitors find
        and use this site. They are off unless you accept. See our{" "}
        <Link href="/privacy-policy/" className="font-medium text-brand underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setConsent("granted")}
          className="min-h-11 rounded-lg bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-deep"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => setConsent("denied")}
          className="min-h-11 rounded-lg border-2 border-navy px-4 text-sm font-semibold text-navy hover:bg-soft"
        >
          Decline
        </button>
      </div>
    </div>
  );
}

/** Footer link so visitors can change their mind later. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  if (!analyticsConfig.gtmId && !analyticsConfig.ga4Id) return null;
  return (
    <button type="button" onClick={resetConsent} className={className}>
      Cookie Preferences
    </button>
  );
}
