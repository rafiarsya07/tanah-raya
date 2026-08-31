import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

import { getArticle, articleSlugs, sortedArticles, type Block } from "@/data/insights";
import { formatDate } from "@/lib/format";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/lib/structured-data";

export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return { title: "Note not found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/insights/${article.slug}`,
      publishedTime: article.publishedAt,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  const related = sortedArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      {/* Article header */}
      <section className="relative overflow-hidden bg-ink text-on-dark">
        <div aria-hidden="true" className="absolute inset-0 opacity-70" />

        <Container className="relative">
          <div className="pt-8">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Market Desk", href: "/insights" },
                { label: "Note" },
              ]}
            />
          </div>

          <div className="max-w-3xl pb-16 pt-10 lg:pb-20 lg:pt-14">
            <Eyebrow tone="light">{article.category}</Eyebrow>
            <h1 className="mt-6 text-h1 text-on-dark">{article.title}</h1>
            <p className="mt-6 text-lead text-on-dark-2">{article.excerpt}</p>

            <dl className="label mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-on-dark-2">
              <div className="flex gap-2">
                <dt className="text-muted">Published</dt>
                <dd>
                  <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted">Reading time</dt>
                <dd>{article.readingMinutes} minutes</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted">Author</dt>
                <dd>{article.author}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* Body */}
      <section className="bg-canvas py-12 lg:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <article className="lg:col-span-8">
              <div className="max-w-2xl">
                {article.body.map((block, i) => (
                  <BlockRenderer key={i} block={block} />
                ))}
              </div>

              <p className="mt-12 max-w-2xl border-l-2 border-accent bg-white py-4 pl-5 pr-5 text-small text-secondary">
                This note is general guidance for buyers, not legal, tariff or
                financial advice. Requirements vary by destination and by
                commodity — confirm your own position with your customs broker
                and advisers.
              </p>
            </article>

            {/* Sidebar CTA */}
            <aside className="lg:col-span-4">
              <div className="surface-raised sticky top-28 p-6">
                <h2 className="text-h3 text-primary">Have a requirement?</h2>
                <p className="mt-3 text-small text-secondary">
                  Send us the specification, volume and destination. We will tell
                  you what is sourceable on those terms before we quote.
                </p>
                <ButtonLink href="/requirements" className="mt-6 w-full">
                  Submit a requirement
                  <ArrowRight aria-hidden="true" className="size-4" />
                </ButtonLink>
                <WhatsAppButton className="mt-3 w-full justify-center" />

                <div className="mt-7 border-t border-hairline pt-6">
                  <h3 className="label text-muted">Related notes</h3>
                  <ul className="mt-4 space-y-4">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link
                          href={`/insights/${r.slug}`}
                          className="group block"
                        >
                          <span className="label text-accent">{r.category}</span>
                          <span className="mt-1.5 flex items-start gap-1.5 text-small font-medium text-primary transition-colors group-hover:text-accent">
                            {r.title}
                            <ArrowUpRight aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <JsonLd
        data={[
          articleSchema(article),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Market Desk", href: "/insights" },
            { label: article.title, href: `/insights/${article.slug}` },
          ]),
        ]}
      />
    </>
  );
}

/** Renders the small typed block union used by article bodies. */
function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-11 text-h2 text-primary first:mt-0">{block.text}</h2>;

    case "p":
      return <p className="mt-5 text-body text-secondary first:mt-0">{block.text}</p>;

    case "list":
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-body text-secondary">
              <span aria-hidden="true" className="mt-3.5 h-px w-4 shrink-0 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "callout":
      return (
        <p className="mt-8 border-l-2 border-accent bg-white py-5 pl-6 pr-5 text-body text-primary">
          {block.text}
        </p>
      );

    default:
      return null;
  }
}
