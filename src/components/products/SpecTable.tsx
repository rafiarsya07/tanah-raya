import type { SpecRow } from "@/data/products";
import { specDisclaimer } from "@/data/products";

/**
 * Specification table. On desktop it is a real table; below the `md` breakpoint
 * it becomes stacked specification rows rather than a shrunken table or a
 * horizontally scrolling one, because scanning parameters matters more than
 * preserving the grid.
 */
export function SpecTable({ rows }: { rows: SpecRow[] }) {
  return (
    <div>
      {/* Desktop table */}
      <div className="hidden md:block">
        <div className="surface-raised overflow-hidden">
          <table className="w-full text-left text-small">
            <caption className="sr-only">
              Typical specification ranges. Not a guaranteed specification.
            </caption>
            <thead>
              <tr className="border-b border-hairline bg-canvas">
                <th scope="col" className="label px-5 py-3.5 text-muted">Parameter</th>
                <th scope="col" className="label px-5 py-3.5 text-muted">Typical / target range</th>
                <th scope="col" className="label px-5 py-3.5 text-muted">Reference method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {rows.map((row) => (
                <tr key={row.parameter} className="transition-colors hover:bg-canvas/70">
                  <th scope="row" className="px-5 py-3.5 font-medium text-primary">{row.parameter}</th>
                  <td className="px-5 py-3.5 font-mono text-primary">{row.typical}</td>
                  <td className="px-5 py-3.5 text-muted">{row.method ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile: stacked specification rows */}
      <ul className="space-y-3 md:hidden">
        {rows.map((row) => (
          <li key={row.parameter} className="surface-raised p-4">
            <p className="label text-muted">{row.parameter}</p>
            <p className="mt-2 font-mono text-body text-primary">{row.typical}</p>
            {row.method && <p className="mt-1.5 text-small text-muted">{row.method}</p>}
          </li>
        ))}
      </ul>

      <p className="mt-5 border-l-2 border-accent bg-white/60 py-3 pl-4 pr-4 text-small text-secondary">
        {specDisclaimer}
      </p>
    </div>
  );
}
