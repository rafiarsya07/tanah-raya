import { cn } from "@/lib/cn";

export interface StatItem {
  value: string;
  label: string;
  note?: string;
}

/**
 * Achievement figures.
 *
 * Every value here comes from `src/data/company-figures.ts`, where each entry
 * is explicitly flagged as confirmed or placeholder. Placeholder figures render
 * with a visible marker so nobody publishes an unverified number by accident.
 */
export function StatBand({
  items,
  tone = "dark",
  columns = 4,
  className,
}: {
  items: (StatItem & { placeholder?: boolean })[];
  tone?: "dark" | "light";
  columns?: 3 | 4 | 5;
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid gap-x-8 gap-y-9",
        columns === 3 && "sm:grid-cols-3",
        columns === 4 && "grid-cols-2 lg:grid-cols-4",
        columns === 5 && "grid-cols-2 lg:grid-cols-5",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.label}>
          <dd
            className={cn(
              "text-stat",
              tone === "light" ? "text-on-dark" : "text-primary",
            )}
          >
            {item.value}
          </dd>
          <dt
            className={cn(
              "mt-2 text-small font-medium",
              tone === "light" ? "text-on-dark-2" : "text-secondary",
            )}
          >
            {item.label}
          </dt>
          {item.note && (
            <p
              className={cn(
                "mt-1 text-micro",
                tone === "light" ? "text-on-dark-3" : "text-muted",
              )}
            >
              {item.note}
            </p>
          )}
          {item.placeholder && (
            <p
              className={cn(
                "label mt-2",
                tone === "light" ? "text-accent-light" : "text-accent",
              )}
            >
              Placeholder
            </p>
          )}
        </div>
      ))}
    </dl>
  );
}
