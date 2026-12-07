"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { trackCallClick, type CallLocation } from "@/lib/analytics";

type Props = {
  location: CallLocation;
  /** Visible label. Defaults to the display phone number. */
  label?: string;
  variant?: "gold" | "navy" | "outline-light" | "outline-dark";
  size?: "md" | "lg" | "xl";
  fullWidth?: boolean;
  className?: string;
  /** Adds extra context for screen readers without changing visible text. */
  ariaLabel?: string;
};

const variants = {
  gold: "bg-gold text-navy hover:bg-gold-dark border-transparent",
  navy: "bg-navy text-white hover:bg-navy-deep border-transparent",
  "outline-light": "border-white/60 text-white hover:bg-white/10",
  "outline-dark": "border-navy text-navy hover:bg-navy hover:text-white",
} as const;

const sizes = {
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-6 text-base",
  xl: "min-h-14 px-5 text-base sm:px-8 sm:text-lg",
} as const;

/**
 * Every phone CTA on the site renders through this component so the number,
 * the tel: link and the tracking behavior stay identical everywhere.
 * Tracking never blocks the link: no preventDefault, errors are swallowed.
 */
export function CallButton({
  location,
  label,
  variant = "gold",
  size = "lg",
  fullWidth = false,
  className = "",
  ariaLabel,
}: Props) {
  const pathname = usePathname();
  return (
    <a
      href={siteConfig.phoneHref}
      onClick={() => trackCallClick(location, pathname ?? "/")}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center gap-2.5 rounded-lg text-center sm:whitespace-nowrap border-2 font-semibold uppercase tracking-wide transition-colors ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <Phone className="h-[1.1em] w-[1.1em] shrink-0" aria-hidden="true" />
      <span>{label ?? siteConfig.phoneDisplay}</span>
    </a>
  );
}
