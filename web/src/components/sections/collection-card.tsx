import Link from "next/link";
import type { Collection } from "@/types/product";
import { collectionCount } from "@/lib/products";

export function CollectionCard({ collection }: { collection: Collection }) {
  const count = collectionCount(collection.key);
  return (
    <Link
      href={`/products?c=${collection.key}`}
      className="group block overflow-hidden rounded-2xl border border-line bg-card transition-all duration-200 hover:-translate-y-1 hover:border-leaf"
    >
      <div className="ph-placeholder aspect-3/4 rounded-none border-x-0 border-t-0">
        <span className="font-serif text-2xl font-light normal-case text-forest">{collection.name}</span>
      </div>
      <div className="p-4 pb-5">
        <div className="font-serif text-xl text-forest">{collection.name}</div>
        <div className="my-0.5 mt-0.5 font-sans text-[11px] text-leaf-d">&ldquo;{collection.meaning}&rdquo;</div>
        <div className="font-sans text-[12.5px] text-soft">{collection.type}</div>
        <div className="mt-2 font-sans text-[11px] text-mute">
          {count} product{count === 1 ? "" : "s"}
        </div>
      </div>
    </Link>
  );
}
