import { Building2, Globe, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CallButton } from "@/components/CallButton";
import { Disclosure } from "@/components/Disclosure";

const meta = {
  title: "Contact Us | BookTravelNow",
  description:
    `Call the BookTravelNow booking desk at ${siteConfig.phoneDisplay} for independent bus ticket booking assistance. Telephone is the fastest way to reach us and the only way to book.`,
  path: "/contact-us/",
};
export const metadata = buildMetadata(meta);

const trail = [
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact-us/" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[webPageSchema(meta, "ContactPage"), breadcrumbSchema(trail)]} />
      <PageHero
        eyebrow="Contact us"
        title="Get in Touch with BookTravelNow."
        description="The fastest way to reach us, and the only way to book, is by telephone. Our booking desk will help you explore available bus ticket options."
        trail={trail}
        image={{ src: "/images/photos/traveler-phone-looking.jpg", position: "object-[50%_30%]" }}
      />

      <Section labelledBy="contact-title">
        <h2 id="contact-title" className="sr-only">Contact details</h2>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-2xl border-2 border-navy bg-white p-8 sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-heading text-2xl font-extrabold text-navy">Booking Desk</h3>
            <p className="mt-2 font-heading text-4xl font-extrabold text-navy sm:text-5xl">
              {siteConfig.phoneDisplay}
            </p>
            <p className="mt-4 max-w-lg leading-relaxed text-ink/80">
              Call to explore available intercity bus ticket options, review
              pricing and get help with eligible reservations, changes and
              cancellations. Calling does not automatically create a
              reservation.
            </p>
            <div className="mt-7">
              <CallButton location="contact" size="xl" label={`Call ${siteConfig.phoneDisplay}`} />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-line bg-soft p-6">
              <div className="flex items-start gap-4">
                <Globe className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Website</h3>
                  <p className="mt-1 text-lg font-semibold text-navy">{siteConfig.hostname}</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-soft p-6">
              <div className="flex items-start gap-4">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Business operator</h3>
                  <p className="mt-1 text-lg font-semibold text-navy">{siteConfig.parentCompany}</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-soft p-6">
              <h3 className="font-heading text-lg font-extrabold text-navy">Before you call</h3>
              <p className="mt-2 leading-relaxed text-ink/85">
                It helps to have your departure and destination cities,
                preferred travel dates and number of passengers ready. If you are
                calling about an existing booking, have your reservation details
                on hand.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft" labelledBy="disclosure-title">
        <Disclosure />
      </Section>
    </>
  );
}
