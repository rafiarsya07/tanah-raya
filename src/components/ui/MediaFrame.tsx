import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Every image slot goes through this component.
 *
 * - `src` set  → optimised next/image.
 * - `src` null → a photographic-weight placeholder: a deep tonal field with a
 *   soft light gradient and the subject named quietly in the corner. v1 drew a
 *   wireframe grid here; v2 makes the slot read as an unlit photograph so a
 *   half-illustrated page still looks like a finished site.
 */
export interface MediaFrameProps {
  src: string | null;
  alt: string;
  caption?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  overlay?: "none" | "soft" | "strong" | "left";
  rounded?: boolean;
}

export function MediaFrame({
  src,
  alt,
  caption,
  ratio = "aspect-[4/3]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 620px",
  priority = false,
  className,
  imageClassName,
  overlay = "none",
  rounded = true,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-ink-2",
        rounded && "rounded-md",
        ratio,
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className={cn("object-cover", imageClassName)}
        />
      ) : (
        <PlaceholderField caption={caption ?? alt} label={alt} />
      )}

      {overlay !== "none" && src && (
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0",
            overlay === "soft" && "bg-gradient-to-t from-ink/65 via-ink/10 to-transparent",
            overlay === "strong" && "bg-gradient-to-t from-ink/92 via-ink/50 to-ink/15",
            overlay === "left" && "bg-gradient-to-r from-ink/88 via-ink/45 to-transparent",
          )}
        />
      )}
    </div>
  );
}

function PlaceholderField({ caption, label }: { caption: string; label: string }) {
  return (
    <div role="img" aria-label={label} className="absolute inset-0 bg-ink-2">
      {/* Soft directional light, as an unlit photograph would have. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_90%_at_25%_0%,#25384a_0%,#16232f_45%,#0d1720_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent"
      />
      <div className="absolute inset-0 flex items-end p-4 sm:p-5">
        <p className="label text-on-dark-3">{caption}</p>
      </div>
    </div>
  );
}
