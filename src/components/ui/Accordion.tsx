"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

/**
 * Accessible disclosure list.
 *
 * The panel animates with a grid-rows transition rather than max-height, so
 * the open height is always exactly the content height — no measuring, no jump
 * when content is taller than an assumed maximum. The panel stays in the DOM
 * so in-page search still finds it.
 */
export function Accordion({
  items,
  className,
  tone = "light",
}: {
  items: AccordionItem[];
  className?: string;
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div
      className={cn(
        "divide-y",
        tone === "light" ? "divide-hairline" : "divide-ink-line",
        className,
      )}
    >
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;

        return (
          <div key={item.title}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  "flex w-full items-center justify-between gap-5 py-4 text-left text-h4 transition-colors",
                  tone === "light"
                    ? "text-primary hover:text-accent"
                    : "text-on-dark hover:text-accent-light",
                )}
              >
                <span>{item.title}</span>
                <Plus
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 transition-transform duration-300",
                    tone === "light" ? "text-muted" : "text-on-dark-3",
                    isOpen && "rotate-45",
                  )}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div
                  className={cn(
                    "pb-5 pr-8 text-body",
                    tone === "light" ? "text-secondary" : "text-on-dark-2",
                  )}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
