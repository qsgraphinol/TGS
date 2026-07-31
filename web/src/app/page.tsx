import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Boxes, Package, Users, Globe2, Building2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PhotoTile } from "@/components/ui/photo-tile";
import { SectionHeading } from "@/components/sections/section-heading";
import { StatStrip } from "@/components/sections/stat-strip";
import { DivisionCard } from "@/components/sections/division-card";
import { CollectionCard } from "@/components/sections/collection-card";
import { Testimonial } from "@/components/sections/testimonial";
import { CTASection } from "@/components/sections/cta-section";
import { FadeIn } from "@/components/motion/fade-in";
import { collectionArc, collectionList } from "@/lib/collections";

export const metadata: Metadata = {
  title: "Sustainable décor, food supply & architectural systems",
  description:
    "Taheri General Supplies unites three specialist divisions — the Better Sisal Initiative's hand-woven décor, Culinary Guild's premium food supply, and Elite Fenestration's architectural systems.",
  alternates: { canonical: "/" },
};

const industries = [
  { n: "01", title: "Hospitality", body: "Hotels & resorts wanting signature, sustainable interiors at scale." },
  { n: "02", title: "Architecture & Design", body: "Specifiers sourcing décor and fenestration together." },
  { n: "03", title: "Developers", body: "Residential & mixed-use fit-outs, end to end." },
  { n: "04", title: "Construction", body: "Reliable supply plus turnkey installation." },
  { n: "05", title: "Government & NGO", body: "Compliant, documented, impact-aligned supply." },
  { n: "06", title: "Export & Distribution", body: "Cross-border sourcing with full logistics support." },
];

