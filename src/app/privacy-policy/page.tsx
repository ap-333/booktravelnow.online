import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/LegalPage";

export const metadata = buildMetadata({
  title: "Privacy Policy | BookTravelNow",
  description:
    "How BookTravelNow, operated by TECH WORLD IT, collects, uses and shares personal information, including call information, cookies and analytics.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="What information we collect, how we use it, who we share it with and the choices you have."
      path="/privacy-policy/"
      intro={
        <p>
          This Privacy Policy describes how {siteConfig.parentCompany}, operating{" "}
          {siteConfig.name} at {siteConfig.hostname}, handles personal
          information when you visit this website, call our booking desk or
          make a booking request through us.
        </p>
      }
      sections={[
        {
          id: "collect",
          heading: "Personal information we collect",
          body: (
            <>
              <p>Depending on how you interact with us, we may collect:</p>
              <ul>
                <li>
                  <strong>Booking information</strong> you give us by phone,
                  such as your name, travel dates, departure and destination
                  cities, number of passengers and traveler names.
                </li>
                <li>
                  <strong>Contact information</strong> such as your phone
                  number and, if provided, email address.
                </li>
                <li>
                  <strong>Payment information</strong> needed to complete a
                  booking you authorize. See &ldquo;Payment processors&rdquo; below.
                </li>
                <li>
                  <strong>Device and usage information</strong> collected
                  automatically through cookies and similar technologies, such
                  as IP address, browser type, pages viewed and referring
                  source.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "calls",
          heading: "Telephone and call tracking information",
          body: (
            <>
              <p>
                When you call our booking desk we receive your caller number
                and details about the call, such as its date, time and
                duration. We may use call tracking and analytics services to
                understand which of our web pages and advertisements lead to
                calls.
              </p>
              <p>
                Telephone clicks on this site may be recorded as an analytics
                event (for example, which button was used). We do not send your
                name, phone number or booking details to our website analytics.
              </p>
            </>
          ),
        },
        {
          id: "recording",
          heading: "Call recording",
          body: (
            <p>
              Calls to our booking desk may be recorded or monitored for
              quality assurance, training, dispute resolution and record-keeping.
              Where the law requires notice or consent, we will tell you at the
              start of the call. If you do not want a call recorded, tell the
              representative at the start of the call.
            </p>
          ),
        },
        {
          id: "analytics",
          heading: "Website analytics",
          body: (
            <p>
              If you consent, we use analytics tools such as Google Analytics
              or Google Tag Manager to measure traffic and understand how
              visitors use the site. These tools use cookies and similar
              technologies and may collect your IP address and device
              information. Analytics are not loaded until you accept. You can
              change your choice at any time using &ldquo;Cookie
              Preferences&rdquo; in the site footer, where available.
            </p>
          ),
        },
        {
          id: "advertising",
          heading: "Advertising cookies",
          body: (
            <p>
              If you consent, we and our advertising partners, such as Google
              Ads, may use cookies and similar technologies to measure the
              effectiveness of our advertising and to show relevant ads. You
              can also manage advertising personalization through your browser
              and through the opt-out tools provided by advertising platforms.
            </p>
          ),
        },
        {
          id: "use",
          heading: "How we use information",
          body: (
            <ul>
              <li>To respond to your inquiry and help with your booking.</li>
              <li>To process reservations, changes, cancellations and refund requests you ask us to handle.</li>
              <li>To communicate with you about your booking.</li>
              <li>To operate, secure and improve our website and services.</li>
              <li>To measure and improve our advertising.</li>
              <li>To comply with legal obligations and resolve disputes.</li>
            </ul>
          ),
        },
        {
          id: "sharing",
          heading: "How we share information",
          body: (
            <>
              <p>We share information only as needed to operate our service:</p>
              <ul>
                <li>
                  With transportation operators and booking channels, to make,
                  change or cancel your reservation.
                </li>
                <li>With payment processors, to process payments and refunds.</li>
                <li>
                  With service providers that support our website, telephone
                  system, analytics and advertising, under appropriate
                  obligations.
                </li>
                <li>
                  With authorities or other parties where required by law or to
                  protect rights and safety.
                </li>
              </ul>
              <p>We do not sell your personal information for money.</p>
            </>
          ),
        },
        {
          id: "payments",
          heading: "Payment processors",
          body: (
            <p>
              Payments are handled by payment processors and booking channels
              involved in completing your transaction. Their handling of your
              payment information is governed by their own privacy policies.
              This website does not collect payment card details.
            </p>
          ),
        },
        {
          id: "retention",
          heading: "Data retention",
          body: (
            <p>
              We keep personal information for as long as needed to provide our
              services, handle questions about your booking, meet legal,
              accounting and dispute-resolution requirements, and enforce our
              terms. When information is no longer needed, we delete or
              de-identify it.
            </p>
          ),
        },
        {
          id: "rights",
          heading: "Consumer privacy rights",
          body: (
            <>
              <p>
                Depending on your state of residence, you may have rights
                regarding your personal information, which can include the
                right to know what we collect, to access or obtain a copy, to
                correct inaccurate information, to delete information, to opt
                out of certain sharing for targeted advertising, and not to be
                discriminated against for exercising these rights.
              </p>
              <p>
                To make a request, contact us using the details below. We may
                need to verify your identity before acting on a request.
              </p>
            </>
          ),
        },
        {
          id: "children",
          heading: "Children",
          body: (
            <p>
              Our website and booking desk are intended for adults. We do not
              knowingly collect personal information from children under 13.
            </p>
          ),
        },
        {
          id: "changes",
          heading: "Changes to this policy",
          body: (
            <p>
              We may update this policy from time to time. The &ldquo;Last
              updated&rdquo; date above shows when it last changed.
            </p>
          ),
        },
        {
          id: "inquiries",
          heading: "Privacy inquiries",
          body: (
            <p>
              For privacy questions or requests, call our booking desk at{" "}
              <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a> and
              tell the representative that you have a privacy request. See also our{" "}
              <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
