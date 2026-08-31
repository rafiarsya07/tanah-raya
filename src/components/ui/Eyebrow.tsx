import { cn } from "@/lib/cn";

/**
 * Section label. v1 paired this with a decorative bronze rule; v2 drops the
 * rule and relies on colour and letter-spacing so it reads as a category
 * marker rather than an ornament.
 */
export function Eyebrow({
  children,
  className,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={cn(
        "label",
        tone === "dark" ? "text-accent" : "text-accent-light",
        className,
      )}
    >
      {children}
    </p>
  );
}
