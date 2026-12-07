import Link from "next/link";
import { Info } from "lucide-react";
import { siteConfig } from "@/config/site";

/** Independent-business disclosure block, reused on landing and policy pages. */
export function Disclosure({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-labelledby="disclosure-title"
      className={`rounded-2xl border border-line bg-soft p-6 sm:p-8 ${className}`}
    >
      <div className="flex items-start gap-4">
        <Info className="mt-1 h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
        <div>
          <h2 id="disclosure-title" className="font-heading text-xl font-extrabold text-navy">
            Independent Business Disclosure
          </h2>
          <p className="mt-3 leading-relaxed text-ink/85">
            {siteConfig.name} is an independent bus ticket booking service operated by{" "}
            {siteConfig.parentCompany}. We are not a transportation operator, and we are not
            affiliated with, endorsed by or acting as the official website or customer support
            department of any bus carrier unless expressly disclosed. Transportation is provided
            by the transportation operators. Ticket availability, fares and conditions are subject
            to confirmation, and any applicable service fee is disclosed before you authorize a
            booking.
          </p>
          <p className="mt-3">
            <Link href="/advertiser-disclosure/" className="font-semibold text-brand underline underline-offset-3">
              Read our full Advertiser Disclosure
            </Link>
          </p>
        </div>
      </div>
    </aside>
  );
}
