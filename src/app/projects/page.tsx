import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { caseStudies, caseStudyNotice } from "@/data/corporate";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Illustrative sourcing scenarios showing the decisions a mandate turns on: moisture tolerance across a season, specification substitution, supplier repeatability and document sequencing.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="How a sourcing mandate plays out"
        lead="Each scenario below sets out a real failure mode, the approach taken, and what the buyer ended up with. They demonstrate method rather than claim a track record."
        crumbs={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
        facts={[
          { term: "Scenarios", value: `${caseStudies.length} published` },
          { term: "Sectors covered", value: "Biomass, horticulture, filtration, food" },
          { term: "Basis", value: "Illustrative, not completed work" },
          { term: "Client names", value: "Never disclosed" },
        ]}
      />

      <Section tone="canvas">
        <p className="surface-sunken mb-8 p-5 text-small text-secondary">
          <strong className="font-semibold text-primary">Please read.</strong>{" "}
          {caseStudyNotice}
        </p>

        <ul className="space-y-5">
          {caseStudies.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={Math.min(i, 3) * 55}>
              <Link href={`/projects/${c.slug}`} className="cta-arrow surface-raised interactive block p-6 lg:p-8">
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="neutral">{c.sector}</Badge>
                      {c.illustrative && <Badge tone="warning">Illustrative</Badge>}
                    </div>
                    <h2 className="mt-3 text-h2 text-primary">{c.title}</h2>
                    <p className="mt-3 text-body text-secondary">{c.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-small font-medium text-primary">
                      Read the scenario
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </span>
                  </div>

                  <div className="lg:col-span-5">
                    <dl className="divide-y divide-hairline border-t border-hairline">
                      {[
                        { t: "Buyer", v: c.buyerDescriptor },
                        { t: "Region", v: c.region },
                        { t: "Product", v: c.product },
                        { t: "Sector", v: c.sector },
                      ].map((row) => (
                        <div key={row.t} className="flex items-baseline justify-between gap-4 py-2.5">
                          <dt className="label shrink-0 text-muted">{row.t}</dt>
                          <dd className="text-right text-small text-primary">{row.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Case Studies", href: "/projects" }])} />
    </>
  );
}
