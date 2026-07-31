import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PhotoTile } from "@/components/ui/photo-tile";
import { SectionHeading } from "@/components/sections/section-heading";
import { Timeline } from "@/components/sections/timeline";
import { CTASection } from "@/components/sections/cta-section";
import { FadeIn } from "@/components/motion/fade-in";

export const metadata: Metadata = {
  title: "About TGS",
  description:
    "Taheri General Supplies brings specialist divisions under one accountable group — the Better Sisal Initiative, Culinary Guild and Elite Fenestration.",
  alternates: { canonical: "/about" },
};

const model = [
  { n: "Parent", title: "TGS — the group", body: "Owns governance, quality systems, export logistics and the single client relationship. The accountable face across every category we supply." },
  { n: "Division", title: "Better Sisal Initiative", body: "Sustainable sisal décor crafted by East African artisans — a self-contained design and production world inside the group." },
  { n: "Division", title: "Culinary Guild", body: "Premium food supply for hospitality kitchens across Zanzibar — dairy, pantry, beverages and frozen goods, delivered reliably." },
  { n: "Division", title: "Elite Fenestration", body: "Architectural aluminium & glass systems and turnkey contracts — 40 years of engineering credibility." },
];

const values = [
  { title: "Quality first", body: "Every product and install held to an audited standard, regardless of division." },
  { title: "Responsibly sourced", body: "Renewable materials and fair, dignified work built into the supply chain." },
  { title: "Globally capable", body: "Export documentation, packaging and freight handled to destination." },
  { title: "One partnership", body: "A single, accountable relationship across multiple categories." },
];

const milestones = [
  { year: "1985", title: "Architectural roots", description: "The fenestration practice that becomes Elite is established, beginning four decades of glass and aluminium expertise." },
  { year: "2016", title: "Taheri General Supplies founded", description: "TGS is formed as a diversified supply group with responsible sourcing at its core." },
  { year: "2021", title: "Better Sisal Initiative launches", description: "The group commits to transforming East Africa's sisal heritage into premium, sustainable décor." },
  { year: "2026", title: "Culinary Guild launches", description: "TGS extends into premium food supply — stocking hotel, resort and restaurant kitchens across Zanzibar." },
  { year: "2026", title: "One group, global reach", description: "Three divisions, 36 sisal products, 21 fenestration service lines and a growing footprint across markets." },
];

const leadership = [
  { initials: "TS", role: "Founder & Group Director" },
  { initials: "AK", role: "Head, Better Sisal Initiative" },
  { initials: "FZ", role: "Head, Culinary Guild" },
  { initials: "RM", role: "Head, Elite Fenestration" },
  { initials: "NE", role: "Director, Exports & Operations" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About the group"
        title={
          <>
            A diversified supplier, built on <em className="italic text-leaf-d">rigour and responsibility.</em>
          </>
        }
        description="Taheri General Supplies brings specialist divisions under one accountable group — so the breadth of a trading house comes with the discipline of a manufacturer."
      />

      {/* LEAD */}
      <section className="py-14 sm:py-[72px]">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeIn>
            <Eyebrow>Our story</Eyebrow>
            <p className="mt-4 font-serif text-[26px] font-light leading-[1.42] text-ink">
              TGS was founded to do one thing well at scale:{" "}
              <em className="italic text-leaf-d">source responsibly, make to standard, and deliver dependably</em> —
              across categories most suppliers keep separate.
            </p>
            <p className="mt-4 text-soft">
              What began as a focused supply operation has grown into a group with three specialist
              divisions: the Better Sisal Initiative, turning East Africa&rsquo;s natural sisal heritage into
              refined décor; Culinary Guild, supplying premium food products to hotels, resorts and
              restaurants; and Elite Fenestration, a four-decade architectural systems firm. Different
              materials, different geographies — one operating standard.
            </p>
            <p className="mt-4 text-soft">
              Today we serve procurement teams, architects, developers and hospitality groups who would
              rather consolidate trusted capability than juggle vendors. The group provides the governance,
              logistics and single point of contact; each division provides the depth.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="grid grid-cols-2 gap-3.5">
            <PhotoTile
              src="https://images.unsplash.com/photo-1638310533874-6c124c012e1d?w=1400&q=80&auto=format&fit=crop"
              alt="TGS team reviewing product samples"
              className="aspect-3/4"
            />
            <PhotoTile
              src="https://images.unsplash.com/photo-1707978932202-751b08324daf?w=1400&q=80&auto=format&fit=crop"
              alt="Warehouse and logistics operations"
              className="aspect-3/4"
            />
          </FadeIn>
        </Container>
      </section>

      {/* MODEL */}
      <section className="bg-paper-2 py-14 sm:py-[72px]">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="The model" title="How a diversified group stays dependable." />
          </FadeIn>
          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
            {model.map((m, i) => (
              <FadeIn key={m.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-card p-7">
                  <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf-d">{m.n}</div>
                  <h3 className="my-3 font-serif text-[23px] font-normal text-ink">{m.title}</h3>
                  <p className="text-[14.5px] text-soft">{m.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* VALUES */}
      <section className="py-16 sm:py-24">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="What we stand for" title="Four commitments, applied everywhere." />
          </FadeIn>
          <div className="grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.05} className="border-t-2 border-leaf pt-5">
                <h3 className="mb-2 font-sans text-base font-semibold text-ink">{v.title}</h3>
                <p className="text-[14.5px] text-soft">{v.body}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* TIMELINE */}
      <section className="bg-paper-2 py-14 sm:py-[72px]">
        <Container>
          <FadeIn>
            <div className="mb-12 max-w-[62ch]">
              <Eyebrow>Milestones</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.875rem,3.8vw,2.875rem)] text-ink">A short history.</h2>
              <span className="mt-3.5 inline-block rounded-full border border-line bg-paper-2 px-3.5 py-1.5 font-sans text-xs text-mute">
                Illustrative timeline — to be finalised with verified company dates.
              </span>
            </div>
          </FadeIn>
          <FadeIn>
            <Timeline entries={milestones} />
          </FadeIn>
        </Container>
      </section>

      {/* LEADERSHIP */}
      <section className="py-16 sm:py-24">
        <Container>
          <FadeIn>
            <div className="mb-12 max-w-[62ch]">
              <Eyebrow>Leadership</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.875rem,3.8vw,2.875rem)] text-ink">The people accountable for the standard.</h2>
              <span className="mt-3.5 inline-block rounded-full border border-line bg-paper-2 px-3.5 py-1.5 font-sans text-xs text-mute">
                Placeholder profiles — to be replaced with real leadership.
              </span>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 gap-4.5 sm:grid-cols-3 lg:grid-cols-5">
            {leadership.map((p, i) => (
              <FadeIn key={p.initials} delay={i * 0.05}>
                <div
                  className="mb-3.5 flex aspect-square items-center justify-center rounded-2xl"
                  style={{ background: "linear-gradient(140deg, var(--color-forest), var(--color-forest-d))" }}
                >
                  <span className="font-serif text-[34px] font-normal text-paper">{p.initials}</span>
                </div>
                <div className="font-serif text-[19px] text-ink">Name Surname</div>
                <div className="font-sans text-[13px] text-leaf-d">{p.role}</div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Work with us"
        title="One group. Three specialisms. Endless briefs."
        description="Tell us what you're building and we'll route you to the right division — or both."
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "Explore Better Sisal", href: "/bsi" }}
      />
    </>
  );
}
