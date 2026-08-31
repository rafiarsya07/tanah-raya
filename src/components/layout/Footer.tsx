import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { company, formattedAddress } from "@/config/company";
import { footerNav, legalNav } from "@/config/navigation";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-on-dark-2">
      {/* Closing CTA band, folded into the footer rather than repeated as its
          own section on every page. */}
      <div className="bg-ink-2">
        <Container>
          <div className="flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-h2 text-on-dark">Bring us a requirement worth structuring</h2>
              <p className="mt-2 max-w-xl text-body text-on-dark-2">
                Commodity, industrial material or major project: send the available
                scope and we will identify what is actionable, what is missing and who must verify it.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
              <ButtonLink href="/requirements" variant="onDark" size="lg">
                Submit a requirement
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <WhatsAppButton variant="onDark" className="justify-center px-5" />
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-8">
          {/* Identity + contact */}
          <div className="lg:col-span-3">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-small text-on-dark-2">
              {company.descriptionShort}
            </p>

            <ul className="mt-6 space-y-3 text-small">
              <li className="flex gap-2.5">
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-light" />
                <a href={`mailto:${company.email}`} className="link-underline transition-colors hover:text-on-dark">
                  {company.email}
                </a>
              </li>
              {company.phone && (
                <li className="flex gap-2.5">
                  <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-light" />
                  <a
                    href={`tel:${company.phone.replace(/\s/g, "")}`}
                    className="link-underline transition-colors hover:text-on-dark"
                  >
                    {company.phone}
                  </a>
                </li>
              )}
              <li className="flex gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-light" />
                <address className="not-italic leading-relaxed text-on-dark-3">
                  {formattedAddress}
                </address>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-5">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <h2 className="label text-on-dark-3">{col.heading}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-small text-on-dark-2 transition-colors hover:text-on-dark"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Legal line */}
        <div className="flex flex-col gap-4 border-t border-ink-line py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="label space-y-1 text-on-dark-3">
            <p>&copy; {year} {company.legalName}. All rights reserved.</p>
            <p>
              {company.registrationNumber
                ? `Business registration ${company.registrationNumber}`
                : "Business registration number — to be confirmed"}
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="label text-on-dark-3 transition-colors hover:text-on-dark-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/corporate"
                className="label text-on-dark-3 transition-colors hover:text-on-dark-2"
              >
                Corporate Information
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
