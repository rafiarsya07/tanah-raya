import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { IndexList } from "@/components/ui/IndexList";
import { ButtonLink } from "@/components/ui/Button";
import { RFQSection } from "@/components/sections/RFQSection";

import { getSolution, solutionSlugs, solutions, industries } from "@/data/enterprise";
import { JsonLd, breadcrumbSchema, serviceSchema } from "@/lib/structured-data";

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return { title: "Solution not found" };
  return {
    title: s.name,
    description: s.summary,
    alternates: { canonical: `/solutions/${s.slug}` },
    openGraph: { title: s.name, description: s.summary, url: `/solutions/${s.slug}` },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const related = industries.filter((i) => solution.relatedIndustries.includes(i.slug));
  const others = solutions.filter((s) => s.slug !== solution.slug);

  return (
    <>
      <PageHero
        eyebrow={solution.category}
        title={solution.name}
        lead={solution.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions" },
          { label: solution.shortName },
        ]}
        aside={
          <div className="surface-dark p-6">
            <p className="label text-on-dark-3">What you receive</p>
            <ul className="mt-4 divide-y divide-ink-line">
              {solution.deliverables.map((d) => (
                <li key={d.title} className="py-2.5">
                  <p className="text-h4 text-on-dark">{d.title}</p>
                </li>
              ))}
            </ul>
            <ButtonLink href="#rfq" variant="onDark" className="mt-5 w-full">
              Submit a requirement
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
        }
      />

      {/* Overview + outcomes */}
      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Overview" title="What this mandate covers" />
            <div className="mt-6 space-y-4">
              {solution.overview.map((p) => (
                <p key={p.slice(0, 30)} className="text-body text-secondary">{p}</p>
              ))}
            </div>

            <h3 className="mt-9 text-h3 text-primary">Outcomes</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {solution.outcomes.map((o) => (
                <li key={o} className="flex gap-2.5 text-small text-secondary">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="media-zoom rounded-md">
              <MediaFrame
                src={solution.image}
                alt={solution.imageAlt}
                caption={solution.imageCaption}
                ratio="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>
            <div className="surface-raised mt-5 p-5">
              <p className="label text-muted">Commonly engaged by</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {solution.suitedTo.map((t) => (
                  <li key={t}><Badge tone="neutral">{t}</Badge></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Deliverables — dense rows */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Deliverables"
          title="What lands on your desk"
          lead="Each item below is produced as part of the mandate, not offered as an optional extra."
          width="wide"
        />
        <ol className="mt-8 divide-y divide-hairline border-y border-hairline">
          {solution.deliverables.map((d, i) => (
            <Reveal
              as="li"
              key={d.title}
              delay={Math.min(i, 4) * 45}
              className="grid gap-x-8 gap-y-2 py-5 lg:grid-cols-12"
            >
              <span className="label pt-1 text-accent lg:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-h3 text-primary lg:col-span-4">{d.title}</h3>
              <p className="text-small text-secondary lg:col-span-7">{d.description}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Process */}
      <Section tone="dark">
        <SectionHeading
          eyebrow="Sequence"
          title="How the mandate runs"
          tone="light"
          width="wide"
        />
        <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {solution.process.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 55} className="border-t border-ink-line pt-4">
              <span className="label text-accent-light">Step {String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2.5 text-h4 text-on-dark">{p.title}</h3>
              <p className="mt-1.5 text-small text-on-dark-2">{p.description}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Related industries + other solutions */}
      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {related.length > 0 && (
            <div className="lg:col-span-6">
              <h2 className="text-h3 text-primary">Sectors that engage this mandate</h2>
              <IndexList
                className="mt-4"
                rows={related.map((r) => ({
                  id: r.slug,
                  primary: r.name,
                  secondary: r.summary,
                  href: `/industries/${r.slug}`,
                }))}
              />
            </div>
          )}
          <div className="lg:col-span-6">
            <h2 className="text-h3 text-primary">Other mandates</h2>
            <IndexList
              className="mt-4"
              rows={others.map((o) => ({
                id: o.slug,
                primary: o.name,
                secondary: o.category,
                href: `/solutions/${o.slug}`,
              }))}
            />
          </div>
        </div>
      </Section>

      <RFQSection tone="surface" />

      <JsonLd
        data={[
          serviceSchema(solution.name, solution.summary, `/solutions/${solution.slug}`),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Solutions", href: "/solutions" },
            { label: solution.name, href: `/solutions/${solution.slug}` },
          ]),
        ]}
      />
    </>
  );
}
