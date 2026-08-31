import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { solutions } from "@/data/enterprise";

/**
 * Home hero. The thesis is the sentence, not a decorative panel — so the right
 * column carries the four mandates a buyer can actually engage, each linked.
 * That gets a visitor into the site from the first screen instead of scrolling.
 */
export function Hero() {
  const entry = solutions.slice(0, 4);

  return (
    <section className="relative isolate overflow-hidden bg-ink text-on-dark">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/images/port-container-terminal.webp"
          alt=""
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/45" />
      </div>

      <Container>
        <div className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-7">
            <Eyebrow tone="light">Enterprise sourcing &amp; project coordination</Eyebrow>

            <h1 className="mt-4 text-display text-on-dark">
              Structured sourcing for
              <span className="block text-on-dark-2">industrial trade and complex projects.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lead text-on-dark-2">
              Tanah Raya connects qualified buyers, suppliers and project
              partners across commodities, industrial materials, healthcare
              procurement and cross-border operations—from requirement review
              to delivery coordination.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/requirements" variant="onDark" size="lg">
                Submit a requirement
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink href="/industries" variant="onDarkGhost" size="lg">
                Explore industries
              </ButtonLink>
            </div>
          </div>

          {/* Entry points: real navigation, not ornament */}
          <div className="lg:col-span-5">
            <p className="label text-on-dark-3">Where to start</p>
            <ul className="mt-4 divide-y divide-ink-line border-t border-ink-line">
              {entry.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="cta-arrow group flex items-center justify-between gap-5 py-4 transition-colors hover:text-on-dark"
                  >
                    <span>
                      <span className="block text-h4 text-on-dark">{s.name}</span>
                      <span className="mt-1 block text-small text-on-dark-3">{s.category}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-on-dark-3 transition-colors group-hover:text-accent-light"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="grid border-t border-white/10 py-5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            "Bulk & project requirements",
            "Supplier qualification",
            "Commercial & technical review",
            "Inspection & documentation",
            "Cross-border delivery support",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2 py-2 pr-4 text-small text-on-dark-2">
              <Check aria-hidden="true" className="size-3.5 shrink-0 text-accent-light" />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
