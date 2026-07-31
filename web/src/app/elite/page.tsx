import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PhotoTile } from "@/components/ui/photo-tile";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionHeading } from "@/components/sections/section-heading";
import { StatGrid } from "@/components/sections/stat-grid";
import { CTASection } from "@/components/sections/cta-section";
import { FadeIn } from "@/components/motion/fade-in";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Elite Fenestration — Architectural systems",
  description:
    "Elite Fenestration, a TGS division, is a 40-year award-winning architectural design-build firm — aluminium and glass systems, façades, railings and turnkey contracts.",
  alternates: { canonical: "/elite" },
};

const aluminiumServices = [
  "Aluminium system windows & doors · SlimLine minimalist windows",
  "German uPVC windows (DIMEX & NCL VEKA)",
  "Seamless glass railing systems",
  "Retractable mosquito mesh screen systems",
  "Venetian blinds integrated in insulated glass",
  "Glass & polycarbonate skylights",
  "Pergolas, cabanas & canopies · aluminium finns",
  "Customised aluminium, MS & SS screens",
  "Office cabins, partitions & full automation",
];

const glassServices = [
  "Glass structures & glass houses",
  "Glass shower cubicles",
  "Glass façades, glazing & claddings",
  "Glass processing · ACP cladding",
  "Aluminium expanded-mesh glazing",
  "Tensile canopies with MS / SS structures",
  "Window grills & metal fabrication",
  "Turnkey civil contracts (bungalows, flats, offices)",
  "Professional interior design services",
];

