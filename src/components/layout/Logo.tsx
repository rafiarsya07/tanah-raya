import { company } from "@/config/company";
import { cn } from "@/lib/cn";

/**
 * Wordmark. The mark is a stacked-cargo glyph — it belongs to the subject's
 * world rather than being a generic globe. Replace with a supplied SVG if the
 * client has one; keep the outer dimensions.
 */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 26 26" aria-hidden="true" className="size-6 shrink-0" fill="none">
        <rect
          x="0.75"
          y="0.75"
          width="24.5"
          height="24.5"
          rx="3"
          className={tone === "dark" ? "fill-ink" : "fill-on-dark"}
        />
        <rect x="6" y="15" width="14" height="4" className="fill-accent-light" />
        <rect
          x="6"
          y="9.5"
          width="9"
          height="4"
          className={tone === "dark" ? "fill-on-dark-2" : "fill-ink-3"}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[1.0625rem] font-semibold tracking-[-0.022em]",
            tone === "dark" ? "text-primary" : "text-on-dark",
          )}
        >
          {company.name}
        </span>
        <span
          className={cn(
            "label mt-1 text-[0.5625rem]",
            tone === "dark" ? "text-muted" : "text-on-dark-3",
          )}
        >
          Sourcing &amp; Export
        </span>
      </span>
    </span>
  );
}
