import Link from "next/link";
import { CheckCircle2, Repeat, Route, Ticket } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, busBookingServiceSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { busBookingFaqs } from "@/content/faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { BookingSteps, type Step } from "@/components/BookingSteps";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CtaBand } from "@/components/CtaBand";
import { Disclosure } from "@/components/Disclosure";
import { BookingPageViewTracker } from "@/components/BookingPageViewTracker";
import { CallButton } from "@/components/CallButton";
import { Photo } from "@/components/Photo";

const meta = {
  title: "Bus Ticket Booking by Phone | BookTravelNow",
  description:
    "Looking to book intercity bus tickets? Call BookTravelNow for independent help with one-way, round-trip and long-distance bus tickets. Availability and pricing confirmed on the call.",
  path: "/bus-bookings/",
};
export const metadata = buildMetadata(meta);

const trail = [
  { name: "Home", path: "/" },
  { name: "Bus Bookings", path: "/bus-bookings/" },
];

const steps: Step[] = [
  {
    title: "Call the booking desk",
    body: `Reach our team at ${siteConfig.phoneDisplay} and tell us you would like help with a bus ticket.`,
  },
  {
    title: "Share your trip details",
    body: "Departure and destination cities, preferred dates, and the number of travelers.",
  },
  {
    title: "Review options and pricing",
    body: "We go over what is available, the ticket price, any service fee and the operator's conditions.",
  },
  {
    title: "Authorize and receive confirmation",
    body: "If you choose to proceed, you authorize the booking and receive reservation details after it is successfully processed.",
  },
];

const assistance = [
  {
    id: "one-way",
    icon: Ticket,
    title: "One-way bus ticket assistance",
    body: [
      "A one-way ticket is the simplest trip to plan: you know where you are starting, where you are going and roughly when. Our booking team helps you look at the options available for that journey so you can choose a departure that fits your schedule.",
      "One-way travel is common for students heading to campus, workers relocating, or travelers whose return plans are still open. If your plans are flexible, tell us. We can explain how fares and schedules tend to differ by day and time, subject to what is actually available when you call.",
    ],
    points: [
      "Help comparing available departure times",
      "Clear explanation of the ticket price before you decide",
      "Guidance on what traveler details are needed",
    ],
  },
  {
    id: "round-trip",
    icon: Repeat,
    title: "Round-trip bus ticket assistance",
    body: [
      "Round trips involve two sets of dates, and the best outbound option is not always paired with the best return. We help you review both legs together so you understand the full cost and the conditions that apply to the entire reservation.",
      "Whether a return journey can be booked together with the outbound trip depends on the operator and on current availability. We will tell you what is possible for your dates, and we will not present an option as available until it has been confirmed.",
    ],
    points: [
      "Outbound and return options reviewed together",
      "Total price explained before authorization",
      "Eligibility for changes explained up front",
    ],
  },
  {
    id: "long-distance",
    icon: Route,
    title: "Long-distance bus booking assistance",
    body: [
      "Longer intercity journeys, including trips that span several states, often involve connections, overnight travel or multiple legs. These are the trips where a conversation tends to help most, because small details such as transfer times and arrival hours matter.",
      "Our team helps you explore the long-distance options available through our booking channels and explains what each one involves. Routes, schedules and fares vary by operator and can change, so every itinerary is confirmed at the time of booking.",
    ],
    points: [
      "Help understanding connections and travel times",
      "Options for journeys between cities and across states",
      "Plain-language summary of conditions before you pay",
    ],
  },
];

