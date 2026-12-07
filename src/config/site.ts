/**
 * Single source of truth for brand, contact and navigation data.
 * Every phone link, header, footer, metadata block and schema reads from here.
 */
const phoneRaw = "+18887105974";

export const siteConfig = {
  name: "BookTravelNow",
  domain: "https://booktravelnow.online",
  hostname: "booktravelnow.online",
  tagline: "Your Trip. Booked Right.",
  phoneDisplay: "(888) 710-5974",
  phoneRaw,
  phoneInternational: "+1 888 710 5974",
  phoneHref: `tel:${phoneRaw}`,
  parentCompany: "TECH WORLD IT",
  market: "United States",
  primaryService: "Independent Bus Ticket Booking",
  description:
    "BookTravelNow is an independent bus ticket booking service operated by TECH WORLD IT. Call our booking desk for help exploring available intercity bus ticket options.",
  ownershipLine: "BookTravelNow.online is operated by TECH WORLD IT.",
  independenceLine:
    "BookTravelNow is an independent travel booking service and is not the official website or customer support department of any transportation operator unless expressly disclosed.",
  /** Shown on legal pages. Update when policy text is revised. */
  legalLastUpdated: "December 7, 2026",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Bus Bookings", href: "/bus-bookings/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Contact", href: "/contact-us/" },
];

export const footerBookingLinks: NavItem[] = [
  { label: "Bus Ticket Booking", href: "/bus-bookings/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "FAQ", href: "/faq/" },
];

export const footerCompanyLinks: NavItem[] = [
  { label: "About Us", href: "/about-us/" },
  { label: "Contact Us", href: "/contact-us/" },
  { label: "Advertiser Disclosure", href: "/advertiser-disclosure/" },
];

export const footerLegalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" },
  { label: "Cancellation Policy", href: "/cancellation-policy/" },
  { label: "Refund Policy", href: "/refund-policy/" },
];

/** Every indexable route, used by the sitemap and link checks. */
export const allRoutes: string[] = [
  "/",
  "/bus-bookings/",
  "/how-it-works/",
  "/about-us/",
  "/contact-us/",
  "/faq/",
  "/advertiser-disclosure/",
  "/privacy-policy/",
  "/terms-and-conditions/",
  "/cancellation-policy/",
  "/refund-policy/",
];

export const analyticsConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  /** Google Ads tag (public ID). Override with NEXT_PUBLIC_GOOGLE_ADS_ID; set to "off" to disable. */
  adsId:
    (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-18149583653") === "off"
      ? ""
      : (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-18149583653"),
} as const;

/** True when any tag is configured, so the consent banner is needed. */
export const hasAnalytics = !!(
  analyticsConfig.gtmId ||
  analyticsConfig.ga4Id ||
  analyticsConfig.adsId
);
