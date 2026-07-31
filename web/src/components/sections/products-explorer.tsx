"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/sections/product-card";
import { products } from "@/lib/products";
import { collections, collectionList } from "@/lib/collections";
import { cn } from "@/lib/utils";

const keys = ["all", ...collectionList.map((c) => c.key)] as const;
type FilterKey = (typeof keys)[number];

export function ProductsExplorer({ initialCollection }: { initialCollection: FilterKey }) {
  const [active, setActive] = useState<FilterKey>(initialCollection);

  const list = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.collection === active)),
    [active]
  );

  function setActiveKey(key: FilterKey) {
    setActive(key);
    const url = key === "all" ? "/products" : `/products?c=${key}`;
    window.history.replaceState(null, "", url);
  }

  const activeCollection = active !== "all" ? collections[active] : null;

  return (
    <Container>
      {activeCollection ? (
        <div className="mb-7 rounded-2xl border border-line bg-paper-2 px-7 py-6.5">
          <div className="font-sans text-[13px] font-semibold tracking-wide text-leaf-d">
            {activeCollection.meaning.toUpperCase()}
          </div>
          <div className="font-serif text-[28px] text-forest">{activeCollection.name}</div>
          <p className="mt-2 max-w-[60ch] text-[15px] text-soft">
            {activeCollection.blurb} · {activeCollection.type}
          </p>
        </div>
      ) : null}

      <div
        role="group"
        aria-label="Filter products by collection"
        className="mb-4 flex flex-wrap items-center gap-2"
      >
        {keys.map((k) => {
          const label = k === "all" ? "All products" : `${collections[k].name} · ${collections[k].meaning}`;
          const isActive = k === active;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveKey(k)}
              className={cn(
                "rounded-full border border-line bg-card px-[17px] py-2.5 font-sans text-sm font-medium text-soft transition-colors",
                "hover:border-leaf hover:text-forest",
                isActive && "border-forest bg-forest text-paper hover:text-paper"
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mb-5.5 font-sans text-[13px] text-mute" aria-live="polite">
        {list.length} {list.length === 1 ? "product" : "products"}
      </div>

      <div className="grid grid-cols-2 gap-4.5 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </Container>
  );
}
