import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { sortedArticles } from "@/data/insights";
import { formatDate } from "@/lib/format";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Market Desk",
  description:
    "Practical notes for buyers sourcing Indonesian commodities: supplier evaluation, export documentation, specification parameters, trade terms and pre-loading quality checks.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const [lead, ...rest] = sortedArticles;
  const categories = Array.from(new Set(sortedArticles.map((a) => a.category)));

  return (
    <>
      <PageHero
        eyebrow="Market desk"
        title="Notes for buyers sourcing from Indonesia"
        lead="Practical writing on the questions that come up before a first shipment — how to evaluate a supplier, what the documents actually do, which parameters govern acceptance, and where trade terms move cost and risk."
        crumbs={[{ label: "Home", href: "/" }, { label: "Market Desk" }]}
        facts={[
          { term: "Notes published", value: `${sortedArticles.length}` },
          { term: "Topics", value: categories.slice(0, 2).join(", ") },
          { term: "Audience", value: "Buyers and procurement teams" },
          { term: "Basis", value: "General guidance, not advice" },
        ]}
      />

      <Section tone="canvas">
        {/* Lead note */}
        <Reveal>
          <article className="relative grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="media-zoom rounded-md lg:col-span-6">
              <MediaFrame
                src="/images/sourcing-origin-landscape.webp"
                alt="Indonesian production landscape in a commodity sourcing region"
                ratio="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 560px"
                overlay="soft"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                <span className="text-accent">{lead.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={lead.publishedAt}>{formatDate(lead.publishedAt)}</time>
                <span aria-hidden="true">·</span>
                <span>{lead.readingMinutes} min read</span>
              </div>
              <h2 className="mt-4 text-h1 text-primary">
                <Link href={`/insights/${lead.slug}`} className="after:absolute after:inset-0">
                  {lead.title}
                </Link>
              </h2>
              <p className="mt-4 text-lead text-secondary">{lead.excerpt}</p>
              <span className="cta-arrow mt-6 inline-flex items-center gap-2 text-small font-medium text-primary">
                Read note
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </div>
          </article>
        </Reveal>

        {/* Remaining notes as dense rows */}
        <ul className="mt-14 divide-y divide-hairline border-y border-hairline">
          {rest.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={Math.min(i, 4) * 45}>
              <Link href={`/insights/${a.slug}`} className="cta-arrow interactive-row block rounded-sm px-3 py-5">
                <div className="grid gap-x-8 gap-y-2 lg:grid-cols-12 lg:items-baseline">
                  <div className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-muted lg:col-span-3">
                    <span className="text-accent">{a.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time>
                  </div>

                  <h2 className="text-h3 text-primary lg:col-span-4">{a.title}</h2>

                  <p className="text-small text-secondary lg:col-span-4">{a.excerpt}</p>

                  <div className="flex items-center justify-between gap-3 lg:col-span-1 lg:justify-end">
                    <span className="label text-muted lg:hidden">{a.readingMinutes} min</span>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Market Desk", href: "/insights" }])} />
    </>
  );
}
