import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const OG_IMAGE = {
  url: "/images/og-default.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: ${siteConfig.tagline}`,
};

type PageMeta = {
  /** Full browser title, including the brand suffix. */
  title: string;
  description: string;
  /** Route path with leading and trailing slash, e.g. "/faq/". */
  path: string;
};

export function buildMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_US",
      title,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
