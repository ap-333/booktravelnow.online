"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { trackCallClick, type CallLocation } from "@/lib/analytics";

/** Text-style phone link that shares the same number, href and tracking as CallButton. */
export function InlineCallLink({
  location = "inline",
  className = "font-semibold text-brand underline underline-offset-3",
}: {
  location?: CallLocation;
  className?: string;
}) {
  const pathname = usePathname();
  return (
    <a
      href={siteConfig.phoneHref}
      onClick={() => trackCallClick(location, pathname ?? "/")}
      className={className}
    >
      {siteConfig.phoneDisplay}
    </a>
  );
}
