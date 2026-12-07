import { AlertTriangle } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CtaBand } from "@/components/CtaBand";
import { siteConfig } from "@/config/site";

const meta = {
  title: "How Bus Ticket Booking Works | BookTravelNow",
  description:
    "See how BookTravelNow's independent booking desk works: call, share your trip, review pricing, authorize, and receive confirmation after successful processing.",
  path: "/how-it-works/",
};
export const metadata = buildMetadata(meta);

const trail = [
  { name: "Home", path: "/" },
  { name: "How It Works", path: "/how-it-works/" },
];

const steps = [
  {
    title: "You call the booking desk",
    body: `Dial ${siteConfig.phoneDisplay} to reach our independent booking team. You do not need an account or any information in advance.`,
  },
  {
    title: "You share your journey requirements",
    body: "Tell us your departure and destination cities, preferred travel dates and how many passengers are traveling. If you have a preference, such as a particular time of day or operator, mention it.",
  },
  {
    title: "A representative explores the available options",
    body: "We look at the ticket options accessible through our booking channels for your request. We tell you what is available and what is not. We do not present an option as available until it has been confirmed.",
  },
  {
    title: "You review complete pricing and conditions",
    body: "Before anything is booked, we explain the ticket fare, any booking service fee, the total, and the main conditions that apply, including what is known about changes and cancellations.",
  },
  {
    title: "You explicitly authorize the transaction",
    body: "A booking is processed only if you clearly tell us to go ahead. You are free to end the call without booking, to think it over, or to compare other ways of booking.",
  },
  {
    title: "The booking is processed through the available booking channel",
    body: "After you authorize, we complete the reservation through the booking channel available for that ticket. Processing can occasionally fail or the option can change. If so, we tell you and nothing is booked without your approval.",
  },
  {
    title: "You receive confirmation after successful processing",
    body: "Once the booking is successfully processed, you receive your reservation details. If you do not receive them, call us and we will help.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={[webPageSchema(meta), breadcrumbSchema(trail)]} />
      <PageHero
        eyebrow="How it works"
        title="How Booking Through BookTravelNow Works."
        description="A clear, step-by-step look at what happens from your first call to your booking confirmation."
        trail={trail}
        image={{ src: "/images/photos/traveler-phone-smiling.jpg", position: "object-[50%_30%]" }}
        showCall
        callLabel={`Call ${siteConfig.phoneDisplay}`}
      />

      <Section labelledBy="workflow-title">
        <h2 id="workflow-title" className="sr-only">The booking workflow</h2>
        <ol className="mx-auto max-w-3xl space-y-0">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-6 pb-10 last:pb-0">
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute left-6 top-14 bottom-0 w-px bg-line" />
              )}
              <span className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-white font-heading text-base font-extrabold text-navy">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-heading text-xl font-extrabold text-navy">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/85">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" labelledBy="important-title">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-gold-dark" aria-hidden="true" />
              <div>
                <h2 id="important-title" className="font-heading text-xl font-extrabold text-navy">
                  Calling does not automatically create a reservation.
                </h2>
                <p className="mt-3 leading-relaxed text-ink/85">
                  A phone call to our booking desk is a conversation. No ticket
                  is booked and no payment is taken unless you review the
                  options, price and conditions and explicitly authorize the
                  transaction. Ticket availability, fares and conditions are
                  subject to confirmation and can change until a booking is
                  completed.
                </p>
                <p className="mt-3 leading-relaxed text-ink/85">
                  {siteConfig.name} is an independent booking service operated by{" "}
                  {siteConfig.parentCompany}. Transportation is provided by the
                  transportation operators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
