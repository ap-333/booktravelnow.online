import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  FileCheck2,
  Headset,
  Landmark,
  Receipt,
  Repeat,
  Route,
  ShieldCheck,
  Ticket,
  TicketCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { homeFaqs } from "@/content/faq";
import { faqSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/Section";
import { CallButton } from "@/components/CallButton";
import { InlineCallLink } from "@/components/InlineCallLink";
import { PhotoBackdrop } from "@/components/PhotoBackdrop";
import { ServiceCard } from "@/components/ServiceCard";
import { FeatureCard } from "@/components/FeatureCard";
import { BookingSteps } from "@/components/BookingSteps";
import { CtaBand } from "@/components/CtaBand";
import { FAQAccordion } from "@/components/FAQAccordion";

const meta = {
  title: `${siteConfig.name} | Independent Bus Ticket Booking Assistance`,
  description:
    "Call BookTravelNow, an independent bus ticket booking service, to explore available one-way, round-trip and long-distance intercity bus ticket options.",
  path: "/",
};
export const metadata = buildMetadata(meta);

const services = [
  {
    icon: Ticket,
    title: "One-Way Bus Tickets",
    description:
      "Assistance with one-way intercity bus reservations and available ticket options.",
  },
  {
    icon: Repeat,
    title: "Round-Trip Bus Tickets",
    description:
      "Assistance with return journeys and eligible round-trip reservations.",
  },
  {
    icon: Route,
    title: "Long-Distance Bus Bookings",
    description:
      "Explore available ticket options for journeys between cities and across states.",
  },
];

const features = [
  {
    icon: Headset,
    title: "Personal Booking Assistance",
    description: "Discuss your booking requirements with a representative.",
  },
  {
    icon: TicketCheck,
    title: "Available Ticket Options",
    description:
      "Explore options accessible through our actual booking channels.",
  },
  {
    icon: Receipt,
    title: "Transparent Pricing",
    description:
      "Understand applicable ticket prices and service fees before authorizing payment.",
  },
  {
    icon: FileCheck2,
    title: "Booking Confirmation",
    description: "Receive reservation details after successful processing.",
  },
];

const trust = [
  { icon: Landmark, text: "Independent booking service." },
  { icon: Receipt, text: "Clear pricing before authorization." },
  { icon: ShieldCheck, text: "Transparent service disclosures." },
  { icon: BadgeCheck, text: "Reservation information after successful processing." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={[webPageSchema(meta), faqSchema(homeFaqs)]} />

      {/* A. Hero: full-bleed cover photo with flat navy tint */}
      <section
        aria-labelledby="hero-title"
        className="on-dark relative isolate flex min-h-[36rem] items-end overflow-hidden bg-navy text-white lg:min-h-[46rem]"
      >
        <PhotoBackdrop
          src="/images/photos/hero-coach-sunset.jpg"
          overlay={58}
          position="object-[45%_50%]"
          priority
        />
        <Container className="relative z-10 pb-14 pt-32 sm:pb-20 lg:pb-28">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Independent Bus Ticket Booking Services
            </p>
            <h1
              id="hero-title"
              className="mt-5 font-heading text-[2.9rem] font-extrabold leading-[0.98] sm:text-7xl lg:text-[5.5rem]"
            >
              Your Next Bus Journey Starts Here.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
              Looking to book an intercity bus ticket? Speak with our independent
              booking team to explore available travel options, review fares and
              get assistance with your reservation.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <CallButton
                location="hero"
                size="xl"
                label={`Call to Book ${siteConfig.phoneDisplay}`}
                ariaLabel={`Call to book at ${siteConfig.phoneDisplay}`}
              />
              <Link
                href="/bus-bookings/"
                className="inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-white/70 px-6 text-base font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
              >
                Explore Bus Bookings
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-6 text-sm text-white/75">
              Independent booking assistance. Ticket availability and pricing are
              subject to confirmation.
            </p>
          </div>
        </Container>
      </section>

      {/* B. Booking services */}
      <Section labelledBy="services-title" tone="soft">
        <SectionHeading
          id="services-title"
          number="01"
          eyebrow="Booking services"
          title="Bus Ticket Booking Made More Convenient."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </Section>

      {/* C. Why BookTravelNow */}
      <Section labelledBy="why-title">
        <SectionHeading
          id="why-title"
          number="02"
          eyebrow="Why BookTravelNow"
          title="A More Personal Way to Book Your Bus Journey."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </Section>

      {/* D. How booking works */}
      <Section labelledBy="how-title" tone="soft">
        <SectionHeading
          id="how-title"
          number="03"
          eyebrow="How booking works"
          title="Four Steps From Call to Confirmation."
        />
        <div className="mt-14">
          <BookingSteps />
        </div>
        <p className="mt-10 text-ink/80">
          Calling does not automatically create a reservation. A booking is
          processed only after you authorize it.{" "}
          <Link href="/how-it-works/" className="font-semibold text-brand underline underline-offset-3">
            See the full booking process
          </Link>
          .
        </p>
      </Section>

      {/* E. Trust and transparency */}
      <Section labelledBy="trust-title">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            id="trust-title"
          number="04"
            eyebrow="Trust and transparency"
            title="Booking Assistance Built Around Clarity."
            intro="We would rather you know exactly what you are getting before you pay. That means plain language about who we are, what we charge and what happens after you authorize a booking."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {trust.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-start gap-3 rounded-xl border border-line bg-white p-5"
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <span className="font-semibold leading-snug text-navy">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* F. Prominent call CTA */}
      <CtaBand />

      {/* G. About preview: full-bleed photo feature */}
      <section
        aria-labelledby="about-title"
        className="on-dark relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32 lg:py-40"
      >
        <PhotoBackdrop
          src="/images/photos/travelers-exiting-bus.jpg"
          overlay={70}
          position="object-[50%_35%]"
        />
        <Container className="relative z-10">
          <div className="max-w-2xl">
            <SectionHeading
              id="about-title"
              eyebrow="About us"
              title="Independent Travel Booking, Focused on Your Journey."
              tone="dark"
            />
            <p className="mt-6 text-lg leading-relaxed text-white/90 sm:text-xl">
              BookTravelNow is an independent bus ticket booking service operated
              by TECH WORLD IT. We help travelers explore available intercity bus
              ticket options and complete eligible reservations through our
              booking desk.
            </p>
            <Link
              href="/about-us/"
              className="mt-9 inline-flex min-h-12 items-center gap-2 rounded-lg border-2 border-white/70 px-6 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
            >
              Learn More About Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* H. FAQ */}
      <Section labelledBy="faq-title" tone="soft">
        <SectionHeading
          id="faq-title"
          number="05"
          eyebrow="FAQ"
          title="Frequently Asked Questions."
          intro="Straight answers about how our booking desk works."
        />
        <div className="mt-10 max-w-4xl">
          <FAQAccordion items={homeFaqs} />
          <p className="mt-6 text-ink/80">
            More questions?{" "}
            <Link href="/faq/" className="font-semibold text-brand underline underline-offset-3">
              Visit the full FAQ
            </Link>{" "}
            or call{" "}
            <InlineCallLink />
            .
          </p>
        </div>
      </Section>
    </>
  );
}
