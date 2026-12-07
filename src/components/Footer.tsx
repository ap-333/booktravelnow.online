import Link from "next/link";
import {
  siteConfig,
  footerBookingLinks,
  footerCompanyLinks,
  footerLegalLinks,
  type NavItem,
} from "@/config/site";
import { Logo } from "@/components/Logo";
import { CallButton } from "@/components/CallButton";
import { CookieSettingsButton } from "@/components/CookieConsent";

function LinkGroup({ title, links }: { title: string; links: NavItem[] }) {
  return (
    <div>
      <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
        {title}
      </h2>
      <ul className="mt-4 space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex min-h-9 items-center text-[0.95rem] text-white/80 hover:text-white hover:underline"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-navy text-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="BookTravelNow home">
              <Logo tone="light" />
            </Link>
            <p className="mt-2 text-sm font-medium text-gold">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-white/75">
              An independent bus ticket booking service. Speak with our booking
              desk to explore available intercity options and complete eligible
              reservations.
            </p>
            <div className="mt-6">
              <CallButton location="footer" size="md" label={siteConfig.phoneDisplay} />
            </div>
          </div>
          <LinkGroup title="Bus Booking" links={footerBookingLinks} />
          <LinkGroup title="Company" links={footerCompanyLinks} />
          <LinkGroup title="Legal" links={footerLegalLinks} />
        </div>

        <div className="mt-12 border-t border-white/15 pt-8 text-sm leading-relaxed text-white/70">
          <p className="font-medium text-white">{siteConfig.ownershipLine}</p>
          <p className="mt-2 max-w-4xl">{siteConfig.independenceLine}</p>
          <p className="mt-2 max-w-4xl">
            Ticket availability and pricing are subject to confirmation. All
            transportation services are provided by the transportation
            operators.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.parentCompany}. All rights reserved.
            </p>
            <CookieSettingsButton className="min-h-9 underline underline-offset-2 hover:text-white" />
          </div>
        </div>
      </div>
    </footer>
  );
}
