import { siteConfig } from "@/config/site";

const abs = (path: string) => `${siteConfig.domain}${path}`;

/** Only verified facts. No address, hours, ratings, reviews or price data. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs("/#organization"),
    name: siteConfig.name,
    url: siteConfig.domain,
    logo: abs("/logo/logo-mark.svg"),
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    telephone: siteConfig.phoneRaw,
    parentOrganization: { "@type": "Organization", name: siteConfig.parentCompany },
    areaServed: { "@type": "Country", name: "United States" },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phoneRaw,
        contactType: "customer service",
        areaServed: "US",
        availableLanguage: "English",
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    url: siteConfig.domain,
    name: siteConfig.name,
    inLanguage: "en-US",
    publisher: { "@id": abs("/#organization") },
  };
}

export function busBookingServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": abs("/bus-bookings/#service"),
    name: "Independent bus ticket booking assistance",
    serviceType: "Bus ticket booking assistance",
    description:
      "Telephone booking assistance for one-way, round-trip and long-distance intercity bus tickets, provided by an independent agency. Availability and pricing are subject to confirmation.",
    provider: { "@id": abs("/#organization") },
    areaServed: { "@type": "Country", name: "United States" },
    url: abs("/bus-bookings/"),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "FAQPage" | "CollectionPage";

/** Page-level node tying each URL to the site and publisher. Verified facts only. */
export function webPageSchema(
  meta: { title: string; description: string; path: string },
  type: PageType = "WebPage",
) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": abs(`${meta.path}#webpage`),
    url: abs(meta.path),
    name: meta.title,
    description: meta.description,
    inLanguage: "en-US",
    isPartOf: { "@id": abs("/#website") },
    about: { "@id": abs("/#organization") },
    primaryImageOfPage: abs("/images/og-default.png"),
  };
}
