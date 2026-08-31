import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "left",
  width = "default",
  className,
  as: Tag = "h2",
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  width?: "default" | "wide" | "full";
  className?: string;
  as?: "h1" | "h2" | "h3";
  id?: string;
}) {
  return (
    <div
      className={cn(
        width === "default" && "max-w-2xl",
        width === "wide" && "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={tone} className="mb-3">{eyebrow}</Eyebrow>}
      <Tag id={id} className={cn("text-h2", tone === "dark" ? "text-primary" : "text-on-dark")}>
        {title}
      </Tag>
      {lead && (
        <p className={cn("mt-4 text-lead", tone === "dark" ? "text-secondary" : "text-on-dark-2")}>
          {lead}
        </p>
      )}
    </div>
  );
}
