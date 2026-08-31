"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { primaryNav } from "@/config/navigation";
import { company } from "@/config/company";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close everything on navigation. Adjusting during render is the documented
  // React pattern; an effect here would cause a cascading render.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenPanel(null);
    setMobileSection(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMobileOpen(false);
      setOpenPanel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Dismiss the panel when focus leaves the nav entirely.
  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenPanel(null);
      }
    };
    document.addEventListener("focusin", onFocusIn);
    return () => document.removeEventListener("focusin", onFocusIn);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenPanel(null), 130);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar: quiet, factual, desktop only */}
      <div className="hidden bg-ink xl:block">
        <Container>
          <div className="flex items-center justify-between py-2">
            <p className="label text-on-dark-3">
              Enterprise sourcing, project procurement and cross-border coordination
            </p>
            <ul className="label flex items-center gap-5 text-on-dark-3">
              <li>Response within one business day</li>
              <li aria-hidden="true" className="text-ink-line">|</li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="transition-colors hover:text-on-dark"
                >
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </Container>
      </div>

      <div
        className={cn(
          "bg-canvas/95 backdrop-blur-md transition-shadow duration-300",
          scrolled ? "shadow-sm" : "shadow-none",
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-6">
            <Link href="/" aria-label={`${company.name} — home`} className="shrink-0">
              <Logo />
            </Link>

            {/* Desktop navigation */}
            <nav ref={navRef} aria-label="Primary" className="hidden items-center xl:flex">
              {primaryNav.map((item) => {
                const active = isActive(item.href);
                const hasPanel = Boolean(item.columns?.length);
                const open = openPanel === item.label;

                if (!hasPanel) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative px-3.5 py-2 text-small font-medium transition-colors",
                        active ? "text-primary" : "text-secondary hover:text-primary",
                      )}
                    >
                      {item.label}
                      <ActiveRule show={active} />
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.label}
                    onMouseEnter={() => {
                      cancelClose();
                      setOpenPanel(item.label);
                    }}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-haspopup="true"
                      onClick={() => setOpenPanel(open ? null : item.label)}
                      className={cn(
                        "relative flex items-center gap-1.5 px-3.5 py-2 text-small font-medium transition-colors",
                        active || open ? "text-primary" : "text-secondary hover:text-primary",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-3.5 transition-transform duration-200",
                          open && "rotate-180",
                        )}
                      />
                      <ActiveRule show={active} />
                    </button>

                    {open && (
                      <div
                        onMouseEnter={cancelClose}
                        onMouseLeave={scheduleClose}
                        className="absolute inset-x-0 top-full bg-surface-2 shadow-lg"
                      >
                        <Container>
                          <div className="grid gap-8 py-8 lg:grid-cols-12">
                            {item.columns!.map((col, ci) => (
                              <div key={ci} className="lg:col-span-3">
                                {col.heading ? (
                                  <p className="label mb-4 text-muted">{col.heading}</p>
                                ) : (
                                  <p aria-hidden="true" className="label mb-4 opacity-0">
                                    &nbsp;
                                  </p>
                                )}
                                <ul>
                                  {col.links.map((link) => (
                                    <li key={link.href}>
                                      <Link
                                        href={link.href}
                                        className="interactive-row block rounded-sm px-3 py-2.5"
                                      >
                                        <span className="block text-small font-medium text-primary">
                                          {link.label}
                                        </span>
                                        {link.description && (
                                          <span className="mt-0.5 block text-micro text-muted">
                                            {link.description}
                                          </span>
                                        )}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}

                            {item.feature && (
                              <div className="lg:col-span-5 lg:col-start-8">
                                <Link
                                  href={item.feature.href}
                                  className="cta-arrow surface-sunken interactive flex h-full flex-col justify-between rounded-md p-6"
                                >
                                  <div>
                                    <p className="label text-accent">{item.feature.eyebrow}</p>
                                    <p className="mt-3 text-h3 text-primary">{item.feature.title}</p>
                                    <p className="mt-2 max-w-sm text-small text-secondary">
                                      {item.feature.body}
                                    </p>
                                  </div>
                                  <span className="mt-6 inline-flex items-center gap-2 text-small font-medium text-primary">
                                    Open
                                    <ArrowRight aria-hidden="true" className="size-4" />
                                  </span>
                                </Link>
                              </div>
                            )}
                          </div>
                        </Container>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              <ButtonLink href="/requirements" size="md" className="hidden sm:inline-flex">
                Submit a requirement
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>

              <button
                type="button"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileOpen((v) => !v)}
                className="interactive flex size-11 items-center justify-center rounded-sm text-primary xl:hidden"
              >
                {mobileOpen ? (
                  <X aria-hidden="true" className="size-5" />
                ) : (
                  <Menu aria-hidden="true" className="size-5" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto bg-canvas shadow-lg xl:hidden"
      >
        <Container className="py-5">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-hairline">
              {primaryNav.map((item) => {
                const expanded = mobileSection === item.label;
                const hasPanel = Boolean(item.columns?.length);

                return (
                  <li key={item.label}>
                    {hasPanel ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setMobileSection(expanded ? null : item.label)}
                          className="flex min-h-13 w-full items-center justify-between gap-4 py-1 text-left text-h3 text-primary"
                        >
                          {item.label}
                          <ChevronDown
                            aria-hidden="true"
                            className={cn(
                              "size-4 text-muted transition-transform duration-200",
                              expanded && "rotate-180",
                            )}
                          />
                        </button>

                        {expanded && (
                          <ul className="mb-3 space-y-0.5 pb-2">
                            {item.columns!.flatMap((c) => c.links).map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className="interactive-row flex min-h-11 items-center rounded-sm px-3 text-small text-secondary"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                            {item.feature && (
                              <li>
                                <Link
                                  href={item.feature.href}
                                  className="interactive-row flex min-h-11 items-center rounded-sm px-3 text-small text-secondary"
                                >
                                  {item.feature.title}
                                </Link>
                              </li>
                            )}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "flex min-h-13 items-center text-h3",
                          isActive(item.href) ? "text-accent" : "text-primary",
                        )}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <ButtonLink href="/requirements" size="lg" className="mt-5 w-full">
            Submit a requirement
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>

          <p className="mt-5 text-small text-muted">
            <a href={`mailto:${company.email}`} className="link-underline">
              {company.email}
            </a>
          </p>
        </Container>
      </div>
    </header>
  );
}

function ActiveRule({ show }: { show: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-x-3.5 bottom-0 h-0.5 rounded-full transition-colors",
        show ? "bg-accent" : "bg-transparent",
      )}
    />
  );
}
