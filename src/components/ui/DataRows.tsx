import { cn } from "@/lib/cn";

export interface DataRow {
  term: string;
  value: React.ReactNode;
}

/** Compact definition rows. Dividers here separate real data, not decoration. */
export function DataRows({
  rows,
  tone = "light",
  className,
}: {
  rows: DataRow[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <dl className={cn("divide-y", dark ? "divide-ink-line" : "divide-hairline", className)}>
      {rows.map((row) => (
        <div key={row.term} className="flex items-baseline justify-between gap-5 py-2.5">
          <dt className={cn("label shrink-0", dark ? "text-on-dark-3" : "text-muted")}>
            {row.term}
          </dt>
          <dd className={cn("text-right text-small", dark ? "text-on-dark-2" : "text-primary")}>
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
