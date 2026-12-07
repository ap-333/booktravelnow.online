import { Handshake, Headset, Receipt, Scale } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { FeatureCard } from "@/components/FeatureCard";
import { Disclosure } from "@/components/Disclosure";
import { CtaBand } from "@/components/CtaBand";

const meta = {
  title: "About Us | BookTravelNow",
  description:
    "BookTravelNow is an independent bus ticket booking service operated by TECH WORLD IT, offering personal booking assistance for intercity bus travel.",
  path: "/about-us/",
};
export const metadata = buildMetadata(meta);

const trail = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us/" },
];

const approach = [
  {
    icon: Headset,
    title: "Personal",
    description: "You talk with a person about your trip, not a form.",
  },
  {
    icon: Receipt,
    title: "Transparent",
    description: "Ticket price and any service fee are explained before you authorize payment.",
  },
  {
    icon: Scale,
    title: "Customer-centered",
    description: "Options are discussed around your travel requirements, and the decision is yours.",
  },
  {
    icon: Handshake,
    title: "Honest about what we are",
    description: "An independent agency, not a bus operator and not an official operator site.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[webPageSchema(meta, "AboutPage"), breadcrumbSchema(trail)]} />
      <PageHero
        eyebrow="About us"
        title="Making Bus Ticket Bookings More Accessible."
        description="BookTravelNow was established to provide travelers with a convenient way to explore available intercity bus ticket options and receive personalized booking assistance."
        trail={trail}
        image={{ src: "/images/photos/friends-by-coach.jpg", position: "object-[50%_40%]" }}
      />

      <Section labelledBy="who-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading id="who-title" eyebrow="Who we are" title="An Independent Bus Ticket Booking Service." />
          <div className="space-y-5 text-lg leading-relaxed text-ink/85">
            <p>
              Operated by {siteConfig.parentCompany}, {siteConfig.name} functions as
              an independent travel booking service focused on helping customers
              navigate the reservation process.
            </p>
            <blockquote className="border-l-4 border-gold pl-6 font-heading text-2xl font-extrabold leading-snug text-navy sm:text-3xl">
              We believe booking assistance should be straightforward,
              transparent and centered around the customer&apos;s travel
              requirements.
            </blockquote>
            <p>
              Our booking desk helps customers discuss available ticket options,
              understand applicable pricing and complete eligible reservations
              through accessible booking channels.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="soft" labelledBy="approach-title">
        <SectionHeading id="approach-title" eyebrow="Our approach" title="How We Think About Booking Assistance." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((a) => (
            <FeatureCard key={a.title} {...a} />
          ))}
        </div>
      </Section>

      <Section labelledBy="identity-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="identity-title" eyebrow="Company identity" title="Who Operates BookTravelNow." />
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Brand</dt>
                <dd className="mt-1 text-lg font-semibold text-navy">{siteConfig.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Website</dt>
                <dd className="mt-1 text-lg font-semibold text-navy">{siteConfig.hostname}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Operated by</dt>
                <dd className="mt-1 text-lg font-semibold text-navy">{siteConfig.parentCompany}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Primary market</dt>
                <dd className="mt-1 text-lg font-semibold text-navy">{siteConfig.market}</dd>
              </div>
            </dl>
          </div>
          <Disclosure />
        </div>
      </Section>

      <CtaBand
        title="Talk With Our Booking Desk."
        description="Have a trip in mind? Call us to explore available intercity bus ticket options."
      />
    </>
  );
}
