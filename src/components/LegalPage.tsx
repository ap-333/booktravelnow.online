import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { InlineCallLink } from "@/components/InlineCallLink";

export type LegalSection = { id: string; heading: string; body: ReactNode };

type Props = {
  title: string;
  description: string;
  path: string;
  intro: ReactNode;
  sections: LegalSection[];
};

/** Shared layout for policy pages: header, contents list, long-form body. */
export function LegalPage({ title, description, path, intro, sections }: Props) {
  const trail = [
    { name: "Home", path: "/" },
    { name: title, path },
  ];
  return (
    <>
      <JsonLd data={[webPageSchema({ title, description, path }), breadcrumbSchema(trail)]} />
      <PageHero title={title} description={description} trail={trail}>
        <p className="mt-6 text-sm text-white/70">Last updated: {siteConfig.legalLastUpdated}</p>
      </PageHero>

      <Section labelledBy="legal-contents">
        <div className="grid gap-10 lg:grid-cols-[250px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="legal-contents" className="font-heading text-sm font-bold uppercase tracking-wider text-brand">
              On this page
            </h2>
            <ol className="mt-3 space-y-1">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex min-h-9 items-start gap-2 py-1 text-[0.95rem] text-navy hover:text-brand hover:underline"
                  >
                    <span className="text-muted">{i + 1}.</span>
                    <span>{s.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="prose-legal max-w-3xl">
            <div className="text-lg">{intro}</div>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>
                  {i + 1}. {s.heading}
                </h2>
                {s.body}
              </section>
            ))}
            <h2>Questions</h2>
            <p>
              To ask about this page, call our booking desk at <InlineCallLink />.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
