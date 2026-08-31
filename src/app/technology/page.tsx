import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { IndexList } from "@/components/ui/IndexList";
import { techPillars } from "@/data/corporate";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Technology & Systems",
  description:
    "Specification control, inspection recording, document sequencing, origin traceability and programme reporting — the systems that turn sourcing work into evidence.",
  alternates: { canonical: "/technology" },
};

const statusTone = {
  "In use": "success",
  "Being established": "warning",
  Planned: "info",
} as const;

export default function TechnologyPage() {
  const inUse = techPillars.filter((p) => p.status === "In use").length;

  return (
    <>
      <PageHero
        eyebrow="Technology &amp; systems"
        title="Systems that turn sourcing work into evidence"
        lead="We are not a software company, and we do not claim a platform we have not built. What follows is how information is actually captured, sequenced and passed to buyers — with each item's status stated plainly."
        crumbs={[{ label: "Home", href: "/" }, { label: "Technology" }]}
        facts={[
          { term: "Systems in use", value: `${inUse} of ${techPillars.length}` },
          { term: "Records produced", value: "At every checkpoint" },
          { term: "Specification", value: "Versioned per mandate" },
          { term: "Buyer portal", value: "Planned, not live" },
        ]}
      />

      <Section tone="canvas">
        <SectionHeading
          eyebrow="Capability register"
          title="What exists today, and what does not"
          lead="Each entry is marked in use, being established, or planned. Nothing on this page describes a capability that is only aspirational without saying so."
          width="wide"
        />

        <ul className="mt-8 space-y-4">
          {techPillars.map((p, i) => (
            <Reveal as="li" key={p.id} delay={Math.min(i, 4) * 45}>
              <article className="surface-raised p-6 lg:p-7">
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <Badge tone={statusTone[p.status]}>{p.status}</Badge>
                    </div>
                    <h3 className="mt-3 text-h3 text-primary">{p.name}</h3>
                    <p className="mt-2.5 text-body text-secondary">{p.summary}</p>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-small text-secondary">{p.detail}</p>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="label text-muted">Covers</p>
                    <ul className="mt-2.5 space-y-1.5">
                      {p.capabilities.map((c) => (
                        <li key={c} className="flex gap-2.5 text-small text-secondary">
                          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Why it matters"
              title="A record is worth more than a recollection"
              tone="light"
            />
            <div className="mt-6 space-y-4 text-body text-on-dark-2">
              <p>
                If a claim arises after arrival, the question is always the same:
                what was agreed, and what was actually loaded. Answering it
                requires a versioned specification and contemporaneous records
                against it.
              </p>
              <p>
                Photographs taken during loading with the container and seal
                numbers visible in frame are worth more than a report written
                afterwards. Everything on this page exists to make that kind of
                evidence routine rather than exceptional.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="label text-on-dark-3">Related</p>
            <IndexList
              className="mt-4"
              tone="dark"
              rows={[
                { id: "q", primary: "Quality & Compliance", secondary: "Checkpoints and document register", href: "/quality" },
                { id: "e", primary: "Export Process", secondary: "Enquiry through post-shipment", href: "/export-process" },
                { id: "s", primary: "Quality & Inspection mandate", secondary: "What the checks produce", href: "/solutions/quality-and-inspection" },
              ]}
            />
          </div>
        </div>
      </Section>

      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Technology", href: "/technology" }])} />
    </>
  );
}
