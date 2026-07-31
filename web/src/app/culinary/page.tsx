import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Grid3x3, Building2, Truck, Globe2, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PhotoTile } from "@/components/ui/photo-tile";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionHeading } from "@/components/sections/section-heading";
import { StatGrid } from "@/components/sections/stat-grid";
import { CTASection } from "@/components/sections/cta-section";
import { FadeIn } from "@/components/motion/fade-in";

export const metadata: Metadata = {
  title: "Culinary Guild — Premium food supply",
  description:
    "Culinary Guild supplies premium food products to hotels, resorts, restaurants, cafés, supermarkets and catering companies across Zanzibar.",
  alternates: { canonical: "/culinary" },
};

const whyList = [
  "Premium quality products",
  "Trusted international brands",
  "Competitive wholesale pricing",
  "Reliable delivery across Zanzibar",
  "Consistent stock availability",
  "Professional customer support",
  "Flexible supply solutions",
  "Long-term business partnerships",
];

const categories = [
  { title: "Dairy Products", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200&q=80&auto=format&fit=crop", chips: ["UHT Milk", "Fresh Milk", "Yogurt", "Butter", "Cheese", "Cream", "Whipping Cream", "Cooking Cream", "Milk Powder"] },
  { title: "Cooking Essentials", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=1200&q=80&auto=format&fit=crop", chips: ["Sunflower Oil", "Vegetable Oil", "Olive Oil", "Ghee", "Vinegar"] },
  { title: "Beverages", image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=1200&q=80&auto=format&fit=crop", chips: ["Fruit Juices", "Soft Drinks", "Mineral Water", "Tea", "Coffee", "Hot Chocolate"] },
  { title: "Dry Food & Pantry", image: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=1200&q=80&auto=format&fit=crop", chips: ["Rice", "Flour", "Pasta", "Sugar", "Salt", "Beans", "Lentils", "Cereals", "Tomato Products", "Canned Foods"] },
  { title: "Hotel Kitchen Supplies", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200&q=80&auto=format&fit=crop", chips: ["Sauces", "Mayonnaise", "Ketchup", "Mustard", "Spices", "Herbs", "Seasonings", "Stock Cubes", "Baking Ingredients"] },
  { title: "Frozen Foods", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=1200&q=80&auto=format&fit=crop", chips: ["Frozen Vegetables", "French Fries", "Chicken Products", "Meat Products", "Frozen Pastries"] },
];

const industries = ["Hotels", "Resorts", "Restaurants", "Cafés", "Catering Companies", "Supermarkets", "Schools", "Hospitals", "Corporate Offices", "Marine & Tourism Operators"];

const services = [
  { title: "Wholesale Food Supply", body: "Bulk food supply for hotels, restaurants and institutions." },
  { title: "Hotel Procurement", body: "Reliable sourcing of quality food products for hospitality businesses." },
  { title: "Scheduled Deliveries", body: "Daily, weekly or customised delivery schedules." },
  { title: "Custom Orders", body: "Need a specific product? Our sourcing team can help." },
];

const values = ["Integrity", "Quality", "Reliability", "Customer Satisfaction", "Professionalism", "Innovation", "Partnership"];

export default function CulinaryPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Culinary Guild" }]} />

      {/* HERO */}
      <header className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 90% at 85% 10%, oklch(0.62 0.15 48 / .12), transparent 60%)" }}
          aria-hidden="true"
        />
        <Container className="relative grid grid-cols-1 items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <FadeIn>
            <div className="mb-6.5 flex items-center gap-2.5 font-sans text-[15px] font-bold uppercase tracking-[0.14em] text-amber-d before:h-0.5 before:w-6.5 before:bg-amber before:content-['']">
              Culinary Guild · a TGS division
            </div>
            <h1 className="text-[clamp(2.5rem,5.4vw,4.125rem)] leading-[1.05] text-ink">
              Your trusted food supply partner in <em className="italic text-amber-d">Zanzibar.</em>
            </h1>
            <p className="mt-5.5 max-w-[46ch] text-lg text-soft">
              Supplying premium-quality food products to hotels, resorts, restaurants, cafés, supermarkets
              and institutional kitchens — dairy, cooking essentials, beverages and pantry staples,
              delivered with quality and consistency you can build a menu on.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button asChild variant="amber">
                <Link href="/contact">
                  Request a quote <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="#range">View products</Link>
              </Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <PhotoTile
              src="https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=1400&q=80&auto=format&fit=crop"
              alt="Premium food supply crates for hospitality kitchens"
              className="aspect-square rounded-[24px]"
              priority
            />
          </FadeIn>
        </Container>
      </header>

      {/* STATS */}
      <section className="py-14 sm:py-[72px]">
        <Container>
          <StatGrid
            variant="badge"
            accentClassName="text-amber-d"
            badgeClassName="bg-amber-wash"
            stats={[
              { icon: Grid3x3, value: "6", label: "Product categories" },
              { icon: Building2, value: "9", label: "Industries served" },
              { icon: Truck, value: "Daily", label: "Scheduled delivery" },
              { icon: Globe2, value: "Zanzibar", label: "Wide coverage" },
            ]}
          />
        </Container>
      </section>

      {/* ABOUT */}
      <section className="pb-14 sm:pb-[72px]">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="About Culinary Guild"
              title="Consistency, in every crate."
              description="Taheri General Supplies Co. Limited is a leading food supply company based in Zanzibar, serving the hospitality, tourism, retail and food service industries. We supply premium food products sourced from trusted international and regional manufacturers — high quality, competitive pricing, dependable delivery."
            />
            <p className="max-w-[70ch] text-base text-soft">
              Whether you operate a luxury resort, boutique hotel, restaurant, café, supermarket or
              catering company, we ensure your kitchen stays fully stocked with products you can trust. Our
              mission is simple: deliver quality food products with consistency, professionalism and
              outstanding customer service.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-paper-2 py-14 sm:py-[72px]">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="Why hotels trust us" title="Reasons kitchens keep reordering." />
          </FadeIn>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {whyList.map((w, i) => (
              <FadeIn key={w} delay={i * 0.03}>
                <div className="flex items-start gap-3 rounded-2xl border border-line bg-card px-5 py-4.5">
                  <Check className="mt-0.5 size-4.5 shrink-0 text-amber-d" aria-hidden="true" />
                  <p className="text-[14.5px] text-ink">{w}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* PRODUCT RANGE */}
      <section id="range" className="py-14 sm:py-[72px]">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="The range" title="An extensive product range, built for hospitality kitchens." />
          </FadeIn>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, i) => (
              <FadeIn key={cat.title} delay={i * 0.05}>
                <div className="h-full overflow-hidden rounded-2xl border border-line bg-card">
                  <PhotoTile src={cat.image} alt={cat.title} className="aspect-16/10 rounded-none border-0" />
                  <div className="p-5.5 pb-6.5">
                    <h3 className="mb-3 font-serif text-[21px] font-normal text-ink">{cat.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.chips.map((chip) => (
                        <span key={chip} className="rounded-full border border-line bg-paper-2 px-2.5 py-1 font-sans text-xs text-soft">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <p className="mt-5 inline-block rounded-full border border-line bg-paper-2 px-3.5 py-1.5 font-sans text-xs text-mute">
            Product photography &amp; SKU-level specs to follow once supplied — categories above are complete
            and accurate.
          </p>
        </Container>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-paper-2 py-14 sm:py-[72px]">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="Industries we serve" title="Stocking the businesses that never stop." />
          </FadeIn>
          <div className="flex flex-wrap gap-2.5">
            {industries.map((ind) => (
              <span key={ind} className="rounded-full border border-line bg-card px-4.5 py-2.5 font-sans text-sm font-medium text-ink">
                {ind}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="py-14 sm:py-[72px]">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="Our services" title="How supply actually works." />
          </FadeIn>
          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.05} className="border-t-2 border-amber pt-4.5">
                <h3 className="mb-2 font-sans text-base font-semibold text-ink">{s.title}</h3>
                <p className="text-sm text-soft">{s.body}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* COMMITMENT / VISION / MISSION */}
      <section className="bg-forest py-16 text-paper sm:py-24">
        <Container>
          <FadeIn>
            <div className="mb-9 max-w-[62ch]">
              <Eyebrow>Our commitment</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.875rem,3.8vw,2.875rem)] text-paper">
                Consistency is critical in hospitality.
              </h2>
              <p className="mt-3.5 text-[17px] text-[oklch(0.84_0.03_150)]">
                We are committed to delivering high-quality products, food safety and freshness, timely
                deliveries, competitive pricing, reliable customer service, and long-term partnerships
                built on trust.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[oklch(0.4_0.05_158)] bg-forest-d p-7">
              <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[oklch(0.92_0.05_140)]">Vision</div>
              <p className="mt-2.5 text-[15px] text-[oklch(0.86_0.03_150)]">
                To become Zanzibar&rsquo;s most trusted food supply and distribution company, recognised for
                quality, reliability and exceptional service.
              </p>
            </div>
            <div className="rounded-2xl border border-[oklch(0.4_0.05_158)] bg-forest-d p-7">
              <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[oklch(0.92_0.05_140)]">Mission</div>
              <p className="mt-2.5 text-[15px] text-[oklch(0.86_0.03_150)]">
                To provide hotels, restaurants and businesses with premium food products through efficient
                supply chain management, competitive pricing and outstanding customer support.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {values.map((v) => (
              <span key={v} className="rounded-full border border-[oklch(0.45_0.05_158)] px-3.5 py-1.5 font-sans text-[12.5px] text-[oklch(0.86_0.03_150)]">
                {v}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Looking for a reliable food supplier?"
        title="Let's stock your kitchen."
        description="Whether you manage a luxury hotel, restaurant, supermarket or catering company, Culinary Guild is ready to support your business with dependable food supply. Contact us for a customised quotation."
        primary={{ label: "Request a quote", href: "/contact" }}
        secondary={{ label: "Explore other divisions", href: "/#divisions" }}
      />
    </>
  );
}
