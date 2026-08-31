import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { DataRows } from "@/components/ui/DataRows";
import { IndexList } from "@/components/ui/IndexList";
import { ButtonLink } from "@/components/ui/Button";
import { RFQSection } from "@/components/sections/RFQSection";

import { getIndustry, industrySlugs, industries, solutions } from "@/data/enterprise";
import { getProduct } from "@/data/products";
import { caseStudies } from "@/data/corporate";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export function generateStaticParams() {
  return industrySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const i = getIndustry(slug);
  if (!i) return { title: "Industry not found" };
  return {
    title: i.name,
    description: i.summary,
    alternates: { canonical: `/industries/${i.slug}` },
    openGraph: { title: i.name, description: i.summary, url: `/industries/${i.slug}` },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const relatedSolutions = solutions.filter((s) => industry.relatedSolutions.includes(s.slug));
  const relatedCases = caseStudies.filter((c) => c.relatedIndustry === industry.slug);
  const otherIndustries = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={industry.name}
        lead={industry.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
        aside={
          <div className="surface-dark p-6">
            <p className="label text-on-dark-3">Typical requirement</p>
            <DataRows className="mt-3" tone="dark" rows={industry.typicalRequirements} />
            <ButtonLink href="#rfq" variant="onDark" className="mt-5 w-full">
              Submit a requirement
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
        }
      />

      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Sector context" title={`Sourcing for ${industry.name.toLowerCase()}`} />
            <div className="mt-6 space-y-4">
              {industry.overview.map((p) => (
                <p key={p.slice(0, 30)} className="text-body text-secondary">{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="media-zoom rounded-md">
              <MediaFrame
                src={industry.image}
                alt={industry.imageAlt}
                caption={industry.imageCaption}
                ratio="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Buying criteria */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Buying criteria"
          title="What decides acceptance in this sector"
          lead="These are the parameters we build a specification around, because they are the ones that determine whether a lot is usable."
          width="wide"
        />
        <ol className="mt-8 divide-y divide-hairline border-y border-hairline">
          {industry.buyingCriteria.map((c, i) => (
            <Reveal
              as="li"
              key={c.title}
              delay={Math.min(i, 3) * 50}
              className="grid gap-x-8 gap-y-2 py-5 lg:grid-cols-12"
            >
              <span className="label pt-1 text-accent lg:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-h3 text-primary lg:col-span-4">{c.title}</h3>
              <p className="text-small text-secondary lg:col-span-7">{c.description}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Failure modes */}
      <Section tone="dark">
        <SectionHeading
          eyebrow="Failure modes"
          title="Where sourcing goes wrong here"
          tone="light"
          lead="Screening is built around these, because they are the problems that actually recur in this sector."
          width="wide"
        />
        <ul className="mt-8 grid gap-8 lg:grid-cols-3">
          {industry.challenges.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 60} className="border-t border-ink-line pt-5">
              <h3 className="text-h3 text-on-dark">{c.title}</h3>
              <p className="mt-2.5 text-small text-on-dark-2">{c.description}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Products + solutions + cases */}
      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2 className="text-h3 text-primary">Commodities we source for this sector</h2>
            <IndexList
              className="mt-4"
              rows={industry.commonProducts.flatMap((s) => {
                const p = getProduct(s);
                return p
                  ? [{ id: p.slug, primary: p.name, secondary: p.keySpec.value, meta: [p.keySpec.label], href: `/products/${p.slug}` }]
                  : [];
              })}
            />
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-h3 text-primary">Mandates commonly engaged</h2>
            <IndexList
              className="mt-4"
              rows={relatedSolutions.map((s) => ({
                id: s.slug,
                primary: s.name,
                secondary: s.category,
                href: `/solutions/${s.slug}`,
              }))}
            />
          </div>
        </div>

        {relatedCases.length > 0 && (
          <div className="mt-12">
            <h2 className="text-h3 text-primary">Related case studies</h2>
            <IndexList
              className="mt-4"
              rows={relatedCases.map((c) => ({
                id: c.slug,
                primary: c.title,
                secondary: c.summary,
                meta: c.illustrative ? ["Illustrative"] : undefined,
                href: `/projects/${c.slug}`,
              }))}
            />
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-h3 text-primary">Other sectors</h2>
          <IndexList
            className="mt-4"
            rows={otherIndustries.map((o) => ({
              id: o.slug,
              primary: o.name,
              secondary: o.summary,
              href: `/industries/${o.slug}`,
            }))}
          />
        </div>
      </Section>

      <RFQSection tone="surface" />

      <JsonLd
        data={breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name, href: `/industries/${industry.slug}` },
        ])}
      />
    </>
  );
}
