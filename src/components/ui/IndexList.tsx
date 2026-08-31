import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface IndexRow {
  id: string;
  primary: string;
  secondary?: string;
  meta?: string[];
  href?: string;
}

/**
 * Dense index rows. Carries far more items per screen than a card grid, which
 * is what an enterprise catalogue, location list or document register needs.
 */
export function IndexList({
  rows,
  headings,
  tone = "light",
  className,
}: {
  rows: IndexRow[];
  headings?: string[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <div className={className}>
      {headings && (
        <div
          className={cn(
            "label hidden gap-6 px-4 pb-2.5 lg:grid lg:grid-cols-12",
            dark ? "text-on-dark-3" : "text-muted",
          )}
        >
          <span className="lg:col-span-4">{headings[0]}</span>
          <span className="lg:col-span-4">{headings[1]}</span>
          <span className="lg:col-span-4">{headings[2]}</span>
        </div>
      )}

      <ul className={cn("divide-y", dark ? "divide-ink-line" : "divide-hairline")}>
        {rows.map((row) => {
          const inner = (
            <div className="grid gap-x-6 gap-y-1.5 px-4 py-4 lg:grid-cols-12 lg:items-center">
              <p
                className={cn(
                  "text-h4 lg:col-span-4",
                  dark ? "text-on-dark" : "text-primary",
                )}
              >
                {row.primary}
              </p>
              {row.secondary && (
                <p
                  className={cn(
                    "text-small lg:col-span-4",
                    dark ? "text-on-dark-2" : "text-secondary",
                  )}
                >
                  {row.secondary}
                </p>
              )}
              <div className="flex items-center justify-between gap-4 lg:col-span-4">
                {row.meta && (
                  <ul className="flex flex-wrap gap-x-3 gap-y-1">
                    {row.meta.map((m) => (
                      <li
                        key={m}
                        className={cn("text-micro", dark ? "text-on-dark-3" : "text-muted")}
                      >
                        {m}
                      </li>
                    ))}
                  </ul>
                )}
                {row.href && (
                  <ArrowRight
                    aria-hidden="true"
                    className={cn(
                      "size-4 shrink-0 transition-transform duration-200",
                      dark ? "text-on-dark-3" : "text-muted",
                    )}
                  />
                )}
              </div>
            </div>
          );

          return (
            <li key={row.id}>
              {row.href ? (
                <Link
                  href={row.href}
                  className={cn(
                    "cta-arrow block rounded-sm transition-colors",
                    dark ? "hover:bg-ink-3" : "hover:bg-sunken",
                  )}
                >
                  {inner}
                </Link>
              ) : (
                inner
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
