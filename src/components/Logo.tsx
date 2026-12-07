import { siteConfig } from "@/config/site";

const TICKET =
  "M7 8h26a5 5 0 0 1 5 5v4.5a2.5 2.5 0 0 0 0 5V27a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5v-4.5a2.5 2.5 0 0 0 0-5V13a5 5 0 0 1 5-5Z";

/** Check ticket with perforated stub. `light` is for dark backgrounds. */
export function LogoMark({
  className = "h-9 w-9",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const body = light ? "#FFFFFF" : "#10243B";
  const check = light ? "#10243B" : "#D5A64B";
  const arrow = light ? "#10243B" : "#FFFFFF";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path fill={body} d={TICKET} />
      <path
        d="M8.5 20.5l4.5 4.5 8.5-9.5"
        fill="none"
        stroke={check}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M27 11v18" stroke="#D5A64B" strokeWidth="1.2" strokeDasharray="2 2" />
      <path
        d="M30 20h4m-2-2.4 2.4 2.4-2.4 2.4"
        fill="none"
        stroke={arrow}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className = "",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark light={light} />
      <span className="font-heading text-[1.4rem] font-extrabold leading-none tracking-tight">
        <span className={light ? "text-white" : "text-navy"}>BookTravel</span>
        <span className={light ? "text-gold" : "text-brand"}>Now</span>
      </span>
      <span className="sr-only">{siteConfig.name}</span>
    </span>
  );
}
