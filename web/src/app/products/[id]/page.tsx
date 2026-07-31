import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionHeading } from "@/components/sections/section-heading";
import { CTASection } from "@/components/sections/cta-section";
import { PlaceholderTile } from "@/components/ui/placeholder-tile";
import { ProductCard } from "@/components/sections/product-card";
import { SizeSelector } from "@/components/sections/size-selector";
import { products, getProduct, getRelatedProducts } from "@/lib/products";
import { collections } from "@/lib/collections";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return {};
  const collection = collections[product.collection];
  return {
    title: `${product.name} — ${collection.name} · BSI`,
    description: product.desc,
    alternates: { canonical: `/products/${product.id}` },
  };
}

const applications = [
  { title: "Hospitality", body: "Hotels, resorts & restaurants seeking signature, sustainable interiors." },
  { title: "Residential", body: "Premium homes and conscious-living spaces." },
  { title: "Commercial", body: "Lobbies, lounges and workspaces with character." },
  { title: "Custom", body: "Bespoke sizing and finishes for specific briefs." },
];

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const collection = collections[product.collection];
  const related = getRelatedProducts(product);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.id,
    description: product.desc,
    category: collection.type,
    material: "100% natural sisal fibre (Agave sisalana)",
    brand: { "@type": "Brand", name: "Better Sisal Initiative" },
    offers: { "@type": "Offer", availability: "https://schema.org/InStock", priceCurrency: "USD", price: "0" },
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: collection.name, href: `/products?c=${collection.key}` },
          { label: product.name },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <section className="pb-5 pt-9">
        <Container className="grid grid-cols-1 gap-11 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <PlaceholderTile label={`${collection.name} "${product.name}" — photography`} className="aspect-square" />
            <div className="mt-3 grid grid-cols-4 gap-3">
              {["View 1", "Detail", "In situ", "Scale"].map((label) => (
                <PlaceholderTile key={label} label={label} className="aspect-square" />
              ))}
            </div>
          </div>
          <div>
            <div className="font-sans text-xs font-semibold uppercase tracking-wide text-leaf-d">
              {product.id} · {collection.name}
            </div>
            <h1 className="my-2.5 text-[clamp(2.125rem,4.4vw,3.25rem)] text-ink">{product.name}</h1>
            <div className="mb-4.5 font-sans text-sm text-mute">
              &ldquo;{collection.meaning}&rdquo; — {collection.type}
            </div>
            <p className="mb-5.5 text-lg text-soft">{product.desc}</p>
            <div className="mb-6.5 rounded-r-xl border-l-[3px] border-l-leaf bg-paper-2 px-5 py-4">
              <div className="mb-1 font-sans text-[11px] font-semibold uppercase tracking-wide text-leaf-d">
                Specified for
              </div>
              <p className="text-[15px] text-ink">{product.use}</p>
            </div>
            <div className="mb-1 font-sans text-xs font-semibold uppercase tracking-wide text-soft">
              Available sizes
            </div>
            <SizeSelector sizes={product.sizes} />
            <div className="mb-3.5 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/contact">
                  Request a quote <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Add to inquiry</Link>
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {["100% natural sisal", "Hand-woven", "Made in East Africa", "Export-ready"].map((a) => (
                <span key={a} className="rounded-full border border-line bg-card px-3.5 py-1.5 font-sans text-[12.5px] text-soft">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* SPECS + APPLICATIONS */}
      <section className="bg-paper-2 py-14 sm:py-[72px]">
        <Container className="grid grid-cols-1 gap-11 lg:grid-cols-2">
          <div>
            <Eyebrow>Specifications</Eyebrow>
            <h2 className="my-3.5 font-serif text-[30px] font-light text-ink">The details.</h2>
            <table className="w-full border-collapse font-sans text-[14.5px]">
              <tbody>
                {[
                  ["Product number", product.id],
                  ["Collection", `${collection.name} ("${collection.meaning}")`],
                  ["Type", collection.type],
                  ["Form", product.form],
                  ["Material", "100% natural sisal fibre (Agave sisalana)"],
                  ["Construction", "Hand-woven by East African artisans"],
                  ["Available sizes", product.sizes.join(", ")],
                  ["Finish", "Natural sisal (custom tones on request)"],
                  ["Lead time", "6–8 weeks (indicative)"],
                  ["Minimum order", "Single unit · volume pricing available"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th className="w-[38%] border-b-[1.5px] border-line py-3.5 text-left align-top font-sans text-[11px] font-semibold uppercase tracking-wide text-mute">
                      {k}
                    </th>
                    <td className="border-b border-line py-3.5 text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3.5 font-sans text-xs text-mute">
              Dimensions &amp; lead times are indicative placeholders — to be confirmed per order.
            </p>
          </div>
          <div>
            <Eyebrow>Applications</Eyebrow>
            <h2 className="my-3.5 font-serif text-[30px] font-light text-ink">Where it works.</h2>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {applications.map((a) => (
                <div key={a.title} className="rounded-2xl border border-line bg-card p-5.5">
                  <h3 className="mb-1.5 font-sans text-[15px] font-semibold text-ink">{a.title}</h3>
                  <p className="text-sm text-soft">{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* RELATED */}
      <section className="py-14 sm:py-[72px]">
        <Container>
          <SectionHeading eyebrow="More from this collection" title={`More from ${collection.name}`} />
          <div className="grid grid-cols-2 gap-4.5 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Specify with us"
        title="Bring this piece into your project."
        description="Request a quote, ask about custom sizing, or talk to our trade desk about volume."
        primary={{ label: "Request a quote", href: "/contact" }}
        secondary={{ label: "Back to products", href: "/products" }}
      />
    </>
  );
}
