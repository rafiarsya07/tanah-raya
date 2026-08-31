import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { primaryNav } from "@/config/navigation";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-ink py-20 text-on-dark lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Eyebrow tone="light">Error 404</Eyebrow>
            <h1 className="mt-4 text-h1 text-on-dark">This page is not in the manifest</h1>
            <p className="mt-5 max-w-xl text-lead text-on-dark-2">
              The address you followed does not match anything on this site. It
              may have moved, or the link may have been mistyped.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/" variant="onDark" size="lg">
                Back to home
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink href="/requirements" variant="onDarkGhost" size="lg">
                Submit a requirement
              </ButtonLink>
            </div>
          </div>

          <nav aria-label="Site sections" className="lg:col-span-6">
            <p className="label text-on-dark-3">Try one of these</p>
            <ul className="mt-4 divide-y divide-ink-line border-t border-ink-line">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="cta-arrow flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-on-dark"
                  >
                    <span className="text-h4 text-on-dark">{item.label}</span>
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-accent-light" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </section>
  );
}
