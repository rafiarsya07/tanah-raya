import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import type { Crumb } from "@/components/ui/Breadcrumbs";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

/** Shared renderer for the privacy and terms routes. */
export function LegalPage({
  eyebrow,
  title,
  lead,
  updated,
  crumbs,
  sections,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  updated: string;
  crumbs: Crumb[];
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} crumbs={crumbs} />

      <Section tone="canvas" containerSize="narrow">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contents rail */}
          <nav aria-label="On this page" className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="label text-muted">Contents</p>
              <ol className="mt-3 space-y-1.5">
                {sections.map((s, i) => (
                  <li key={s.heading}>
                    <a
                      href={`#legal-${i}`}
                      className="link-underline text-small text-secondary transition-colors hover:text-primary"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="label mt-6 text-muted">Last updated {updated}</p>
            </div>
          </nav>

          <div className="lg:col-span-8">
            <div className="space-y-9">
              {sections.map((section, i) => (
                <section key={section.heading} aria-labelledby={`legal-${i}`}>
                  <h2 id={`legal-${i}`} className="scroll-mt-24 text-h3 text-primary">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((p) => (
                    <p key={p.slice(0, 32)} className="mt-3 text-body text-secondary">
                      {p}
                    </p>
                  ))}

                  {section.list && (
                    <ul className="mt-3 space-y-2">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-3 text-body text-secondary">
                          <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <p className="surface-sunken mt-10 p-5 text-small text-secondary">
              <strong className="font-semibold text-primary">Template notice.</strong>{" "}
              This document is a starting point and has not been reviewed by a
              lawyer. Have it checked against Indonesian law and the requirements
              of the markets you sell into before publishing.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
