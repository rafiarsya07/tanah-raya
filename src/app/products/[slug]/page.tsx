import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SpecTable } from "@/components/products/SpecTable";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { RFQSection } from "@/components/sections/RFQSection";

import { getProduct, products, productSlugs } from "@/data/products";
import {
  JsonLd,
  breadcrumbSchema,
  productServiceSchema,
} from "@/lib/structured-data";

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} — sourcing and export`,
      description: product.summary,
      url: `/products/${product.slug}`,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={product.category}
        title={product.name}
        lead={product.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Product" },
        ]}
        aside={
          <div className="surface-dark">
            <div className="border-b border-white/10 px-5 py-3.5">
              <span className="label text-on-dark-2">At a glance</span>
            </div>
            <dl className="divide-y divide-white/[0.07]">
              <Row term="Origin" value={product.origin} />
              <Row term={product.keySpec.label} value={product.keySpec.value} />
              <Row term="Shipment format" value={product.shipmentFormat} />
              <Row term="Basis" value="Verified supplier network" />
            </dl>
            <div className="flex flex-col gap-3 border-t border-white/10 p-5 sm:flex-row">
              <ButtonLink href="#rfq" variant="onDark" className="flex-1 justify-center">
                Submit a requirement
              </ButtonLink>
              <WhatsAppButton variant="onDark" productName={product.name} className="justify-center" />
            </div>
          </div>
        }
      />

      {/* Overview + media */}
      <section className="bg-canvas py-14 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Overview" title={`About ${product.name.toLowerCase()}`} />
              <div className="mt-7 space-y-5">
                {product.overview.map((para) => (
                  <p key={para.slice(0, 32)} className="text-body text-secondary">
                    {para}
                  </p>
                ))}
              </div>

              <h3 className="mt-10 text-h3 text-primary">Typical applications</h3>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {product.applications.map((app) => (
                  <li key={app} className="flex gap-2.5 text-small text-secondary">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                    {app}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="media-zoom">
                <MediaFrame
                  src={product.image}
                  alt={product.imageAlt}
                  caption={product.placeholderCaption}
                  ratio="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 460px"
                />
              </div>

              <div className="surface-raised mt-6 p-5">
                <h3 className="label text-muted">Available grades</h3>
                <ul className="mt-4 divide-y divide-hairline">
                  {product.grades.map((grade) => (
                    <li key={grade.name} className="py-3">
                      <p className="text-body font-medium text-primary">{grade.name}</p>
                      <p className="mt-1 text-small text-muted">{grade.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Specification */}
      <section className="border-y border-hairline bg-surface py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Technical specification"
            title="Typical and target parameters"
            lead="Use these to frame your enquiry. The parameters that matter to you should be stated in your RFQ so we can source against them directly."
          />
          <div className="mt-10">
            <SpecTable rows={product.specs} />
          </div>

          <div className="mt-8 surface-raised p-5">
            <h3 className="label text-muted">Tariff classification</h3>
            <p className="mt-3 text-small text-secondary">{product.hsCodeNote}</p>
          </div>
        </Container>
      </section>

      {/* Packaging, loading, sourcing */}
      <section className="bg-canvas py-14 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3">
            <Reveal className="surface-raised p-6">
              <h2 className="text-h3 text-primary">Packaging options</h2>
              <ul className="mt-5 space-y-3">
                {product.packaging.map((item) => (
                  <li key={item} className="flex gap-2.5 text-small text-secondary">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={70} className="surface-raised p-6">
              <h2 className="text-h3 text-primary">Loading options</h2>
              <ul className="mt-5 space-y-3">
                {product.loading.map((item) => (
                  <li key={item} className="flex gap-2.5 text-small text-secondary">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={140} className="surface-raised p-6">
              <h2 className="text-h3 text-primary">Supply and sourcing notes</h2>
              <ul className="mt-5 space-y-3">
                {product.sourcingNotes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-small text-secondary">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Quality control + documentation */}
      <section className="bg-ink py-20 text-on-dark lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Quality control"
                title={`How we check ${product.name.toLowerCase()}`}
                tone="light"
              />
              <ol className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {product.qualityControl.map((step, i) => (
                  <li key={step} className="flex gap-5 py-4">
                    <span className="label pt-1 text-accent-light">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-small text-on-dark-2">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <SectionHeading
                eyebrow="Documentation"
                title="Documents typically available"
                tone="light"
              />
              <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {product.documentation.map((doc) => (
                  <li key={doc} className="flex items-center gap-3 py-4 text-small text-on-dark-2">
                    <span aria-hidden="true" className="h-px w-4 shrink-0 bg-accent" />
                    {doc}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-small text-on-dark-2">
                Document availability depends on product type, origin,
                destination regulation and commercial agreement. We confirm the
                applicable set during requirement qualification.
              </p>
              <Link
                href="/quality"
                className="link-underline mt-5 inline-flex items-center gap-1.5 text-small font-medium text-on-dark"
              >
                Quality &amp; compliance
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

          <p className="mt-12 border-l-2 border-accent bg-white/[0.04] py-4 pl-5 pr-5 text-small text-on-dark-2">
            <strong className="font-semibold text-on-dark">Please note.</strong>{" "}
            Nothing on this page constitutes a guaranteed specification or an
            offer of held stock. Final specification, availability, volume and
            price depend on supplier confirmation and the terms agreed between
            the parties in writing.
          </p>
        </Container>
      </section>

      {/* Related products */}
      <section className="border-b border-hairline bg-surface py-12 lg:py-16">
        <Container>
          <h2 className="label text-muted">Other commodities we source</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="surface-raised group flex h-full flex-col justify-between p-5 transition-[border-color] hover:border-steel"
                >
                  <div>
                    <p className="label text-accent">{p.category}</p>
                    <p className="mt-2.5 text-h3 text-primary">{p.name}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-small font-medium text-muted transition-colors group-hover:text-primary">
                    View details
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <RFQSection defaultProduct={product.name} />

      <JsonLd
        data={[
          productServiceSchema(product),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: product.name, href: `/products/${product.slug}` },
          ]),
        ]}
      />
    </>
  );
}

function Row({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-5 py-3">
      <dt className="label shrink-0 text-muted">{term}</dt>
      <dd className="text-right text-small text-on-dark-2">{value}</dd>
    </div>
  );
}
