import Link from "next/link";
import type { Product } from "@/types/product";
import { collections } from "@/lib/collections";
import { PlaceholderTile } from "@/components/ui/placeholder-tile";

export function ProductCard({ product }: { product: Product }) {
  const collection = collections[product.collection];
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block overflow-hidden rounded-[14px] border border-line bg-card transition-all duration-200 hover:-translate-y-[3px] hover:border-leaf hover:shadow-[0_20px_44px_-28px_rgba(30,60,40,0.4)]"
    >
      <PlaceholderTile label={product.name} className="aspect-square rounded-none border-x-0 border-t-0" />
      <div className="p-4 pb-5">
        <div className="font-sans text-[11px] tracking-wide text-mute">
          {product.id} · {collection.name}
        </div>
        <div className="my-0.5 font-serif text-xl text-ink">{product.name}</div>
        <div className="font-sans text-[13px] text-soft">{product.form}</div>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-sans text-[11px] text-mute">{product.sizes.join(" · ")}</span>
          <span className="font-sans text-[13px] font-semibold text-forest">{product.price}</span>
        </div>
      </div>
    </Link>
  );
}
