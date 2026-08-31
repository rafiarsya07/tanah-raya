import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureRow } from "@/components/ui/FeatureRow";
import { Reveal } from "@/components/ui/Reveal";
import { StatBand } from "@/components/ui/Stat";
import { solutions, operationalFigures } from "@/data/enterprise";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Five sourcing mandates: procurement, quality and inspection, export management, private label and contract sourcing, and supply programme management.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Five mandates, each with a defined output"
        lead="You engage us on a specific mandate rather than an open-ended retainer. Each has deliverables you can point at, and a sequence that does not change between a trial container and a repeat programme."
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        facts={[
          { term: "Mandates", value: "5 distinct engagements" },
          { term: "Procurement stages", value: "8, applied to every order" },
          { term: "Quality checkpoints", value: "7, each producing a record" },
          { term: "Basis", value: "Written specification, always" },
        ]}
        backgroundImage="/images/port-container-terminal.webp"
      />

      <Section tone="sunken" density="tight">
        <StatBand items={operationalFigures} columns={4} />
      </Section>

      <Section tone="canvas">
        <div className="space-y-16 lg:space-y-24">
          {solutions.map((s, i) => (
            <Reveal key={s.slug}>
              <FeatureRow
                index={i + 1}
                eyebrow={s.category}
                title={s.name}
                body={s.summary}
                points={s.outcomes}
                href={`/solutions/${s.slug}`}
                linkLabel={`About ${s.shortName.toLowerCase()}`}
                image={s.image}
                imageAlt={s.imageAlt}
                imageCaption={s.imageCaption}
                reverse={i % 2 === 1}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="dark" density="normal">
        <SectionHeading
          eyebrow="Scope"
          title="What these mandates are not"
          tone="light"
          lead="Being explicit about the boundary is more useful to a buyer than an open-ended capability claim."
          width="wide"
        />
        <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "We do not hold stock or sell from inventory.",
            "We do not own production, milling or warehousing facilities.",
            "We do not operate a laboratory, and we do not issue certificates.",
            "We are not the carrier and not an accredited inspection body.",
            "We do not guarantee customs clearance in any destination.",
            "We do not guarantee a specification before sampling and written approval.",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-small text-on-dark-2">
              <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent-light" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }])} />
    </>
  );
}
