"use client";

import Script from "next/script";
import { analyticsConfig } from "@/config/site";
import { useConsent } from "@/lib/useConsent";

/**
 * Loads GTM (preferred) or GA4 directly, only after the visitor accepts.
 * IDs come from NEXT_PUBLIC_GTM_ID / NEXT_PUBLIC_GA4_ID. Nothing is loaded
 * when they are unset or when consent is not granted.
 * Scripts are `afterInteractive`, so they never delay or block tel: links.
 */
export function AnalyticsScripts() {
  const granted = useConsent() === "granted";

  if (!granted) return null;

  const { gtmId, ga4Id } = analyticsConfig;

  if (gtmId) {
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});(function(w,d,s,l,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
      </Script>
    );
  }

  if (ga4Id) {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4Id}',{anonymize_ip:true});`}
        </Script>
      </>
    );
  }

  return null;
}
