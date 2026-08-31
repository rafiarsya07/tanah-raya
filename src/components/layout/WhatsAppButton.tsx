import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

/**
 * Compact WhatsApp action. Renders nothing when no number is configured, so
 * there is never a dead control on the page.
 */
export function WhatsAppButton({
  productName,
  className,
  variant = "inline",
}: {
  productName?: string;
  className?: string;
  variant?: "inline" | "onDark";
}) {
  const href = whatsappLink(productName);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-sm px-4 text-small font-medium transition-colors duration-180",
        variant === "inline"
          ? "bg-surface-2 text-primary shadow-xs ring-1 ring-hairline hover:bg-canvas hover:ring-hairline-strong"
          : "bg-white/[0.06] text-on-dark ring-1 ring-white/15 hover:bg-white/[0.12] hover:ring-white/25",
        className,
      )}
    >
      <MessageCircle aria-hidden="true" className="size-4" />
      Message on WhatsApp
    </a>
  );
}
