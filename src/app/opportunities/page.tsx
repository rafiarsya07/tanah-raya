import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { opportunities, type OpportunityStatus } from "@/data/opportunities";

export const metadata: Metadata = {
  title: "Opportunity Desk",
  description:
    "Sanitised active requirements, sourcing mandates, indicative offers and partner opportunities coordinated by Tanah Raya.",
  alternates: { canonical: "/opportunities" },
};

const statusTone: Record<OpportunityStatus, "success" | "accent" | "warning" | "info" | "neutral"> = {
  "Active requirement": "success",
  "Sourcing mandate": "accent",
  "Indicative offer": "warning",
  "Under document review": "info",
  "Partner opportunity": "accent",
  "Closed / archived": "neutral",
};

export default function OpportunitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Opportunity desk"
        title="Mandates with their status stated plainly"
        lead="This desk separates active requirements, indicative offers and document-review work. Sensitive counterparties, private documents, phone numbers and unverified pricing are never published."
        crumbs={[{ label: "Home", href: "/" }, { label: "Opportunities" }]}
        facts={[
          { term: "Published", value: `${opportunities.length} sanitised opportunities` },
          { term: "Audience", value: "Qualified buyers and partners" },
          { term: "Prices", value: "Only in valid written offers" },
          { term: "Documents", value: "Shared after qualification" },
        ]}
      />

      <Section tone="canvas">
        <div className="surface-sunken mb-8 p-5 text-small text-secondary">
          <strong className="font-semibold text-primary">Important.</strong>{" "}
          Publication is not proof of award, allocation, exclusivity or authority to contract. Every item remains subject to counterparty and document verification.
        </div>

        <ul className="space-y-5">
          {opportunities.map((item, index) => (
            <Reveal as="li" key={item.slug} delay={Math.min(index, 3) * 55}>
              <Link href={`/opportunities/${item.slug}`} className="cta-arrow surface-raised interactive block p-6 lg:p-8">
                <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={statusTone[item.status]}>{item.status}</Badge>
                      <span className="label text-muted">{item.reference}</span>
                    </div>
                    <h2 className="mt-4 text-h2 text-primary">{item.title}</h2>
                    <p className="mt-3 max-w-2xl text-body text-secondary">{item.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-small font-medium text-primary">
                      Review opportunity <ArrowRight aria-hidden="true" className="size-4" />
                    </span>
                  </div>
                  <dl className="divide-y divide-hairline border-t border-hairline lg:col-span-5">
                    {[
                      ["Industry", item.industry],
                      ["Category", item.category],
                      ["Volume", item.volume],
                      ["Document status", item.documentStatus],
                    ].map(([term, value]) => (
                      <div key={term} className="flex items-baseline justify-between gap-4 py-2.5">
                        <dt className="label shrink-0 text-muted">{term}</dt>
                        <dd className="text-right text-small text-primary">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}