export default function BusBookingsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema(meta),
          breadcrumbSchema(trail),
          busBookingServiceSchema(),
          faqSchema(busBookingFaqs),
        ]}
      />
      <BookingPageViewTracker />

      {/* 1. Hero */}
      <PageHero
        eyebrow="Independent bus ticket booking"
        title="Book Your Bus Tickets with Personal Assistance."
        description="Planning an intercity bus journey? BookTravelNow provides independent booking assistance to help you explore available ticket options and complete eligible reservations."
        trail={trail}
        image={{ src: "/images/photos/coach-city.jpg", position: "object-[40%_50%]" }}
        showCall
        callLabel={`Call ${siteConfig.phoneDisplay}`}
      >
        <p className="mt-5 text-sm text-white/70">
          Independent booking assistance. Ticket availability and pricing are subject to confirmation.
        </p>
      </PageHero>

      {/* 2. Introduction */}
      <Section labelledBy="intro-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="intro-title"
              eyebrow="Introduction"
              title="Independent Bus Ticket Booking, Explained."
            />
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-ink/85">
              <p>
                Booking an intercity bus ticket online can mean sorting through
                unfamiliar sites, comparing fares and wondering what is included.
                BookTravelNow offers another route: a conversation with a person
                who can look at available options with you and explain the details
                before you commit.
              </p>
              <p>
                We are an independent booking service. We do not run buses and we
                are not a bus company. We help you explore the ticket options we
                can access through our booking channels, and we process a
                reservation only after you have reviewed the price and conditions
                and explicitly authorized it.
              </p>
            </div>
          </div>
          <Photo
            src="/images/photos/bus-autumn-road.jpg"
            alt="A blue and white bus driving along a tree-lined road in autumn"
            width={2000}
            height={1333}
            aspect="aspect-[4/3]"
            position="object-[70%_55%]"
          />
        </div>
      </Section>

      {/* 3-5. Assistance types */}
      <Section tone="soft" labelledBy="assistance-title">
        <SectionHeading
          id="assistance-title"
          eyebrow="What we help with"
          title="Booking Assistance for the Way You Travel."
          intro="Tell us what your trip looks like. These are the main types of journeys our booking desk helps with."
        />
        <div className="mt-12 space-y-8">
          {assistance.map(({ id, icon: Icon, title, body, points }) => (
            <article
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="grid gap-8 rounded-2xl border border-line bg-white p-6 sm:p-9 lg:grid-cols-[1.4fr_1fr]"
            >
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 id={`${id}-title`} className="mt-5 font-heading text-2xl font-extrabold text-navy">
                  {title}
                </h3>
                <div className="mt-4 space-y-4 leading-relaxed text-ink/85">
                  {body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-soft p-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">What to expect</p>
                <ul className="mt-4 space-y-3">
                  {points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-ink">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <CallButton location="service_card" size="md" fullWidth label="Call to Book" ariaLabel={`Call to book: ${title}`} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 6. Available reservation assistance */}
      <Section labelledBy="reservation-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="reservation-title"
              eyebrow="Reservation assistance"
              title="Help Before and After You Book."
              intro="Our booking desk is built around the reservation, not just the sale."
            />
            <Photo
              src="/images/photos/bus-interior-window.jpg"
              alt="A passenger seated by the window on a bus"
              width={2000}
              height={1333}
              aspect="aspect-[16/10]"
              position="object-[50%_55%]"
              className="mt-8"
            />
          </div>
          <div className="space-y-6 text-ink/85">
            <div>
              <h3 className="font-heading text-lg font-extrabold text-navy">Finding available options</h3>
              <p className="mt-2 leading-relaxed">
                We explore the ticket options accessible through our booking
                channels for your route and dates, and tell you honestly when
                something is not available.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-lg font-extrabold text-navy">Completing eligible reservations</h3>
              <p className="mt-2 leading-relaxed">
                When you choose an option, we process the reservation with your
                authorization and send reservation details after it is
                successfully processed.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-lg font-extrabold text-navy">Changes and cancellations</h3>
              <p className="mt-2 leading-relaxed">
                If your plans change, call us. Eligible changes and cancellations
                depend on the booking we have access to and the operator&apos;s
                conditions. See our{" "}
                <Link href="/cancellation-policy/" className="font-semibold text-brand underline underline-offset-3">
                  Cancellation Policy
                </Link>{" "}
                and{" "}
                <Link href="/refund-policy/" className="font-semibold text-brand underline underline-offset-3">
                  Refund Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 7. Booking process */}
      <Section tone="soft" labelledBy="process-title">
        <SectionHeading
          id="process-title"
          eyebrow="The process"
          title="How Your Bus Booking Works."
        />
        <div className="mt-14">
          <BookingSteps steps={steps} />
        </div>
        <p className="mt-10 text-ink/80">
          Calling does not automatically create a reservation.{" "}
          <Link href="/how-it-works/" className="font-semibold text-brand underline underline-offset-3">
            See the detailed workflow
          </Link>
          .
        </p>
      </Section>

      {/* 8. Pricing */}
      <Section labelledBy="pricing-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading
            id="pricing-title"
            eyebrow="Pricing"
            title="Transparent Pricing and Service Fees."
          />
          <div className="space-y-4 leading-relaxed text-ink/85">
            <p>
              Your total has up to two parts: the ticket fare set by the
              transportation operator, and, where applicable, a booking service
              fee charged by BookTravelNow for our assistance.
            </p>
            <p>
              We explain both before you authorize payment, so you can compare
              the total with other ways of booking and decide for yourself.
              Because we are an independent service, our total may differ from
              what an operator charges when selling directly.
            </p>
            <p>
              Fares can change until a booking is completed. The price you
              authorize is the price we process. Details on fees and their
              treatment on cancellation are in our{" "}
              <Link href="/terms-and-conditions/" className="font-semibold text-brand underline underline-offset-3">
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link href="/refund-policy/" className="font-semibold text-brand underline underline-offset-3">
                Refund Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      {/* 9. FAQ */}
      <Section tone="soft" labelledBy="faq-title">
        <SectionHeading
          id="faq-title"
          eyebrow="Bus booking FAQ"
          title="Questions About Booking Bus Tickets."
        />
        <div className="mt-10 max-w-4xl">
          <FAQAccordion items={busBookingFaqs} />
          <p className="mt-6 text-ink/80">
            Looking for more?{" "}
            <Link href="/faq/" className="font-semibold text-brand underline underline-offset-3">
              Read the full FAQ
            </Link>
            .
          </p>
        </div>
      </Section>

      {/* 10. Final CTA */}
      <CtaBand />

      {/* 11. Disclosure */}
      <Section labelledBy="disclosure-title">
        <Disclosure />
      </Section>
    </>
  );
}
