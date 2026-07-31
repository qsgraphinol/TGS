import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package, Layers, Leaf, Users, Ruler } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PhotoTile } from "@/components/ui/photo-tile";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionHeading } from "@/components/sections/section-heading";
import { StatStrip } from "@/components/sections/stat-strip";
import { CollectionCard } from "@/components/sections/collection-card";
import { CTASection } from "@/components/sections/cta-section";
import { FadeIn } from "@/components/motion/fade-in";
import { collectionList } from "@/lib/collections";

export const metadata: Metadata = {
  title: "Better Sisal Initiative — Sustainable sisal décor",
  description:
    "The Better Sisal Initiative turns East Africa's sisal heritage into refined, hand-woven décor — 36 products across 5 collections, from earth to light.",
  alternates: { canonical: "/bsi" },
};

const chapters = [
  {
    idx: "01",
    sw: "The Land",
    title: "It begins in the soil.",
    body: "Sisal (Agave sisalana) thrives in East Africa's climate — fast-growing, drought-resilient and renewable. A crop that asks little of the land and gives back a fibre of remarkable strength.",
    image: "https://images.unsplash.com/photo-1760328773324-f9e8082c7cd0?w=1400&q=80&auto=format&fit=crop",
    alt: "Sisal agave plants growing in East Africa",
  },
  {
    idx: "02",
    sw: "The Hands · Msingi & Nguzo",
    title: "Shaped by skilled artisans.",
    body: "The fibre is cleaned, spun and hand-woven by East African artisans — many of them women — whose craft turns raw material into structure. Their skill is the foundation the whole brand stands on.",
    image: "https://images.unsplash.com/photo-1768902406144-a348c559c73c?w=1400&q=80&auto=format&fit=crop",
    alt: "Artisan hands spinning and weaving sisal fibre",
    flip: true,
  },
  {
    idx: "03",
    sw: "The Forms · Anga",
    title: "Craft meets contemporary design.",
    body: "Woven structures become considered objects — lamps, pendants and sculptural forms where traditional technique meets a clean, modern design language built for international interiors.",
    image: "https://images.unsplash.com/photo-1646170629004-b3c84a27fc17?w=1400&q=80&auto=format&fit=crop",
    alt: "Woven sisal pendant light forms",
  },
  {
    idx: "04",
    sw: "The Light · Mwanga",
    title: "Spaces, transformed.",
    body: "Sisal's open weave does something synthetic shades cannot — it filters light into a warm, golden, dappled glow. Each piece reads as sculpture by day and atmosphere by night.",
    image: "https://images.unsplash.com/photo-1544914167-c71759753c6d?w=1400&q=80&auto=format&fit=crop",
    alt: "Dappled golden light filtered through a woven sisal shade",
    flip: true,
  },
  {
    idx: "05",
    sw: "The Living · Uhai",
    title: "Beyond lighting, into life.",
    body: "The story completes in furniture, mirrors and décor — sisal as a material for living, not just illuminating. A complete, coherent world for conscious interiors.",
    image: "https://images.unsplash.com/photo-1607975869331-0fc901d8b5a9?w=1400&q=80&auto=format&fit=crop",
    alt: "Sisal furniture and décor styled in a living room",
  },
];

const material = [
  { icon: Leaf, title: "Renewable", body: "A fast-growing agave crop that regenerates quickly with minimal inputs." },
  { icon: Ruler, title: "Durable", body: "One of the strongest natural fibres — resilient enough for everyday living." },
  { icon: Package, title: "Biodegradable", body: "Naturally compostable at end of life, unlike synthetic alternatives." },
  { icon: Layers, title: "Light-shaping", body: "An open weave that filters illumination into a warm, golden glow." },
];

const standards = [
  { mk: "SDG 5", title: "Gender equality", body: "Prioritising women artisans with fair pay, recognition and pathways to leadership." },
  { mk: "SDG 8", title: "Decent work", body: "Dignified, safe employment and skill-building within artisan communities." },
  { mk: "SDG 12", title: "Responsible production", body: "Minimal processing, low waste and renewable inputs over synthetics." },
  { mk: "SDG 13", title: "Climate action", body: "A naturally low-carbon material with a light manufacturing footprint." },
  { mk: "SDG 15", title: "Life on land", body: "A crop that supports soil health and asks little of the ecosystems around it." },
  { mk: "QA", title: "Material integrity", body: "Every batch checked for weave consistency, finish and structural quality before shipping." },
];

