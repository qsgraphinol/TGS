import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CTASection } from "@/components/sections/cta-section";
import { ProductsExplorer } from "@/components/sections/products-explorer";
import { collections } from "@/lib/collections";
import type { CollectionKey } from "@/types/product";

export const metadata: Metadata = {
  title: "Products — Better Sisal Initiative",
  description:
    "Browse all 36 hand-woven Better Sisal Initiative products, filterable by collection — Msingi, Nguzo, Anga, Mwanga and Uhai.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ c?: string }>;
}) {
  const { c } = await searchParams;
  const initialCollection = c && c in collections ? (c as CollectionKey) : "all";

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Better Sisal", href: "/bsi" }, { label: "Products" }]}
        eyebrow="The collection"
        title={
          <>
            36 hand-woven pieces, <em className="italic text-leaf-d">from earth to light.</em>
          </>
        }
        description="Filter by collection to follow the journey — or browse the whole range. Every piece is 100% natural sisal, hand-woven by East African artisans."
      />

      <section className="py-14 sm:py-[72px]">
        <ProductsExplorer initialCollection={initialCollection} />
      </section>

      <CTASection
        eyebrow="Specify with us"
        title="Found what fits? Let's talk volumes."
        description="Request a quote, ask about custom sizing, or download the full catalogue — our team responds within one business day."
        primary={{ label: "Request a quote", href: "/contact" }}
        secondary={{ label: "Download catalogue", href: "/contact" }}
      />
    </>
  );
}
