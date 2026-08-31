import { cn } from "@/lib/cn";
import { Container } from "./Container";

type Tone = "canvas" | "surface" | "sunken" | "dark" | "dark-deep";
type Density = "tight" | "normal" | "loose";

const tones: Record<Tone, string> = {
  canvas: "bg-canvas text-primary",
  surface: "bg-surface text-primary",
  sunken: "bg-sunken text-primary",
  dark: "bg-ink-2 text-on-dark",
  "dark-deep": "bg-ink text-on-dark",
};

/**
 * Vertical rhythm lives here and nowhere else. Every section uses this
 * component, so padding can never drift between pages or fight another rule
 * through selector specificity.
 */
const densities: Record<Density, string> = {
  tight: "py-10 lg:py-14",
  normal: "py-14 lg:py-20",
  loose: "py-20 lg:py-28",
};

export function Section({
  tone = "canvas",
  density = "normal",
  className,
  containerSize = "default",
  bleed = false,
  children,
  ...rest
}: {
  tone?: Tone;
  density?: Density;
  className?: string;
  containerSize?: "narrow" | "default" | "wide" | "full";
  /** Skip the container entirely — for edge-to-edge compositions. */
  bleed?: boolean;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={cn(tones[tone], densities[density], className)} {...rest}>
      {bleed ? children : <Container size={containerSize}>{children}</Container>}
    </section>
  );
}
