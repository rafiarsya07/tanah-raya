import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MediaFrame } from "./MediaFrame";
import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/cn";

/**
 * Alternating editorial split. Used where a set of items deserves individual
 * weight rather than being flattened into identical cards — solutions,
 * industries, technology pillars.
 */
export function FeatureRow({
  eyebrow,
  title,
  body,
  points,
  href,
  linkLabel = "Read more",
  image,
  imageAlt,
  imageCaption,
  reverse = false,
  tone = "light",
  index,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  points?: string[];
  href?: string;
  linkLabel?: string;
  image?: string | null;
  imageAlt?: string;
  imageCaption?: string;
  reverse?: boolean;
  tone?: "light" | "dark";
  index?: number;
}) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className={cn("lg:col-span-6", reverse && "lg:order-2")}>
        <div className={cn("media-zoom rounded-md", reverse && "lg:ml-auto")}>
          <MediaFrame
            src={image ?? null}
            alt={imageAlt ?? title}
            caption={imageCaption}
            ratio="aspect-[16/11]"
            sizes="(max-width: 1024px) 100vw, 560px"
          />
        </div>
      </div>

      <div className={cn("lg:col-span-6", reverse && "lg:order-1")}>
        {typeof index === "number" && (
          <p className={cn("label mb-3", tone === "light" ? "text-muted" : "text-on-dark-3")}>
            {String(index).padStart(2, "0")}
          </p>
        )}
        {eyebrow && <Eyebrow tone={tone === "light" ? "dark" : "light"} className="mb-3">{eyebrow}</Eyebrow>}

        <h3 className={cn("text-h2", tone === "light" ? "text-primary" : "text-on-dark")}>
          {title}
        </h3>

        <p className={cn("mt-4 text-body", tone === "light" ? "text-secondary" : "text-on-dark-2")}>
          {body}
        </p>

        {points && (
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {points.map((p) => (
              <li
                key={p}
                className={cn(
                  "flex gap-2.5 text-small",
                  tone === "light" ? "text-secondary" : "text-on-dark-2",
                )}
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1 shrink-0 rounded-full bg-accent"
                />
                {p}
              </li>
            ))}
          </ul>
        )}

        {href && (
          <Link
            href={href}
            className={cn(
              "cta-arrow link-underline mt-7 inline-flex items-center gap-2 text-small font-medium",
              tone === "light" ? "text-primary" : "text-on-dark",
            )}
          >
            {linkLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
