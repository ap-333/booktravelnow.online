"use client";

import Script from "next/script";
import { analyticsConfig } from "@/config/site";
import { useConsent } from "@/lib/useConsent";

/**
 * Loads Google tags only after the visitor accepts cookies:
 *  - GTM container (NEXT_PUBLIC_GTM_ID), if set
 *  - gtag.js for Google Ads (AW-…) and/or GA4 (G-…), configured together
 * Nothing loads without consent. Scripts are `afterInteractive`, so they never
 * delay or block tel: links.
 */
export function AnalyticsScripts() {
  const granted = useConsent() === "granted";
  if (!granted) return null;

  const { gtmId, ga4Id, adsId } = analyticsConfig;
  const gtagIds = [adsId, ga4Id].filter(Boolean);

  return (
    <>
      {gtmId && (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});(function(w,d,s,l,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}
      {gtagIds.length > 0 && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gtagIds[0]}`}
            strategy="afterInteractive"
          />
          <Script id="gtag" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${gtagIds
              .map((id) => `gtag('config','${id}'${id.startsWith("G-") ? ",{anonymize_ip:true}" : ""});`)
              .join("")}`}
          </Script>
        </>
      )}
    </>
  );
}