const projects = [
  { title: "Residential Tower Glazing", meta: "System windows & façade · Mumbai", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80&auto=format&fit=crop" },
  { title: "Corporate Glass House", meta: "Structural glazing · turnkey", image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1400&q=80&auto=format&fit=crop" },
  { title: "Private Villa", meta: "SlimLine windows & railings", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1400&q=80&auto=format&fit=crop" },
];

const handoffLinks = [
  { label: "Home", href: siteConfig.links.elite },
  { label: "About", href: `${siteConfig.links.elite}/about` },
  { label: "Elite Windows", href: `${siteConfig.links.elite}/elite-windows` },
  { label: "Services", href: `${siteConfig.links.elite}/our-services` },
  { label: "Projects", href: `${siteConfig.links.elite}/our-projects` },
  { label: "Contact", href: `${siteConfig.links.elite}/contact` },
];

export default function ElitePage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Elite Fenestration" }]} />

      {/* HERO */}
      <header className="relative overflow-hidden border-b-[3px] border-accent bg-char text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 70% 80% at 80% 20%, #000, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 80% at 80% 20%, #000, transparent)",
          }}
          aria-hidden="true"
        />
        <Container className="relative grid grid-cols-1 items-center gap-14 py-14 sm:py-[76px] lg:grid-cols-[1.05fr_0.95fr]">
          <FadeIn>
            <Image
              src="/assets/logo-elite.svg"
              alt="Elite Fenestration"
              width={415}
              height={200}
              className="mb-6 h-[46px] w-auto brightness-0 invert"
            />
            <div className="mb-7.5 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-[oklch(0.7_0.17_27)]">
              Be Unique · Be Yourself · Be Elite
            </div>
            <h1 className="text-[clamp(2.375rem,5.2vw,4rem)] font-light leading-[1.04] text-white">
              Forty years of <em className="italic text-[oklch(0.7_0.17_27)]">fenestration</em>, engineered.
            </h1>
            <p className="mt-5.5 max-w-[46ch] text-lg text-[oklch(0.82_0.01_250)]">
              A TGS division and award-winning architectural design-build firm — aluminium and glass
              systems, façades, railings, skylights and turnkey contracts for the world&rsquo;s most
              demanding builds.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button asChild variant="elite">
                <a href={siteConfig.links.elite} target="_blank" rel="noopener noreferrer">
                  Visit Elite Fenestration <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="ghost">
                <Link href="#services">See services</Link>
              </Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <PhotoTile
              src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1400&q=80&auto=format&fit=crop"
              alt="Aluminium and glass architectural façade detail"
              className="aspect-4/3 rounded-[18px] border-[color:oklch(0.4_0.006_250)]"
              priority
            />
          </FadeIn>
        </Container>
      </header>

      {/* STATS */}
      <section className="py-14 sm:py-[72px]">
        <Container>
          <StatGrid
            variant="plain"
            accentClassName="text-accent"
            stats={[
              { value: "40", label: "Years of heritage" },
              { value: "52", label: "Architecture awards" },
              { value: "21", label: "Service lines" },
              { value: "2", label: "Core domains" },
            ]}
          />
        </Container>
      </section>

      {/* OVERVIEW */}
      <section className="pb-14 sm:pb-[72px]">
        <Container>
          <SectionHeading
            eyebrow="The division"
            title="Engineering credibility, inside the group."
            description="Elite Fenestration brings four decades of specialist expertise to TGS — a complete architectural systems capability spanning aluminium and glass, from a single window to a full turnkey contract. This is an overview; Elite's own site holds the complete portfolio, projects and contact details."
          />
        </Container>
      </section>

      {/* SERVICES */}
      <section id="services" className="pb-14 sm:pb-[72px]">
        <Container>
          <SectionHeading eyebrow="Capabilities" title="Twenty-one service lines, two domains." />
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-2">
            <div className="bg-card p-7.5 pb-8.5">
              <div className="font-sans text-xs font-semibold uppercase tracking-wide text-accent">
                Aluminium profile &amp; services
              </div>
              <h3 className="mb-1 mt-1 font-serif text-2xl font-normal text-char">Systems, structure &amp; automation</h3>
              <ul className="mt-4.5">
                {aluminiumServices.map((s) => (
                  <li key={s} className="flex gap-2.5 border-b border-line py-2.5 text-[14.5px] text-soft last:border-b-0">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card p-7.5 pb-8.5">
              <div className="font-sans text-xs font-semibold uppercase tracking-wide text-accent">
                Glass profile &amp; services
              </div>
              <h3 className="mb-1 mt-1 font-serif text-2xl font-normal text-char">Glazing, façades &amp; turnkey</h3>
              <ul className="mt-4.5">
                {glassServices.map((s) => (
                  <li key={s} className="flex gap-2.5 border-b border-line py-2.5 text-[14.5px] text-soft last:border-b-0">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* PROJECTS TEASER */}
      <section className="bg-paper-2 py-14 sm:py-[72px]">
        <Container>
          <FadeIn>
            <div className="mb-12 max-w-[62ch]">
              <Eyebrow className="text-accent [&::before]:bg-accent">Selected work</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.875rem,3.8vw,2.875rem)] text-ink">Built across the skyline.</h2>
              <span className="mt-3.5 inline-block rounded-full border border-line bg-paper-2 px-3.5 py-1.5 font-sans text-xs text-mute">
                Placeholder projects — full portfolio on the Elite Fenestration website.
              </span>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {projects.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.06}>
                <PhotoTile src={p.image} alt={p.title} className="mb-3 aspect-4/3 rounded-[14px]" />
                <div className="font-serif text-[19px] text-ink">{p.title}</div>
                <div className="font-sans text-[13px] text-mute">{p.meta}</div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* GATEWAY */}
      <section className="py-14 sm:py-[72px]">
        <Container>
          <div className="flex flex-col flex-wrap items-start gap-7.5 rounded-[18px] bg-char p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-11">
            <div>
              <div className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[oklch(0.7_0.17_27)]">
                Continue on Elite&rsquo;s site
              </div>
              <h3 className="max-w-[20ch] font-serif text-[28px] font-light">
                The full portfolio lives at elitefenestration.com
              </h3>
              <p className="mt-2 max-w-[48ch] text-[15px] text-[oklch(0.78_0.01_250)]">
                TGS gives you the overview — Elite&rsquo;s own site is the system of record for projects,
                products and direct contact.
              </p>
              <div className="mt-4.5 flex flex-wrap gap-2.5">
                {handoffLinks.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[oklch(0.4_0.01_250)] px-3.5 py-1.5 font-sans text-[13px] text-[oklch(0.82_0.01_250)] transition-colors after:ml-1 after:text-[oklch(0.7_0.17_27)] after:content-['↗'] hover:border-[oklch(0.7_0.17_27)] hover:text-white"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
            <Button asChild variant="elite" className="whitespace-nowrap">
              <a href={siteConfig.links.elite} target="_blank" rel="noopener noreferrer">
                Visit Elite Fenestration <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="One group, three specialisms"
        title="Need décor and glazing on the same project?"
        description="Brief TGS once and we'll coordinate across divisions — sisal décor from BSI, food supply from Culinary Guild, and fenestration from Elite."
        primary={{ label: "Talk to TGS", href: "/contact" }}
        secondary={{ label: "Explore Better Sisal", href: "/bsi" }}
      />
    </>
  );
}