const whyTgs = [
  { title: "One conscientious partner", body: "Multiple categories, a single relationship and one standard of care." },
  { title: "Renewable by default", body: "Materials chosen for their footprint, not just their finish." },
  { title: "Fair by design", body: "Dignified livelihoods built into the supply chain." },
  { title: "Globally dependable", body: "Documentation, packaging and freight handled to destination." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <header className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-[10%] -top-[30%] h-[120%] w-[60%] rounded-full"
          style={{ background: "radial-gradient(circle, oklch(0.62 0.13 142 / .1), transparent 60%)" }}
          aria-hidden="true"
        />
        <Container className="relative grid grid-cols-1 items-center gap-11 py-20 sm:py-[80px] lg:grid-cols-[1.02fr_0.98fr]">
          <FadeIn>
            <Eyebrow>Sustainable industrial supply</Eyebrow>
            <h1 className="mt-[22px] text-[clamp(2.625rem,5.8vw,4.75rem)] text-ink">
              From the earth, <em className="font-serif italic text-leaf-d">made to last.</em>
            </h1>
            <p className="mt-[26px] max-w-[48ch] text-[19px] text-soft">
              Taheri General Supplies unites three specialist divisions — hand-woven sisal décor, premium
              food supply, and architectural fenestration — under one promise: industrial capability,
              sourced and made with care for people and place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button asChild>
                <Link href="#divisions">
                  Explore our divisions <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="#sustainability">Our impact</Link>
              </Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="relative">
            <PhotoTile
              src="https://images.unsplash.com/photo-1598616068517-c75ad397a436?w=1400&q=80&auto=format&fit=crop"
              alt="Hand-woven sisal pendant lighting in a sunlit interior"
              className="aspect-4/5 rounded-[200px_200px_18px_18px]"
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <div className="absolute left-0 top-[30px] rounded-2xl border border-line bg-card px-[18px] py-3.5 shadow-[0_14px_40px_-18px_rgba(40,60,30,0.4)] lg:-left-[26px]">
              <div className="font-serif text-[30px] leading-none text-forest">100%</div>
              <div className="mt-0.5 font-sans text-[11px] text-mute">Natural sisal fibre</div>
            </div>
            <div className="absolute bottom-10 right-0 rounded-2xl border border-line bg-card px-[18px] py-3.5 shadow-[0_14px_40px_-18px_rgba(40,60,30,0.4)] lg:-right-5">
              <div className="font-serif text-[30px] leading-none text-forest">5</div>
              <div className="mt-0.5 font-sans text-[11px] text-mute">UN SDGs advanced</div>
            </div>
          </FadeIn>
        </Container>
      </header>

      <StatStrip
        stats={[
          { icon: Boxes, value: "3", label: "specialist divisions" },
          { icon: Package, value: "36", label: "handcrafted products" },
          { icon: Users, value: "500+", label: "artisans supported" },
          { icon: Globe2, value: "18", label: "export markets" },
          { icon: Building2, value: "40yr", label: "build heritage" },
        ]}
      />

      {/* INTRO */}
      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 items-center gap-11 lg:grid-cols-[0.85fr_1.15fr]">
          <FadeIn className="grid grid-cols-2 gap-3.5">
            <PhotoTile
              src="https://images.unsplash.com/photo-1640739355178-d7e0817a0a44?w=1400&q=80&auto=format&fit=crop"
              alt="Artisan hands weaving natural sisal fibre"
              className="aspect-3/4 rounded-[120px_18px_18px_18px]"
            />
            <PhotoTile
              src="https://images.unsplash.com/photo-1534953342533-7711c98712be?w=1400&q=80&auto=format&fit=crop"
              alt="Finished sisal décor styled in a living space"
              className="mt-9 aspect-3/4 rounded-[18px_18px_120px_18px]"
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <Eyebrow>Who we are</Eyebrow>
            <p className="mt-4 font-serif text-[26px] font-light leading-[1.4] text-ink">
              A diversified supplier with a conscience — proving that{" "}
              <em className="italic text-leaf-d">scale and responsibility</em> belong in the same sentence.
            </p>
            <p className="my-4.5 text-soft">
              TGS brings specialist capabilities under one roof: sustainable sisal décor crafted by East
              African artisans, premium food supply for hospitality kitchens, and architectural
              fenestration engineered for demanding builds. Across all three, we hold to renewable
              sourcing, fair work and dependable delivery.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {["Renewable materials", "Fair, dignified work", "Audited quality", "Export-ready"].map((v) => (
                <span
                  key={v}
                  className="rounded-full border border-line bg-card px-[15px] py-2 font-sans text-[13px] text-soft"
                >
                  {v}
                </span>
              ))}
            </div>
            <Link href="/about" className="lk mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-forest">
              More about TGS <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </FadeIn>
        </Container>
      </section>

      {/* DIVISIONS */}
      <section id="divisions" className="bg-paper-2 py-16 sm:py-24">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="Our divisions" title="Three businesses, one set of values." />
          </FadeIn>
          <div className="grid grid-cols-1 gap-5.5 md:grid-cols-2 lg:grid-cols-3">
            <FadeIn>
              <DivisionCard
                href="/bsi"
                image="https://images.unsplash.com/photo-1590751518505-1fc2d227ef9b?w=1400&q=80&auto=format&fit=crop"
                imageAlt="Hand-woven sisal pendant lamp"
                tag="Better Sisal Initiative"
                title="Sustainable sisal décor"
                description="Hand-woven lighting, furniture and décor in 100% natural sisal — a journey from African land to living spaces, crafted largely by women artisans."
                stats={[
                  { value: "36", label: "Products" },
                  { value: "5", label: "Collections" },
                  { value: "100%", label: "Natural fibre" },
                ]}
                cta="Discover BSI"
              />
            </FadeIn>
            <FadeIn delay={0.08}>
              <DivisionCard
                href="/culinary"
                image="https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1400&q=80&auto=format&fit=crop"
                imageAlt="Premium food supply crates for hospitality kitchens"
                tag="Culinary Guild"
                tagClassName="text-[oklch(0.58_0.15_48)]"
                title="Premium food supply"
                description="Dairy, cooking essentials, beverages, pantry staples and frozen foods — wholesale supply for hotels, resorts, restaurants and retail across Zanzibar."
                stats={[
                  { value: "6", label: "Categories" },
                  { value: "9", label: "Industries" },
                  { value: "Daily", label: "Delivery" },
                ]}
                cta="Discover Culinary Guild"
              />
            </FadeIn>
            <FadeIn delay={0.16}>
              <DivisionCard
                href="/elite"
                image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80&auto=format&fit=crop"
                imageAlt="Modern architectural glass and aluminium façade"
                tag="Elite Fenestration"
                tagClassName="text-clay"
                title="Architectural fenestration"
                description="A 40-year, award-winning design-build firm — aluminium & glass systems, façades, railings and turnkey architectural contracts."
                stats={[
                  { value: "40yr", label: "Heritage" },
                  { value: "52", label: "Awards" },
                  { value: "21", label: "Services" },
                ]}
                cta="Explore Elite"
              />
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* SUSTAINABILITY */}
      <section id="sustainability" className="bg-forest py-16 text-paper sm:py-24">
        <Container>
          <FadeIn>
            <div className="mb-12 max-w-[62ch]">
              <Eyebrow className="text-[oklch(0.78_0.12_140)] [&::before]:bg-leaf">Sustainability &amp; impact</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.875rem,3.8vw,2.875rem)] text-paper">
                Conscious by design, not by claim.
              </h2>
              <p className="mt-3.5 text-[17px] text-[oklch(0.84_0.03_150)]">
                Sisal is fast-growing, biodegradable and minimally processed. The hands that weave it earn
                fair, dignified income. Our commitments are embedded in the process — and aligned to the UN
                Sustainable Development Goals.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-3">
            {[
              { n: "SDG 5 · 8", title: "People first", body: "Fair income, skill-building and recognition for women artisans — inclusive growth and community resilience." },
              { n: "SDG 12", title: "Made responsibly", body: "Renewable fibre, minimal processing and low-waste production over synthetic alternatives." },
              { n: "SDG 13 · 15", title: "Lighter on land", body: "A biodegradable material with a reduced carbon footprint, supporting climate action and life on land." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-[oklch(0.4_0.05_158)] bg-forest-d p-6.5">
                <span className="inline-block rounded-full bg-[oklch(0.4_0.06_150)] px-2.5 py-1.5 font-sans text-[11px] font-semibold text-[oklch(0.92_0.05_140)]">
                  {s.n}
                </span>
                <h3 className="mt-4 mb-2 font-serif text-[21px] font-normal text-paper">{s.title}</h3>
                <p className="text-sm text-[oklch(0.82_0.03_150)]">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-2xl border border-[oklch(0.4_0.05_158)] sm:grid-cols-4">
            {[
              { v: "100%", k: "Natural sisal fibre" },
              { v: "500+", k: "Artisans in network" },
              { v: "5", k: "UN SDGs advanced" },
              { v: "Low", k: "Processing footprint" },
            ].map((i, idx) => (
              <div
                key={i.k}
                className={`p-6.5 ${idx !== 3 ? "border-b border-[oklch(0.4_0.05_158)] sm:border-b-0 sm:border-r" : ""}`}
              >
                <div className="font-serif text-[38px] leading-none text-leaf">{i.v}</div>
                <div className="mt-1.5 font-sans text-xs text-[oklch(0.8_0.03_150)]">{i.k}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* COLLECTIONS */}
      <section id="collections" className="py-16 sm:py-24">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="BSI · From earth to light"
              title="Five collections, woven by hand."
              description="The catalogue follows sisal's journey — each collection named in Swahili for the chapter it tells."
            />
            <div className="mb-7 flex flex-wrap gap-2 font-sans text-xs text-mute">
              {collectionArc.map((step, i) => (
                <span key={step}>
                  <b className="text-clay">{step}</b>
                  {i < collectionArc.length - 1 ? " → " : ""}
                </span>
              ))}
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {collectionList.map((c, i) => (
              <FadeIn key={c.key} delay={i * 0.05}>
                <CollectionCard collection={c} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-paper-2 py-16 sm:py-24">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="Industries served" title="Specified by people who build with intention." />
          </FadeIn>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <FadeIn key={ind.n} delay={i * 0.04}>
                <div className="h-full rounded-2xl border border-line bg-card p-[26px]">
                  <div className="font-serif text-[30px] leading-none text-leaf-d">{ind.n}</div>
                  <h3 className="mb-2 mt-3.5 font-sans text-base font-semibold text-ink">{ind.title}</h3>
                  <p className="text-sm text-soft">{ind.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY TGS */}
      <section className="py-16 sm:py-24">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="Why TGS" title="Responsibility you can specify." />
          </FadeIn>
          <div className="grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-4">
            {whyTgs.map((w, i) => (
              <FadeIn key={w.title} delay={i * 0.05} className="border-t-2 border-leaf pt-5">
                <h3 className="mb-2 font-sans text-base font-semibold text-ink">{w.title}</h3>
                <p className="text-[14.5px] text-soft">{w.body}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <Testimonial
        quote={
          <>
            &ldquo;They let us hit our ESG targets <em className="italic text-[oklch(0.9_0.05_90)]">and</em> our
            design brief — the sustainability story is real, not a sticker.&rdquo;
          </>
        }
        who="Design Director · Boutique Resort Group"
        note="Placeholder — to be replaced with verified client reference"
      />

      <CTASection
        eyebrow="Start a conversation"
        title="Build something worth making."
        description="Product inquiry, specification support or a turnkey brief — our team responds within one business day."
        primary={{ label: "Request a quote", href: "/contact" }}
        secondary={{ label: "Browse products", href: "/products" }}
      />
    </>
  );
}
