import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/LegalPage";

export const metadata = buildMetadata({
  title: "Cancellation Policy | BookTravelNow",
  description:
    "How cancellations work for bus tickets booked through BookTravelNow, including operator restrictions and the difference between ticket cancellation and booking service cancellation.",
  path: "/cancellation-policy/",
});

export default function CancellationPolicyPage() {
  return (
    <LegalPage
      title="Cancellation Policy"
      description="What to know about cancelling a bus ticket booked with our help."
      path="/cancellation-policy/"
      intro={
        <p>
          Whether and how a booking can be cancelled depends mostly on the
          transportation operator&apos;s rules for your ticket. This policy
          explains the main things to know. It should be read with our{" "}
          <Link href="/refund-policy/">Refund Policy</Link>.
        </p>
      }
      sections={[
        {
          id: "types",
          heading: "Two different things can be cancelled",
          body: (
            <>
              <h3>Ticket cancellation</h3>
              <p>
                Cancelling the bus ticket itself, which is governed by the
                operator&apos;s fare rules for that ticket.
              </p>
              <h3>Booking service cancellation</h3>
              <p>
                Cancelling our booking assistance, for example before a
                booking has been processed. If you tell us you do not wish to
                proceed before you authorize a booking, nothing is booked and
                nothing is charged.
              </p>
            </>
          ),
        },
        {
          id: "how",
          heading: "How to request a cancellation",
          body: (
            <p>
              Call our booking desk at{" "}
              <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a> as
              soon as you know your plans have changed, and have your
              reservation details ready. Timing matters: many tickets have
              cut-off times after which cancellation is limited or unavailable.
            </p>
          ),
        },
        {
          id: "supplier",
          heading: "Operator and supplier restrictions",
          body: (
            <>
              <p>
                Operators set their own cancellation rules. Depending on the
                ticket and fare type, a ticket may be:
              </p>
              <ul>
                <li>Cancellable with a refund or partial refund.</li>
                <li>Cancellable for a credit or voucher only.</li>
                <li>Changeable with a fee or fare difference.</li>
                <li>Non-cancellable and non-refundable.</li>
              </ul>
              <p>
                We will tell you what we know about the rules for your ticket
                before you authorize a booking, and explain the options at the
                time you ask to cancel. We cannot override an operator&apos;s
                restrictions.
              </p>
            </>
          ),
        },
        {
          id: "eligibility",
          heading: "Refund eligibility",
          body: (
            <p>
              Being able to cancel does not always mean you are entitled to a
              refund. Refund eligibility depends on the operator and the
              booking channel. See our <Link href="/refund-policy/">Refund Policy</Link>{" "}
              for how refunds work.
            </p>
          ),
        },
        {
          id: "fees",
          heading: "Agency service fees",
          body: (
            <p>
              Any booking service fee we charge is disclosed before you
              authorize payment. Whether that fee is refundable on cancellation
              is described in our <Link href="/refund-policy/">Refund Policy</Link>{" "}
              and will be explained to you on the call. A cancellation request
              does not guarantee that a service fee will be returned.
            </p>
          ),
        },
        {
          id: "no-show",
          heading: "Missed departures",
          body: (
            <p>
              If you miss a departure, the operator&apos;s rules apply, and
              the ticket may be forfeited. Contact the operator or call us
              promptly to understand your options.
            </p>
          ),
        },
        {
          id: "operator-cancel",
          heading: "If the operator cancels or changes a trip",
          body: (
            <p>
              If an operator cancels or significantly changes a service, the
              operator&apos;s own policy and applicable law determine what you
              are entitled to. Call us and we will help you understand the
              available options.
            </p>
          ),
        },
      ]}
    />
  );
}
