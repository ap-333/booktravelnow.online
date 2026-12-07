import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { faqGroups } from "@/content/faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CtaBand } from "@/components/CtaBand";

const meta = {
  title: "Bus Booking FAQ | BookTravelNow",
  description:
    "Answers about booking bus tickets with BookTravelNow: availability, charges, confirmation, changes, cancellations, refunds and independent agency status.",
  path: "/faq/",
};
export const metadata = buildMetadata(meta);

const trail = [
  { name: "Home", path: "/" },
  { name: "FAQ", path: "/faq/" },
];

export default function FaqPage() {
  const all = faqGroups.flatMap((g) => g.items);
  return (
    <>
      <JsonLd data={[webPageSchema(meta, "FAQPage"), breadcrumbSchema(trail), faqSchema(all)]} />
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions."
        description="Clear answers about how our independent bus ticket booking desk works."
        trail={trail}
        image={{ src: "/images/photos/traveler-phone-question.jpg", position: "object-[50%_28%]", overlay: 72 }}
      />

      <Section labelledBy="faq-index-title">
        <div>
          <div className="grid gap-10 lg:grid-cols-[250px_1fr] lg:gap-14">
            <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
              <h2 id="faq-index-title" className="font-heading text-sm font-bold uppercase tracking-wider text-brand">
                Topics
              </h2>
              <ul className="mt-3 space-y-1">
                {faqGroups.map((g) => (
                  <li key={g.id}>
                    <a
                      href={`#${g.id}`}
                      className="flex min-h-10 items-center text-[0.95rem] font-medium text-navy hover:text-brand hover:underline"
                    >
                      {g.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-14">
              {faqGroups.map((g) => (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`}>
                  <h2 id={`${g.id}-h`} className="mb-5 font-heading text-2xl font-extrabold text-navy">
                    {g.title}
                  </h2>
                  <FAQAccordion items={g.items} />
                </section>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Still Have a Question?"
        description="Speak with our independent booking team. We are happy to talk through your trip."
      />
    </>
  );
}