export default function BsiPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Better Sisal Initiative" }]} />

      {/* HERO */}
      <header className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 90% at 85% 10%, oklch(0.62 0.13 142 / .1), transparent 60%)" }}
          aria-hidden="true"
        />
        <Container className="relative grid grid-cols-1 items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <FadeIn>
            <Image src="/assets/logo-bsi.svg" alt="Better Sisal Initiative" width={311} height={200} className="mb-6 h-[42px] w-auto" />
            <h1 className="text-[clamp(2.5rem,5.4vw,4.25rem)] text-ink">
              Where the earth <em className="italic text-leaf-d">becomes light.</em>
            </h1>
            <p className="mt-5.5 max-w-[46ch] text-lg text-soft">
              The Better Sisal Initiative turns one of Africa&rsquo;s most resilient natural fibres into
              refined, hand-woven décor — pairing the hands of East African artisans, many of them women,
              with the standards a global hospitality buyer expects.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button asChild>
                <Link href="/products">
                  Browse the collections <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="#standards">Our standards</Link>
              </Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <PhotoTile
              src="https://images.unsplash.com/photo-1455669175216-9017c9b02fc6?w=1400&q=80&auto=format&fit=crop"
              alt="Hand-woven sisal décor collection"
              className="aspect-square rounded-[24px]"
              priority
            />
          </FadeIn>
        </Container>
      </header>

      <StatStrip
        stats={[
          { icon: Package, value: "36", label: "products" },
          { icon: Layers, value: "5", label: "collections" },
          { icon: Leaf, value: "100%", label: "natural sisal" },
          { icon: Users, value: "500+", label: "artisans" },
          { icon: Ruler, value: "XS–XL", label: "sizing" },
        ]}
      />

      {/* FROM EARTH TO LIGHT */}
      <section className="py-16 sm:py-24">
        <Container>
          <FadeIn>
            <SectionHeading
              center
              eyebrow="The journey"
              title="From earth to light."
              description="Every BSI piece travels the same path — from African land, through skilled hands, into form, light and life. Our five collections are named in Swahili for the chapter each one tells."
            />
          </FadeIn>
          <div className="divide-y divide-line border-y border-line">
            {chapters.map((ch, i) => (
              <FadeIn key={ch.idx} delay={i * 0.05}>
                <div className="grid grid-cols-1 items-center gap-6 py-9 sm:grid-cols-[80px_1fr_1fr] sm:gap-10">
                  <div className="font-serif text-5xl leading-none text-leaf">{ch.idx}</div>
                  <div className={ch.flip ? "sm:order-3" : ""}>
                    <span className="mb-2.5 block font-sans text-xs font-semibold uppercase tracking-wide text-leaf-d">
                      {ch.sw}
                    </span>
                    <h3 className="mb-2.5 font-serif text-[28px] font-normal text-ink">{ch.title}</h3>
                    <p className="max-w-[52ch] text-[15px] text-soft">{ch.body}</p>
                  </div>
                  <PhotoTile src={ch.image} alt={ch.alt} className="aspect-16/10" />
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-11 text-center">
            <Button asChild>
              <Link href="/products">
                Explore all 36 products <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* COLLECTIONS GRID */}
      <section className="bg-paper-2 py-14 sm:py-[72px]">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="The five collections" title="Named for the role they play." />
          </FadeIn>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {collectionList.map((c) => (
              <CollectionCard key={c.key} collection={c} />
            ))}
          </div>
        </Container>
      </section>

      {/* MATERIAL */}
      <section className="py-16 sm:py-24">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="The material" title="Why sisal." />
          </FadeIn>
          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
            {material.map((m, i) => (
              <FadeIn key={m.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-card p-6.5">
                  <m.icon className="mb-3.5 size-7 text-leaf-d" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mb-2 font-sans text-[15px] font-semibold text-ink">{m.title}</h3>
                  <p className="text-[13.5px] text-soft">{m.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* STANDARDS & COMMITMENTS */}
      <section id="standards" className="bg-forest py-16 text-paper sm:py-24">
        <Container>
          <FadeIn>
            <div className="mb-12 max-w-[62ch]">
              <Eyebrow>Standards &amp; commitments</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.875rem,3.8vw,2.875rem)] text-paper">Held to more than a finish.</h2>
              <p className="mt-3.5 text-[17px] text-[oklch(0.84_0.03_150)]">
                We don&rsquo;t trade on certification badges we haven&rsquo;t earned. Instead, these are the
                commitments embedded in how BSI sources, makes and ships — aligned to the UN Sustainable
                Development Goals.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {standards.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.05}>
                <div className="flex gap-4.5 rounded-2xl border border-line bg-card p-6.5">
                  <div className="flex size-[54px] shrink-0 items-center justify-center rounded-[10px] border border-line bg-paper-2 font-serif text-[13px] font-medium text-forest">
                    {s.mk}
                  </div>
                  <div>
                    <h3 className="mb-1.5 font-sans text-base font-semibold text-ink">{s.title}</h3>
                    <p className="text-sm text-soft">{s.body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <p className="mt-5 font-sans text-xs text-[oklch(0.7_0.04_150)]">
            Formal third-party certifications to be added as verified.
          </p>
        </Container>
      </section>

      {/* CUSTOM & CONTRACT */}
      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-5.5 lg:grid-cols-2">
          <div className="rounded-[20px] border border-line bg-card p-8.5">
            <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf-d">Custom &amp; contract</div>
            <h3 className="mb-3 mt-2.5 text-[26px] text-ink">Made to your space.</h3>
            <p className="mb-5 text-[15px] text-soft">
              Beyond the catalogue, our artisan network produces bespoke sisal pieces — door mats, rugs,
              carpets and made-to-spec creations tailored to a project&rsquo;s concept, scale and
              sustainability goals.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-forest">
              Start a custom project <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-[20px] border border-line bg-card p-8.5">
            <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf-d">For specifiers</div>
            <h3 className="mb-3 mt-2.5 text-[26px] text-ink">Hospitality &amp; trade.</h3>
            <p className="mb-5 text-[15px] text-soft">
              Volume pricing, lead-time planning and specification support for hotels, resorts, designers
              and developers fitting out at scale. One contact, full logistics.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-forest">
              Talk to the trade desk <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Begin"
        title="Bring sisal into your space."
        description="Browse the full range or send us a brief — we respond within one business day."
        primary={{ label: "View products", href: "/products" }}
        secondary={{ label: "Request a quote", href: "/contact" }}
      />
    </>
  );
}
