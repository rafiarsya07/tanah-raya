import { cn } from "@/lib/cn";

export function Container({
  className,
  children,
  size = "default",
}: {
  className?: string;
  children: React.ReactNode;
  size?: "narrow" | "default" | "wide" | "full";
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-7 lg:px-10",
        size === "narrow" && "max-w-[46rem]",
        size === "default" && "max-w-[78rem]",
        size === "wide" && "max-w-[92rem]",
        size === "full" && "max-w-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
