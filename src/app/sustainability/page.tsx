import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StatBand } from "@/components/ui/Stat";
import { IndexList } from "@/components/ui/IndexList";
import { esgPillars, sustainabilityFigures } from "@/data/corporate";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Sustainability & ESG",
  description:
    "Material circularity, supplier conduct, environmental practice and governance — our positions, the commitments behind them, and the limits of what we can evidence.",
  alternates: { canonical: "/sustainability" },
};

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Sustainability &amp; ESG"
        title="Positions we hold, and what we can actually evidence"
        lead="Most of what we source is a processing residue rather than a primary crop. That is a real advantage, and it is also not a substitute for certification we do not hold. Both are stated here."
        crumbs={[{ label: "Home", href: "/" }, { label: "Sustainability" }]}
        facts={[
          { term: "Primary material", value: "Processing residue" },
          { term: "Chain-of-custody cert.", value: "Not held" },
          { term: "Carbon figure", value: "Not yet published" },
          { term: "Supplier screening", value: "Before first shipment" },
        ]}
      />

      <Section tone="sunken" density="tight">
        <StatBand items={sustainabilityFigures} columns={4} />
      </Section>

      <Section tone="canvas">
        <SectionHeading
          eyebrow="Four pillars"
          title="Where we have influence, and where we do not"
          lead="Each pillar states a position, the commitments that follow from it, and — deliberately — the limit of what we can claim."
          width="wide"
        />

        <div className="mt-8 space-y-4">
          {esgPillars.map((pillar, i) => (
            <Reveal key={pillar.id} delay={Math.min(i, 3) * 50}>
              <article className="surface-raised p-6 lg:p-8">
                <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-5">
                    <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2.5 text-h2 text-primary">{pillar.name}</h3>
                    <p className="mt-3 text-body text-secondary">{pillar.position}</p>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="label text-muted">Commitments</p>
                    <ul className="mt-3 space-y-2">
                      {pillar.commitments.map((c) => (
                        <li key={c} className="flex gap-2.5 text-small text-secondary">
                          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3">
                    <div className="surface-sunken h-full p-4">
                      <p className="label text-muted">The limit</p>
                      <p className="mt-2.5 text-small text-secondary">{pillar.limits}</p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="On reporting"
              title="Why there is no carbon figure on this page"
              tone="light"
            />
            <div className="mt-6 space-y-4 text-body text-on-dark-2">
              <p>
                A company footprint figure is straightforward to produce and very
                easy to produce badly. Scope boundaries, allocation between a
                residue and its parent product, and upstream data quality all
                change the answer by more than the number would suggest.
              </p>
              <p>
                A measurement framework is being established. Until it produces
                something we would defend to a buyer&rsquo;s auditor, we would rather
                publish nothing than publish an unverified number — which is the
                same standard we apply to specifications.
              </p>
              <p>
                Where a buyer tracks supply-chain emissions, we provide
                shipment-level data — route, mode, weight and packaging — so
                their own model can use real inputs from our leg of the chain.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="label text-on-dark-3">Related</p>
            <IndexList
              className="mt-4"
              tone="dark"
              rows={[
                { id: "tech", primary: "Technology & Systems", secondary: "How traceability evidence is captured", href: "/technology" },
                { id: "q", primary: "Quality & Compliance", secondary: "Inspection, documents and traceability limits", href: "/quality" },
                { id: "corp", primary: "Corporate Information", secondary: "Entity, governance and due diligence", href: "/corporate" },
              ]}
            />
          </div>
        </div>
      </Section>

      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Sustainability", href: "/sustainability" }])} />
    </>
  );
}
