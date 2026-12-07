import type { MetadataRoute } from "next";
import { allRoutes, siteConfig } from "@/config/site";

export const dynamic = "force-static";

const priority: Record<string, number> = {
  "/": 1,
  "/bus-bookings/": 0.9,
  "/how-it-works/": 0.7,
  "/contact-us/": 0.7,
  "/faq/": 0.7,
  "/about-us/": 0.6,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(); // evaluated at build time, i.e. each deploy
  return allRoutes.map((path) => ({
    url: `${siteConfig.domain}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: priority[path] ?? 0.4,
  }));
}
