import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { MediaFrame } from "@/components/ui/MediaFrame";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="surface-raised interactive relative flex h-full flex-col overflow-hidden">
      <Link href={`/products/${product.slug}`} className="block media-zoom">
        <MediaFrame
          src={product.image}
          alt={product.imageAlt}
          caption={product.placeholderCaption}
          ratio="aspect-[16/10]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          priority={priority}
          rounded={false}
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="label text-accent">{product.category}</p>

        <h3 className="mt-3 text-h3 text-primary">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>

        <dl className="mt-4 space-y-2 border-t border-hairline pt-4 text-small">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Origin</dt>
            <dd className="text-right text-secondary">{product.origin}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">{product.keySpec.label}</dt>
            <dd className="text-right font-medium text-primary">{product.keySpec.value}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Shipment</dt>
            <dd className="text-right text-secondary">{product.shipmentFormat}</dd>
          </div>
        </dl>

        <span className="mt-5 inline-flex items-center gap-1.5 text-small font-medium text-primary transition-colors group-hover:text-accent">
          View details
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
      </div>
    </article>
  );
}
