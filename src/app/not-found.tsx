import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/Section";
import { CallButton } from "@/components/CallButton";

export const metadata: Metadata = {
  title: "Page Not Found | BookTravelNow",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">Error 404</p>
      <h1 className="mt-3 font-heading text-4xl font-extrabold text-navy">
        We couldn&apos;t find that page.
      </h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-ink/80">
        The page may have moved. You can head back home or call our booking desk.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CallButton location="inline" size="lg" />
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-lg border-2 border-navy px-6 text-sm font-semibold uppercase tracking-wide text-navy hover:bg-navy hover:text-white"
        >
          Back to home
        </Link>
      </div>
    </Container>
  );
}
