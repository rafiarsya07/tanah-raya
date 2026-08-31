import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StatBand } from "@/components/ui/Stat";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { IndexList } from "@/components/ui/IndexList";
import { company } from "@/config/company";
import { headlineFigures } from "@/data/enterprise";
import { differentiators } from "@/data/capabilities";
import { JsonLd, breadcrumbSchema, organizationSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Tanah Raya operates as an Indonesian sourcing and procurement partner: position in the chain, operating principles, team functions and the limits of what we claim.",
  alternates: { canonical: "/about" },
};

/** PLACEHOLDER — replace with real people, or remove the section entirely. */
const teamFunctions = [
  { role: "Managing Director", remit: "Commercial strategy, buyer relationships and contracting" },
  { role: "Head of Sourcing", remit: "Supplier mapping, screening and producer relationships" },
  { role: "Quality Coordinator", remit: "Sampling, inspection scheduling and shipment records" },
  { role: "Export Documentation", remit: "Document preparation, review and post-shipment handover" },
];

const principles = [
  { title: "Say what is true at the enquiry stage", body: "If a specification is not achievable at the volume or price under discussion, we say so before quoting. A quotation that unravels at inspection costs the buyer more than a declined enquiry." },
  { title: "Write the specification down", body: "Every mandate starts from parameters agreed in writing. Nothing is sourced against a verbal understanding of what good quality means." },
  { title: "Evidence over assertion", body: "Checks produce records: sample results, weight and moisture readings, photographs taken during loading with seal numbers visible." },
  { title: "One process, every order", body: "Trial containers and repeat schedules run through the same sequence. Buyers should not have to ask which stage their order is at." },
  { title: "Do not overstate what we are", body: "We are a sourcing and procurement company. We do not own mills, warehouses or laboratories, and we are not a certification body." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A sourcing partner positioned between producers and buyers"
        lead={company.descriptionLong}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        backgroundImage="/images/sourcing-origin-landscape.webp"
        facts={[
          { term: "Entity", value: company.legalName },
          { term: "Based", value: `${company.address.city}, ${company.address.country}` },
          { term: "Activity", value: "Sourcing, procurement, export coordination" },
          { term: "Owns production", value: "No — we are not a producer" },
        ]}
      />

      <Section tone="sunken" density="tight">
        <StatBand items={headlineFigures} columns={4} />
      </Section>

      {/* Mission + chain position */}
      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Mission" title="Make Indonesian supply legible to international buyers" />
            <div className="mt-6 space-y-4 text-body text-secondary">
              <p>
                Indonesia produces a great deal of what the world&rsquo;s industrial
                buyers need. What it often lacks, from the buyer&rsquo;s side of the
                screen, is a counterparty who will state a specification plainly,
                check it, and stand behind the record.
              </p>
              <p>
                That gap is the business. We are not trying to be the cheapest
                route to origin. We are trying to be the route where the material
                that arrives is the material that was agreed.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="label text-muted">Where we sit in the chain</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="surface-raised p-5">
                <span className="label text-muted">Upstream</span>
                <p className="mt-2.5 text-h4 text-primary">Producers &amp; collectors</p>
                <p className="mt-2 text-small text-secondary">
                  Mills, carbonisers, fibre and pith processors, pellet plants and
                  agricultural collectors across the production regions.
                </p>
              </div>
              <div className="surface-dark p-5">
                <span className="label text-accent-light">Tanah Raya</span>
                <p className="mt-2.5 text-h4 text-on-dark">Sourcing &amp; coordination</p>
                <p className="mt-2 text-small text-on-dark-2">
                  Requirement qualification, supplier screening, sampling,
                  inspection, loading supervision and documentation.
                </p>
              </div>
              <div className="surface-raised p-5">
                <span className="label text-muted">Downstream</span>
                <p className="mt-2.5 text-h4 text-primary">International buyers</p>
                <p className="mt-2 text-small text-secondary">
                  Energy and biomass buyers, manufacturers, importers and
                  distributors purchasing against a defined specification.
                </p>
              </div>
            </div>

            <div className="media-zoom mt-5 rounded-md">
              <MediaFrame
                src="/images/warehouse-bagged-commodities.webp"
                alt="Bagged commodities on pallets in a storage warehouse before dispatch"
                ratio="aspect-[16/9]"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Principles */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Operating principles"
          title="How we work, stated so you can hold us to it"
          lead="Working commitments rather than values statements. Each describes something we either do on every mandate or do not do at all."
          width="wide"
        />
        <ol className="mt-8 divide-y divide-hairline border-y border-hairline">
          {principles.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={Math.min(i, 4) * 45}
              className="grid gap-x-10 gap-y-2 py-5 lg:grid-cols-12"
            >
              <span className="label pt-1 text-accent lg:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-h3 text-primary lg:col-span-4">{p.title}</h3>
              <p className="text-small text-secondary lg:col-span-7">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Differentiators + team */}
      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Buyer-focused approach" title="What buyers rely on us for" tone="light" />
            <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {differentiators.map((d, i) => (
                <li key={d.title}>
                  <h3 className="flex gap-3 text-h4 text-on-dark">
                    <span className="label pt-1 text-accent-light">{String(i + 1).padStart(2, "0")}</span>
                    {d.title}
                  </h3>
                  <p className="mt-1.5 pl-8 text-small text-on-dark-2">{d.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Team" title="Who you deal with" tone="light" />
            <p className="mt-4 text-small text-on-dark-3">
              Names and direct contacts are added once the client supplies them.
              The functions below describe who a buyer interacts with.
            </p>
            <ul className="mt-5 divide-y divide-ink-line border-t border-ink-line">
              {teamFunctions.map((t) => (
                <li key={t.role} className="py-3.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-h4 text-on-dark">{t.role}</p>
                    <span className="label shrink-0 text-accent-light">Placeholder</span>
                  </div>
                  <p className="mt-1 text-small text-on-dark-2">{t.remit}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="canvas">
        <h2 className="text-h3 text-primary">Explore further</h2>
        <IndexList
          className="mt-4"
          rows={[
            { id: "tech", primary: "Technology & Systems", secondary: "How records are produced and kept", href: "/technology" },
            { id: "esg", primary: "Sustainability & ESG", secondary: "Positions, commitments and stated limits", href: "/sustainability" },
            { id: "loc", primary: "Locations", secondary: "Offices, sourcing regions and loading ports", href: "/locations" },
            { id: "corp", primary: "Corporate Information", secondary: "Entity details and governance", href: "/corporate" },
            { id: "careers", primary: "Careers", secondary: "Open roles and how we work", href: "/careers" },
          ]}
        />
      </Section>

      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([{ label: "Home", href: "/" }, { label: "About", href: "/about" }]),
        ]}
      />
    </>
  );
}
