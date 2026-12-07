import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/LegalPage";

export const metadata = buildMetadata({
  title: "Refund Policy | BookTravelNow",
  description:
    "How refunds work for bus tickets booked through BookTravelNow: operator-dependent eligibility, processing timelines and treatment of agency service fees.",
  path: "/refund-policy/",
});

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      description="Who decides whether a bus ticket is refundable, how long refunds can take and what happens to service fees."
      path="/refund-policy/"
      intro={
        <p>
          Refunds are not guaranteed. Whether a bus ticket is refundable is
          determined by the transportation operator&apos;s rules for that
          ticket, not by us alone. This policy explains how refund requests
          are handled. Please read it with our{" "}
          <Link href="/cancellation-policy/">Cancellation Policy</Link>.
        </p>
      }
      sections={[
        {
          id: "who",
          heading: "Who processes ticket refunds",
          body: (
            <p>
              Ticket refunds are issued through the operator or booking channel
              that issued the ticket. When you ask us to request a refund, we
              submit the request on your behalf where we have access to do so
              and tell you what we are able to do.
            </p>
          ),
        },
        {
          id: "eligibility",
          heading: "Supplier-dependent eligibility",
          body: (
            <>
              <p>
                Refund eligibility depends on the fare type, the operator&apos;s
                conditions, how far in advance you cancel and whether the ticket
                has been used. Some tickets are fully refundable, some are
                partially refundable, and some are not refundable at all.
              </p>
              <p>
                We do not promise that a refund will be available, and we do
                not promise a particular amount.
              </p>
            </>
          ),
        },
        {
          id: "timelines",
          heading: "Processing timelines",
          body: (
            <>
              <p>
                Where a refund is approved, the time it takes depends on the
                operator, the booking channel and your payment provider. We
                cannot promise that a refund will be immediate or arrive by a
                specific date. If we know an estimated timeline for your
                refund, we will share it with you.
              </p>
              <p>
                Your bank or card issuer may take additional time to post a
                refund to your account.
              </p>
            </>
          ),
        },
        {
          id: "fees",
          heading: "Treatment of agency service fees",
          body: (
            <p>
              Any booking service fee is disclosed before you authorize
              payment, together with whether it is refundable. Unless we tell
              you otherwise at that time, a service fee that has been charged
              for assistance already provided may not be refundable even where
              the ticket itself is refunded. Where a fee is refundable, we will
              tell you the conditions.
            </p>
          ),
        },
        {
          id: "how",
          heading: "How to ask about a refund",
          body: (
            <>
              <p>
                Call our booking desk at{" "}
                <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>{" "}
                with your reservation details. We will explain the options that
                apply to your ticket, including whether a refund, credit or
                change may be available, before you decide.
              </p>
            </>
          ),
        },
        {
          id: "disputes",
          heading: "Payment disputes",
          body: (
            <p>
              We encourage you to contact us first so we can try to resolve any
              issue. Nothing in this policy limits any right you have to
              dispute a charge with your card issuer or any consumer right you
              have under applicable law.
            </p>
          ),
        },
      ]}
    />
  );
}
