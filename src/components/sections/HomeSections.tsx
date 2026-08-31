import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { StatBand } from "@/components/ui/Stat";
import { IndexList } from "@/components/ui/IndexList";
import { FeatureRow } from "@/components/ui/FeatureRow";
import { Badge } from "@/components/ui/Badge";

import { products } from "@/data/products";
import { solutions, industries, headlineFigures } from "@/data/enterprise";
import { caseStudies } from "@/data/corporate";
import { procurementSteps, qualitySteps, differentiators } from "@/data/capabilities";
import { exportRegions, incoterms, loadingPorts } from "@/data/markets";
import { sortedArticles } from "@/data/insights";
import { formatDate } from "@/lib/format";

/* ==========================================================================
   1. CAPABILITY BAND
   ========================================================================== */

export function CapabilityBand() {
  return (
    <Section tone="sunken" density="tight" aria-labelledby="capability-heading">
      <h2 id="capability-heading" className="sr-only">
        Capability at a glance
      </h2>
      <StatBand items={headlineFigures} tone="dark" columns={4} />
    </Section>
  );
}

/* ==========================================================================
   2. SOLUTIONS — alternating editorial rows, not a card grid
   ========================================================================== */

export function SolutionsOverview() {
  const featured = solutions.slice(0, 3);

  return (
    <Section tone="canvas" aria-labelledby="solutions-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="solutions-heading"
          eyebrow="Solutions"
          title="Five mandates, each with a defined output"
          lead="You engage us on a specific mandate rather than a vague retainer. Each one has deliverables you can point at."
          width="wide"
        />
        <ButtonLink href="/solutions" variant="secondary" className="shrink-0 self-start lg:self-auto">
          All solutions
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </div>

      <div className="mt-12 space-y-14 lg:space-y-20">
        {featured.map((s, i) => (
          <Reveal key={s.slug}>
            <FeatureRow
              index={i + 1}
              eyebrow={s.category}
              title={s.name}
              body={s.summary}
              points={s.outcomes.slice(0, 4)}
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

      <div className="mt-14 lg:mt-20">
        <p className="label text-muted">Also available</p>
        <IndexList
          className="mt-3"
          rows={solutions.slice(3).map((s) => ({
            id: s.slug,
            primary: s.name,
            secondary: s.summary,
            meta: [s.category],
            href: `/solutions/${s.slug}`,
          }))}
        />
      </div>
    </Section>
  );
}

/* ==========================================================================
   3. INDUSTRIES
   ========================================================================== */

export function IndustriesOverview() {
  return (
    <Section tone="dark" aria-labelledby="industries-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading
            id="industries-heading"
            eyebrow="Industries"
            title="What each sector actually buys on"
            lead="A specification is set by what the buyer's process needs, not by a commodity grade. We work from the former."
            tone="light"
          />
          <ButtonLink href="/industries" variant="onDarkGhost" className="mt-7">
            All industries
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>

        <div className="lg:col-span-8">
          <ul className="grid gap-3 sm:grid-cols-2">
            {industries.map((ind, i) => (
              <Reveal as="li" key={ind.slug} delay={(i % 2) * 60} className="overflow-hidden rounded-md bg-ink-2">
                <Link
                  href={`/industries/${ind.slug}`}
                  className="cta-arrow interactive-dark group flex h-full flex-col justify-between p-6"
                >
                  <div>
                    {ind.image && (
                      <div className="-mx-6 -mt-6 mb-5 overflow-hidden">
                        <MediaFrame
                          src={ind.image}
                          alt={ind.imageAlt}
                          ratio="aspect-[16/9]"
                          sizes="(max-width: 640px) 100vw, 50vw"
                          imageClassName="transition-transform duration-700 group-hover:scale-[1.035]"
                          overlay="soft"
                          rounded={false}
                        />
                      </div>
                    )}
                    <h3 className="text-h3 text-on-dark">{ind.name}</h3>
                    <p className="mt-2.5 text-small text-on-dark-2">{ind.summary}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <span className="label text-on-dark-3">
                      {ind.commonProducts.length} product{ind.commonProducts.length > 1 ? "s" : ""}
                    </span>
                    <ArrowRight aria-hidden="true" className="size-4 text-accent-light" />
                  </div>
                </Link>
              </Reveal>
            ))}

            <li className="hidden rounded-md bg-ink-2 p-6 sm:block">
              <p className="label text-on-dark-3">Not listed?</p>
              <p className="mt-2.5 text-small text-on-dark-2">
                We take sourcing mandates outside these sectors where a written
                specification and a realistic volume exist.
              </p>
              <Link
                href="/requirements"
                className="link-underline mt-4 inline-block text-small font-medium text-on-dark"
              >
                Describe your requirement
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================================
   4. PRODUCTS — dense catalogue table
   ========================================================================== */

export function ProductsOverview() {
  return (
    <Section tone="canvas" aria-labelledby="products-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="products-heading"
          eyebrow="Products"
          title="Sourcing range"
          lead="Available through a verified supplier network, not from held stock. Every line is sourced against parameters agreed before we quote."
          width="wide"
        />
        <ButtonLink href="/products" variant="secondary" className="shrink-0 self-start lg:self-auto">
          Product catalogue
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="hidden md:block">
            <table className="w-full text-left">
              <caption className="sr-only">
                Commodity range with origin and key specification
              </caption>
              <thead>
                <tr className="border-b border-hairline-strong">
                  <th scope="col" className="label pb-3 pr-4 text-muted">Commodity</th>
                  <th scope="col" className="label pb-3 pr-4 text-muted">Key parameter</th>
                  <th scope="col" className="label pb-3 text-muted">Shipment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {products.map((p) => (
                  <tr key={p.slug} className="interactive-row">
                    <th scope="row" className="py-3.5 pr-4 align-top">
                      <Link
                        href={`/products/${p.slug}`}
                        className="link-underline text-h4 font-semibold text-primary"
                      >
                        {p.name}
                      </Link>
                      <span className="mt-0.5 block text-micro font-normal text-muted">
                        {p.origin}
                      </span>
                    </th>
                    <td className="py-3.5 pr-4 align-top text-small">
                      <span className="block text-primary">{p.keySpec.value}</span>
                      <span className="mt-0.5 block text-micro text-muted">{p.keySpec.label}</span>
                    </td>
                    <td className="py-3.5 align-top text-small text-secondary">
                      {p.shipmentFormat}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-hairline border-y border-hairline md:hidden">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="interactive-row block rounded-sm px-2 py-4">
                  <span className="block text-h4 text-primary">{p.name}</span>
                  <span className="mt-1 block text-small text-secondary">
                    {p.keySpec.label}: {p.keySpec.value}
                  </span>
                  <span className="mt-0.5 block text-micro text-muted">{p.origin}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="media-zoom rounded-md">
            <MediaFrame
              src="/images/warehouse-bagged-commodities.webp"
              alt="Bagged commodities stacked on pallets inside an export warehouse"
              ratio="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 460px"
            />
          </div>
          <p className="mt-5 text-small text-secondary">
            Specification ranges published on each product page are typical or
            target values for the commodity class. Final parameters depend on
            supplier confirmation and the terms agreed in writing.
          </p>
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================================
   5. PROCESS
   ========================================================================== */

export function ProcessOverview() {
  return (
    <Section tone="surface" aria-labelledby="process-heading">
      <SectionHeading
        id="process-heading"
        eyebrow="How a mandate runs"
        title="Two sequences, applied to every order"
        lead="A trial container runs through the same stages as a repeat programme. Consistency is the product."
        width="wide"
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="flex items-baseline justify-between gap-4 border-b border-hairline-strong pb-3">
            <h3 className="text-h3 text-primary">Procurement</h3>
            <span className="label text-muted">8 stages</span>
          </div>
          <ol className="divide-y divide-hairline">
            {procurementSteps.map((step, i) => (
              <li key={step.id} className="flex gap-4 py-3">
                <span className="label w-6 shrink-0 pt-1 text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-h4 text-primary">{step.title}</p>
                  <p className="mt-1 text-small text-secondary">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/solutions/sourcing-and-procurement"
            className="cta-arrow link-underline mt-5 inline-flex items-center gap-2 text-small font-medium text-primary"
          >
            Procurement in detail
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-4 border-b border-hairline-strong pb-3">
            <h3 className="text-h3 text-primary">Quality</h3>
            <span className="label text-muted">7 checkpoints</span>
          </div>
          <ol className="divide-y divide-hairline">
            {qualitySteps.map((step, i) => (
              <li key={step.id} className="flex gap-4 py-3">
                <span className="label w-6 shrink-0 pt-1 text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-h4 text-primary">{step.title}</p>
                  <p className="mt-1 text-small text-secondary">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/quality"
            className="cta-arrow link-underline mt-5 inline-flex items-center gap-2 text-small font-medium text-primary"
          >
            Quality &amp; compliance
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================================
   6. CASE STUDIES
   ========================================================================== */

export function CaseStudiesPreview() {
  const featured = caseStudies.slice(0, 3);

  return (
    <Section tone="canvas" aria-labelledby="cases-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="cases-heading"
          eyebrow="Case studies"
          title="How a mandate plays out"
          lead="Illustrative scenarios showing the decisions a sourcing mandate turns on, and what each stage produces."
          width="wide"
        />
        <ButtonLink href="/projects" variant="secondary" className="shrink-0 self-start lg:self-auto">
          All case studies
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </div>

      <ul className="mt-10 grid gap-5 lg:grid-cols-3">
        {featured.map((c, i) => (
          <Reveal as="li" key={c.slug} delay={i * 60}>
            <article className="surface-raised interactive relative flex h-full flex-col p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="neutral">{c.sector}</Badge>
                {c.illustrative && <Badge tone="warning">Illustrative</Badge>}
              </div>

              <h3 className="mt-4 text-h3 text-primary">
                <Link href={`/projects/${c.slug}`} className="after:absolute after:inset-0">
                  {c.title}
                </Link>
              </h3>

              <p className="mt-3 flex-1 text-small text-secondary">{c.summary}</p>

              <dl className="mt-5 space-y-1.5 border-t border-hairline pt-4 text-micro">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Buyer</dt>
                  <dd className="text-right text-secondary">{c.buyerDescriptor}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Product</dt>
                  <dd className="text-right text-secondary">{c.product}</dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/* ==========================================================================
   7. MARKETS
   ========================================================================== */

export function MarketsBand() {
  return (
    <Section tone="dark" aria-labelledby="markets-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-3">
          <SectionHeading
            id="markets-heading"
            eyebrow="Markets &amp; shipment"
            title="Where we ship, and on what terms"
            tone="light"
          />
          <p className="mt-4 text-small text-on-dark-3">
            We do not publish shipment volumes, buyer counts or countries-served
            figures. These are regions we actively source for and the commercial
            mechanics we support.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3 lg:col-span-9">
          <div>
            <h3 className="label border-b border-ink-line pb-2.5 text-on-dark-3">Export regions</h3>
            <ul className="divide-y divide-ink-line">
              {exportRegions.map((r) => (
                <li key={r.region} className="py-2.5">
                  <p className="text-h4 text-on-dark">{r.region}</p>
                  <p className="mt-0.5 text-micro text-on-dark-3">{r.note}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label border-b border-ink-line pb-2.5 text-on-dark-3">Incoterm support</h3>
            <ul className="divide-y divide-ink-line">
              {incoterms.map((t) => (
                <li key={t.code} className="py-2.5">
                  <p className="text-h4 text-on-dark">
                    <span className="font-mono text-accent-light">{t.code}</span> {t.name}
                  </p>
                  <p className="mt-0.5 text-micro text-on-dark-3">{t.note}</p>
                </li>
              ))}
            </ul>
            <Link
              href="/export-process"
              className="link-underline mt-4 inline-block text-small font-medium text-on-dark"
            >
              Export process
            </Link>
          </div>

          <div>
            <h3 className="label border-b border-ink-line pb-2.5 text-on-dark-3">Loading ports</h3>
            <ul className="divide-y divide-ink-line">
              {loadingPorts.map((port) => {
                const [name, region] = port.split(", ");
                return (
                  <li key={port} className="py-2.5">
                    <p className="text-h4 text-on-dark">{name}</p>
                    <p className="mt-0.5 text-micro text-on-dark-3">{region}</p>
                  </li>
                );
              })}
            </ul>
            <Link
              href="/locations"
              className="link-underline mt-4 inline-block text-small font-medium text-on-dark"
            >
              All locations
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================================
   8. DIFFERENTIATORS
   ========================================================================== */

export function WhyUs() {
  return (
    <Section tone="surface" aria-labelledby="why-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading
            id="why-heading"
            eyebrow="Why Tanah Raya"
            title="Working commitments, not claims"
            lead="No awards, no invented history, no unverifiable certifications. These are things we do on every mandate and can be held to."
          />
          <ButtonLink href="/about" variant="secondary" className="mt-7">
            About the company
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>

        <ul className="grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:col-span-8">
          {differentiators.map((d, i) => (
            <Reveal as="li" key={d.title} delay={(i % 2) * 60}>
              <h3 className="flex gap-3 text-h4 text-primary">
                <span className="label pt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
                {d.title}
              </h3>
              <p className="mt-2 pl-8 text-small text-secondary">{d.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ==========================================================================
   9. MARKET DESK PREVIEW
   ========================================================================== */

export function InsightsPreview() {
  const [lead, ...rest] = sortedArticles.slice(0, 4);

  return (
    <Section tone="canvas" aria-labelledby="insights-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="insights-heading"
          eyebrow="Market desk"
          title="Notes for buyers sourcing from Indonesia"
          lead="Practical writing on specifications, documentation and trade terms — the questions that come up before a first shipment."
          width="wide"
        />
        <ButtonLink href="/insights" variant="secondary" className="shrink-0 self-start lg:self-auto">
          All notes
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-6">
          <article className="relative">
            <div className="media-zoom rounded-md">
              <MediaFrame
                src="/images/sourcing-origin-landscape.webp"
                alt="Indonesian production landscape in a commodity sourcing region"
                ratio="aspect-[16/9]"
                sizes="(max-width: 1024px) 100vw, 560px"
                overlay="soft"
              />
            </div>
            <div className="label mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
              <span className="text-accent">{lead.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={lead.publishedAt}>{formatDate(lead.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span>{lead.readingMinutes} min</span>
            </div>
            <h3 className="mt-3 text-h2 text-primary">
              <Link href={`/insights/${lead.slug}`} className="after:absolute after:inset-0">
                {lead.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-xl text-body text-secondary">{lead.excerpt}</p>
          </article>
        </Reveal>

        <div className="lg:col-span-6">
          <ul className="divide-y divide-hairline border-t border-hairline">
            {rest.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 50}>
                <Link href={`/insights/${a.slug}`} className="cta-arrow group block py-5">
                  <div className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                    <span className="text-accent">{a.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time>
                  </div>
                  <div className="mt-2 flex items-start justify-between gap-5">
                    <div>
                      <h3 className="text-h3 text-primary transition-colors group-hover:text-accent">
                        {a.title}
                      </h3>
                      <p className="mt-1.5 text-small text-secondary">{a.excerpt}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
