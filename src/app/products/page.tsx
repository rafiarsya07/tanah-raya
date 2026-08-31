import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { IndexList } from "@/components/ui/IndexList";
import { products, specDisclaimer } from "@/data/products";
import { industries } from "@/data/enterprise";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Palm kernel shell, coconut shell charcoal, coconut fiber, cocopeat, wood pellets and agricultural commodities — sourced to a written specification, not sold from stock.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Sourcing range"
        lead="Six commodity lines sourced through a screened supplier network. Nothing here is held stock — each line is sourced against parameters agreed in writing before we quote."
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        facts={[
          { term: "Commodity lines", value: `${products.length}` },
          { term: "Basis", value: "Sourced to requirement" },
          { term: "Held inventory", value: "None" },
          { term: "Specification", value: "Agreed before quotation" },
        ]}
        backgroundImage="/images/warehouse-bagged-commodities.webp"
      />

      {/* Editorial rows — each product gets real weight, not a uniform tile */}
      <Section tone="canvas">
        <ul className="space-y-5">
          {products.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={Math.min(i, 3) * 50}>
              <article className="surface-raised interactive relative overflow-hidden">
                <div className="grid lg:grid-cols-12">
                  <div className="media-zoom lg:col-span-4">
                    <MediaFrame
                      src={p.image}
                      alt={p.imageAlt}
                      caption={p.placeholderCaption}
                      ratio="aspect-[16/10] lg:aspect-auto lg:h-full"
                      sizes="(max-width: 1024px) 100vw, 380px"
                      rounded={false}
                    />
                  </div>

                  <div className="grid gap-6 p-6 lg:col-span-8 lg:grid-cols-12 lg:gap-8 lg:p-8">
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="label text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <Badge tone="neutral">{p.category}</Badge>
                      </div>
                      <h2 className="mt-3 text-h2 text-primary">
                        <Link href={`/products/${p.slug}`} className="after:absolute after:inset-0">
                          {p.name}
                        </Link>
                      </h2>
                      <p className="mt-2.5 text-body text-secondary">{p.summary}</p>
                      <span className="cta-arrow mt-5 inline-flex items-center gap-2 text-small font-medium text-primary">
                        Specification &amp; grades
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </span>
                    </div>

                    <dl className="divide-y divide-hairline border-t border-hairline lg:col-span-5 lg:border-t-0">
                      {[
                        { t: p.keySpec.label, v: p.keySpec.value },
                        { t: "Origin", v: p.origin },
                        { t: "Shipment", v: p.shipmentFormat },
                        { t: "Applications", v: p.applications.slice(0, 2).join(", ") },
                      ].map((row) => (
                        <div key={row.t} className="flex items-baseline justify-between gap-4 py-2.5">
                          <dt className="label shrink-0 text-muted">{row.t}</dt>
                          <dd className="text-right text-small text-primary">{row.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <p className="surface-sunken mt-8 p-5 text-small text-secondary">{specDisclaimer}</p>
      </Section>

      {/* Route buyers by sector */}
      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="By sector"
              title="Not sure which line fits?"
              lead="Each industry page sets out the parameters that sector actually buys on, and which commodities meet them."
            />
          </div>
          <div className="lg:col-span-8">
            <IndexList
              rows={industries.map((ind) => ({
                id: ind.slug,
                primary: ind.name,
                secondary: ind.summary,
                meta: [`${ind.commonProducts.length} commodities`],
                href: `/industries/${ind.slug}`,
              }))}
            />
          </div>
        </div>
      </Section>

      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Products", href: "/products" }])} />
    </>
  );
}
