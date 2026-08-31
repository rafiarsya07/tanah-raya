import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { RFQSection } from "@/components/sections/RFQSection";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DataRows } from "@/components/ui/DataRows";
import { getOpportunity, opportunitySlugs } from "@/data/opportunities";

export function generateStaticParams() {
  return opportunitySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getOpportunity(slug);
  return item
    ? { title: item.title, description: item.summary, alternates: { canonical: `/opportunities/${item.slug}` } }
    : { title: "Opportunity not found" };
}

export default async function OpportunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getOpportunity(slug);
  if (!item) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${item.status} · ${item.reference}`}
        title={item.title}
        lead={item.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Opportunities", href: "/opportunities" },
          { label: item.reference },
        ]}
        facts={[
          { term: "Industry", value: item.industry },
          { term: "Origin", value: item.origin },
          { term: "Volume", value: item.volume },
          { term: "Updated", value: item.updated },
        ]}
      />

      <Section tone="canvas">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Requirement" title="What the mandate currently calls for" />
            <ul className="mt-7 space-y-3">
              {item.specification.map((line) => (
                <li key={line} className="flex gap-3 text-body text-secondary">
                  <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="surface-raised p-6 lg:col-span-5">
            <DataRows
              rows={[
                { term: "Status", value: item.status },
                { term: "Destination", value: item.destination },
                { term: "Contract", value: item.contract },
                { term: "Commercial", value: item.commercial },
                { term: "Documents", value: item.documentStatus },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Qualification" title="What we need from a counterparty" />
            <ol className="mt-6 divide-y divide-hairline">
              {item.requiredFromCounterparty.map((line, index) => (
                <li key={line} className="flex gap-4 py-3.5">
                  <span className="label pt-1 text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-small text-secondary">{line}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading eyebrow="Process" title="How the opportunity progresses" />
            <ol className="mt-6 divide-y divide-hairline">
              {item.process.map((line, index) => (
                <li key={line} className="flex items-center gap-4 py-3.5">
                  <span className="label text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-h4 text-primary">{line}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className="mt-10 border-l-2 border-accent bg-white px-5 py-4 text-small text-secondary">
          {item.disclaimer}
        </p>
      </Section>

      <RFQSection defaultProduct={item.category} />
    </>
  );
}
