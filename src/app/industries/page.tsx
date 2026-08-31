import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { industries } from "@/data/enterprise";
import { getProduct } from "@/data/products";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Healthcare projects, edible oils, industrial minerals, manufacturing and established commodity sectors — what each sector buys on and where sourcing goes wrong.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="What each sector actually buys on"
        lead="A specification is set by what a buyer's process needs, not by a commodity grade. These pages set out the parameters each sector works to, and the failure modes we screen for."
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        facts={[
          { term: "Sectors mapped", value: `${industries.length}` },
          { term: "Priority sectors", value: "Healthcare, oils, minerals" },
          { term: "Basis", value: "Buyer-specified requirement" },
          { term: "Outside these sectors", value: "Mandates considered" },
        ]}
      />

      <Section tone="canvas">
        <ul className="space-y-5">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.slug} delay={Math.min(i, 3) * 55}>
              <Link
                href={`/industries/${ind.slug}`}
                className="cta-arrow surface-raised interactive block p-6 lg:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-5">
                    <span className="label text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-2.5 text-h2 text-primary">{ind.name}</h2>
                    <p className="mt-3 text-body text-secondary">{ind.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-small font-medium text-primary">
                      Sector detail
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </span>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="label text-muted">Buys on</p>
                    <ul className="mt-3 space-y-1.5">
                      {ind.buyingCriteria.slice(0, 4).map((c) => (
                        <li key={c.title} className="flex gap-2.5 text-small text-secondary">
                          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                          {c.title}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="label text-muted">Commodities</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {ind.commonProducts.map((slug) => {
                        const p = getProduct(slug);
                        return p ? (
                          <li key={slug}><Badge tone="neutral">{p.name}</Badge></li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="sunken" density="tight">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <SectionHeading
              eyebrow="Outside these sectors"
              title="We take mandates beyond this list"
              lead="Where a written specification and a realistic volume exist, we will assess whether the Indonesian supply base can meet it."
              width="wide"
            />
          </div>
          <Link
            href="/requirements"
            className="cta-arrow link-underline inline-flex shrink-0 items-center gap-2 text-small font-medium text-primary"
          >
            Describe your requirement
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </Section>

      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }])} />
    </>
  );
}
