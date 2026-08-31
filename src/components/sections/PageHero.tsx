import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/cn";

/**
 * Interior page opening. Denser than v1: breadcrumb, title and a summary rail
 * of key facts sit in one band, so the first screen carries information rather
 * than only a headline.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  facts,
  aside,
  backgroundImage,
  backgroundAlt = "",
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
  /** Compact key/value rail beneath the lead. */
  facts?: { term: string; value: string }[];
  aside?: React.ReactNode;
  backgroundImage?: string;
  backgroundAlt?: string;
  className?: string;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-ink text-on-dark", className)}>
      {backgroundImage && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
            fill
            unoptimized
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/94 to-ink/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        </div>
      )}

      <Container>
        <div className="pt-6">
          <Breadcrumbs items={crumbs} />
        </div>

        <div className={cn("grid gap-10 pb-12 pt-8 lg:gap-14 lg:pb-16 lg:pt-10", aside && "lg:grid-cols-12")}>
          <div className={cn(aside && "lg:col-span-7")}>
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-3xl text-h1 text-on-dark">{title}</h1>
            {lead && <p className="mt-5 max-w-2xl text-lead text-on-dark-2">{lead}</p>}

            {facts && (
              <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-ink-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.term}>
                    <dt className="label text-on-dark-3">{f.term}</dt>
                    <dd className="mt-1.5 text-small text-on-dark">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {aside && <div className="lg:col-span-5 lg:pt-2">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
