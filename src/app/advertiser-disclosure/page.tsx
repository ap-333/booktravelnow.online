import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/LegalPage";

export const metadata = buildMetadata({
  title: "Advertiser Disclosure | BookTravelNow",
  description:
    "BookTravelNow is an independent bus ticket booking service operated by TECH WORLD IT. Read how we operate and what we do and do not represent.",
  path: "/advertiser-disclosure/",
});

export default function AdvertiserDisclosurePage() {
  return (
    <LegalPage
      title="Advertiser Disclosure"
      description="Who operates this website, how we are independent, and what that means for you."
      path="/advertiser-disclosure/"
      intro={
        <p>
          We want you to know exactly who we are before you contact us. This
          page explains our independent status and how our booking service
          works.
        </p>
      }
      sections={[
        {
          id: "operator",
          heading: "Who operates this website",
          body: (
            <p>
              {siteConfig.name} ({siteConfig.hostname}) is operated by{" "}
              {siteConfig.parentCompany}. References to &ldquo;we,&rdquo;
              &ldquo;us&rdquo; and &ldquo;our&rdquo; on this site mean{" "}
              {siteConfig.parentCompany} operating as {siteConfig.name}.
            </p>
          ),
        },
        {
          id: "independence",
          heading: "We are independent",
          body: (
            <>
              <p>
                {siteConfig.name} is an independent travel booking service. We
                are not a bus company and we do not operate buses.
              </p>
              <p>
                We are not the official website or customer support department
                of any transportation operator, unless we expressly say so. Any
                operator names that may be mentioned in conversation or on a
                booking are used only to identify the operator that provides
                the transportation, and do not mean that the operator endorses
                or is affiliated with us.
              </p>
            </>
          ),
        },
        {
          id: "operators",
          heading: "Transportation operators provide the service",
          body: (
            <p>
              The actual transportation is provided by the transportation
              operators. Schedules, vehicles, onboard rules, baggage
              allowances and fare conditions are set by those operators, and
              their terms apply to your trip.
            </p>
          ),
        },
        {
          id: "no-affiliation",
          heading: "No official affiliation is implied",
          body: (
            <p>
              We do not claim any official partnership, exclusive fare, direct
              inventory or special authorization from any transportation
              operator. We offer ticket options that are accessible to us
              through our booking channels at the time you call.
            </p>
          ),
        },
        {
          id: "channels",
          heading: "Third-party booking channels",
          body: (
            <p>
              To complete a reservation, we may use third-party booking
              channels, platforms or payment services. These third parties may
              have their own terms and policies, which may affect availability,
              changes and refunds. We will tell you about material conditions
              before you authorize a booking.
            </p>
          ),
        },
        {
          id: "fees",
          heading: "Fees are disclosed before authorization",
          body: (
            <p>
              Our price to you can include the ticket fare and, where
              applicable, a booking service fee. Any applicable fee is disclosed
              before you authorize payment. See our{" "}
              <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>{" "}
              and <Link href="/refund-policy/">Refund Policy</Link>.
            </p>
          ),
        },
        {
          id: "availability",
          heading: "Availability is subject to confirmation",
          body: (
            <p>
              Ticket availability, fares and conditions can change at any time
              and are confirmed only when your booking is processed. Calling
              our booking desk does not create a reservation.
            </p>
          ),
        },
      ]}
    />
  );
}
