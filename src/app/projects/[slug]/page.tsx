import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { StatBand } from "@/components/ui/Stat";
import { IndexList } from "@/components/ui/IndexList";
import { RFQSection } from "@/components/sections/RFQSection";

import { getCaseStudy, caseStudySlugs, caseStudies, caseStudyNotice } from "@/data/corporate";
import { getSolution, getIndustry } from "@/data/enterprise";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return { title: "Case study not found" };
  return {
    title: c.title,
    description: c.summary,
    alternates: { canonical: `/projects/${c.slug}` },
    openGraph: { title: c.title, description: c.summary, url: `/projects/${c.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const solution = getSolution(study.relatedSolution);
  const industry = getIndustry(study.relatedIndustry);
  const others = caseStudies.filter((c) => c.slug !== study.slug);

  return (
    <>
      <PageHero
        eyebrow={study.sector}
        title={study.title}
        lead={study.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/projects" },
          { label: "Scenario" },
        ]}
        facts={[
          { term: "Buyer", value: study.buyerDescriptor },
          { term: "Region", value: study.region },
          { term: "Product", value: study.product },
          { term: "Basis", value: study.illustrative ? "Illustrative scenario" : "Completed engagement" },
        ]}
      />

      {study.illustrative && (
        <Section tone="sunken" density="tight">
          <p className="text-small text-secondary">
            <strong className="font-semibold text-primary">Illustrative scenario.</strong>{" "}
            {caseStudyNotice}
          </p>
        </Section>
      )}

      {/* Challenge */}
      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="The problem" title="What the buyer was facing" />
            <div className="mt-6 space-y-4">
              {study.challenge.map((p) => (
                <p key={p.slice(0, 30)} className="text-body text-secondary">{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="media-zoom rounded-md">
              <MediaFrame
                src={study.image}
                alt={study.imageAlt}
                caption={study.imageCaption}
                ratio="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Approach */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Approach"
          title="What was done, and in what order"
          width="wide"
        />
        <ol className="mt-8 divide-y divide-hairline border-y border-hairline">
          {study.approach.map((a, i) => (
            <Reveal
              as="li"
              key={a.title}
              delay={Math.min(i, 3) * 50}
              className="grid gap-x-8 gap-y-2 py-5 lg:grid-cols-12"
            >
              <span className="label pt-1 text-accent lg:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-h3 text-primary lg:col-span-4">{a.title}</h3>
              <p className="text-small text-secondary lg:col-span-7">{a.description}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Outcome */}
      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Outcome" title="What the buyer ended up with" tone="light" />
            <ul className="mt-6 space-y-3">
              {study.outcome.map((o) => (
                <li key={o.slice(0, 30)} className="flex gap-3 text-body text-on-dark-2">
                  <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-accent-light" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <p className="label text-on-dark-3">What was tracked</p>
            <StatBand
              className="mt-6"
              tone="light"
              columns={4}
              items={study.measures.map((m) => ({ value: m.value, label: m.label }))}
            />
          </div>
        </div>
      </Section>

      {/* Related */}
      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2 className="text-h3 text-primary">Related</h2>
            <IndexList
              className="mt-4"
              rows={[
                ...(solution ? [{ id: solution.slug, primary: solution.name, secondary: "Mandate", href: `/solutions/${solution.slug}` }] : []),
                ...(industry ? [{ id: industry.slug, primary: industry.name, secondary: "Sector", href: `/industries/${industry.slug}` }] : []),
              ]}
            />
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-h3 text-primary">Other scenarios</h2>
            <IndexList
              className="mt-4"
              rows={others.map((o) => ({
                id: o.slug,
                primary: o.title,
                secondary: o.sector,
                href: `/projects/${o.slug}`,
              }))}
            />
          </div>
        </div>
      </Section>

      <RFQSection tone="surface" />

      <JsonLd
        data={breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/projects" },
          { label: study.title, href: `/projects/${study.slug}` },
        ])}
      />
    </>
  );
}
