import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "quiet" | "onDark" | "onDarkGhost" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-sm font-medium " +
  "transition-[background-color,color,box-shadow,opacity] duration-180 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "disabled:pointer-events-none disabled:opacity-45 " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-45";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-on-dark shadow-xs hover:bg-ink-3 active:bg-ink focus-visible:outline-accent",
  secondary:
    "bg-surface-2 text-primary shadow-xs ring-1 ring-hairline hover:bg-canvas hover:ring-hairline-strong active:bg-sunken focus-visible:outline-accent",
  quiet:
    "bg-transparent text-primary hover:bg-sunken active:bg-hairline focus-visible:outline-accent",
  onDark:
    "bg-[#f2f0ec] text-[#0d1720] shadow-sm hover:bg-white hover:text-[#0d1720] active:bg-[#dfe3e5] focus-visible:outline-accent-light",
  onDarkGhost:
    "bg-white/[0.06] text-on-dark ring-1 ring-white/15 hover:bg-white/[0.12] hover:ring-white/25 active:bg-white/[0.04] focus-visible:outline-accent-light",
  danger:
    "bg-danger text-white hover:brightness-110 active:brightness-95 focus-visible:outline-danger",
};

const sizes: Record<Size, string> = {
  sm: "min-h-9 px-3.5 text-small",
  md: "min-h-11 px-5 text-small",
  lg: "min-h-12 px-6 text-body",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external = false,
  ...rest
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const classes = buttonClasses(variant, size, cn("cta-arrow", className));

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} data-button-variant={variant} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} data-button-variant={variant} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  loading = false,
  loadingLabel = "Working",
  ...rest
}: {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  loadingLabel?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={buttonClasses(variant, size, className)}
      data-button-variant={variant}
      aria-busy={loading || undefined}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading ? (
        <>
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          {loadingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}
