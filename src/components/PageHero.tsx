import type { ReactNode } from "react";
import { Container } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import { PhotoBackdrop } from "@/components/PhotoBackdrop";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  trail: { name: string; path: string }[];
  showCall?: boolean;
  callLabel?: string;
  /** Full-bleed magazine-style cover photo behind the header. */
  image?: { src: string; position?: string; overlay?: number };
  children?: ReactNode;
};

/** Page header used on every interior page. One H1 per page lives here. */
export function PageHero({
  eyebrow,
  title,
  description,
  trail,
  showCall = false,
  callLabel,
  image,
  children,
}: Props) {
  return (
    <div className="on-dark relative isolate overflow-hidden bg-navy text-white">
      {image && (
        <PhotoBackdrop src={image.src} position={image.position} overlay={image.overlay ?? 66} priority />
      )}
      <Container className={`relative z-10 ${image ? "py-16 sm:py-24 lg:py-32" : "py-12 sm:py-16 lg:py-20"}`}>
        <Breadcrumbs trail={trail} tone="dark" />
        {eyebrow && (
          <p className="mt-10 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            {eyebrow}
          </p>
        )}
        <h1
          className={`${eyebrow ? "mt-4" : "mt-8"} max-w-4xl font-heading font-extrabold leading-[1.02] ${
            image ? "text-4xl sm:text-6xl lg:text-7xl" : "text-4xl sm:text-5xl"
          }`}
        >
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {description}
          </p>
        )}
        {showCall && (
          <div className="mt-9">
            <CallButton location="page_hero" size="xl" label={callLabel} />
          </div>
        )}
        {children}
      </Container>
    </div>
  );
}
