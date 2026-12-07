import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 ${narrow ? "max-w-3xl" : "max-w-6xl"} ${className}`}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  tone = "white",
  id,
  labelledBy,
  className = "",
}: {
  children: ReactNode;
  tone?: "white" | "soft" | "navy";
  id?: string;
  labelledBy?: string;
  className?: string;
}) {
  const tones = {
    white: "bg-white",
    soft: "bg-soft",
    navy: "bg-navy text-white on-dark",
  } as const;
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-16 sm:py-20 lg:py-24 ${tones[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  number,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Optional editorial section number, e.g. "01". */
  number?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {(eyebrow || number) && (
        <p
          className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] ${
            align === "center" ? "justify-center" : ""
          } ${dark ? "text-gold" : "text-brand"}`}
        >
          {number && (
            <span className="font-heading text-sm tracking-normal" aria-hidden="true">
              {number}
            </span>
          )}
          <span aria-hidden="true" className={`h-px w-10 ${dark ? "bg-gold" : "bg-brand"}`} />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`mt-4 font-heading text-3xl font-extrabold leading-[1.08] sm:text-5xl ${dark ? "text-white" : "text-navy"}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/80" : "text-ink/80"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
