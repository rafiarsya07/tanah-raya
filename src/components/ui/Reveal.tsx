import { cn } from "@/lib/cn";

/**
 * A resilient content wrapper.
 *
 * The previous version hid server-rendered content until IntersectionObserver
 * ran in the browser. Static hosts and full-page capture tools can delay that
 * callback, leaving complete sections blank. Content now renders visibly on
 * the first HTML response, while links and cards retain their hover states.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "tr";
}) {
  return (
    <Tag className={cn("reveal", className)}>
      {children}
    </Tag>
  );
}
