import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/LegalPage";

export const metadata = buildMetadata({
  title: "Terms & Conditions | BookTravelNow",
  description:
    "Terms for using BookTravelNow, an independent bus ticket booking assistance service operated by TECH WORLD IT, including booking authorization, fees and operator conditions.",
  path: "/terms-and-conditions/",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="The terms that apply when you use our website or ask our booking desk for help with a bus reservation."
      path="/terms-and-conditions/"
      intro={
        <p>
          By using {siteConfig.hostname} or by asking our booking desk to
          assist with a reservation, you agree to these Terms &amp; Conditions.
          Please read them together with our{" "}
          <Link href="/privacy-policy/">Privacy Policy</Link>,{" "}
          <Link href="/cancellation-policy/">Cancellation Policy</Link> and{" "}
          <Link href="/refund-policy/">Refund Policy</Link>.
        </p>
      }
      sections={[
        {
          id: "identity",
          heading: "Business identity",
          body: (
            <p>
              {siteConfig.name} is operated by {siteConfig.parentCompany}.
              &ldquo;We,&rdquo; &ldquo;us&rdquo; and &ldquo;our&rdquo; refer to{" "}
              {siteConfig.parentCompany} operating as {siteConfig.name}.
            </p>
          ),
        },
        {
          id: "independent",
          heading: "Independent booking assistance",
          body: (
            <>
              <p>
                We are an independent travel booking service that helps
                customers explore available intercity bus ticket options and
                complete eligible reservations. We are not a transportation
                operator and are not the official website or customer support
                department of any operator, unless expressly disclosed.
              </p>
              <p>
                Visiting this website or calling our booking desk does not by
                itself create a reservation or a contract for transportation.
              </p>
            </>
          ),
        },
        {
          id: "responsibilities",
          heading: "Customer responsibilities",
          body: (
            <ul>
              <li>Give accurate and complete information, including traveler names as they appear on valid identification.</li>
              <li>Review the itinerary, dates, times, price and conditions before authorizing a booking.</li>
              <li>Be authorized to use the payment method you provide.</li>
              <li>Check the operator&apos;s requirements for identification, baggage, check-in and boarding.</li>
              <li>Tell us promptly if you notice an error in your booking.</li>
            </ul>
          ),
        },
        {
          id: "authorization",
          heading: "Reservation authorization",
          body: (
            <p>
              We process a booking only after you have reviewed the ticket
              details, total price and key conditions and have explicitly
              authorized the transaction. By authorizing, you confirm that the
              information you provided is accurate and that you accept the
              applicable operator conditions and these terms.
            </p>
          ),
        },
        {
          id: "availability",
          heading: "Availability",
          body: (
            <p>
              Ticket availability depends on the operators and booking channels
              accessible to us and can change at any time. We do not guarantee
              that any route, schedule, operator, seat or fare will be
              available.
            </p>
          ),
        },
        {
          id: "fares",
          heading: "Fare changes",
          body: (
            <p>
              Fares are set by operators and may change until a booking is
              completed. The price you authorize on the call is the price we
              process. If a fare changes before processing, we will tell you
              and will not proceed without your approval.
            </p>
          ),
        },
        {
          id: "supplier",
          heading: "Operator and supplier conditions",
          body: (
            <p>
              Each ticket is subject to the conditions of the transportation
              operator and of the booking channel used, which may cover
              changes, cancellations, refunds, baggage, boarding and travel
              documents. Where we are aware of material conditions, we will
              explain them before you authorize a booking. You are encouraged
              to review the operator&apos;s conditions.
            </p>
          ),
        },
        {
          id: "fees",
          heading: "Service fees",
          body: (
            <p>
              Our price may include a booking service fee for our assistance in
              addition to the ticket fare. Any applicable fee is disclosed
              before you authorize payment. How a fee is treated on
              cancellation is described in our{" "}
              <Link href="/cancellation-policy/">Cancellation Policy</Link> and{" "}
              <Link href="/refund-policy/">Refund Policy</Link>.
            </p>
          ),
        },
        {
          id: "payment",
          heading: "Payment",
          body: (
            <p>
              Payment is taken only after you authorize a booking. Payments are
              processed by the payment processors and booking channels
              involved in the transaction. You are responsible for any charges
              your card issuer or bank applies.
            </p>
          ),
        },
        {
          id: "confirmation",
          heading: "Confirmation",
          body: (
            <p>
              A booking is confirmed only when it has been successfully
              processed and you have received reservation details from us. If
              you do not receive confirmation, contact our booking desk.
            </p>
          ),
        },
        {
          id: "operators",
          heading: "Third-party operator responsibilities",
          body: (
            <p>
              The transportation operators are responsible for providing
              transportation, including schedules, delays, cancellations of
              services, safety, baggage handling and onboard conditions. We are
              not responsible for the acts or omissions of operators or other
              third parties, to the extent permitted by law.
            </p>
          ),
        },
        {
          id: "website",
          heading: "Use of this website",
          body: (
            <p>
              The content on this website is provided for general information
              about our service. You agree not to misuse the site, interfere
              with its operation or use it for unlawful purposes. Site content
              is owned by or licensed to {siteConfig.parentCompany}.
            </p>
          ),
        },
        {
          id: "liability",
          heading: "Limitation of liability",
          body: (
            <p>
              To the extent permitted by applicable law, we are not liable for
              indirect or consequential losses arising from your use of the
              website or our booking assistance. Nothing in these terms
              excludes liability that cannot be excluded under applicable law
              or limits any consumer rights you have under law.
            </p>
          ),
        },
        {
          id: "disputes",
          heading: "Disputes and support",
          body: (
            <p>
              If you have a concern about a booking, call our booking desk at{" "}
              <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a> first
              so we can try to resolve it. If a dispute cannot be resolved
              informally, applicable law and any dispute-resolution
              requirements that apply to you will govern next steps.
            </p>
          ),
        },
        {
          id: "changes",
          heading: "Changes to these terms",
          body: (
            <p>
              We may update these terms from time to time. The version
              published on this page, with the date shown above, applies to
              your use of the site and any booking you authorize after that
              date.
            </p>
          ),
        },
      ]}
    />
  );
}
