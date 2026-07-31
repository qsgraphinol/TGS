import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { ContactForm } from "@/components/sections/contact-form";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Export Desk",
  description:
    "Product inquiry, specification support, custom work or a turnkey brief — one form reaches the right TGS division. We respond within one business day.",
  alternates: { canonical: "/contact" },
};

const asideBlocks = [
  { title: "Our response promise", body: "One business day to a named contact — not a ticket number.", promise: true },
  { title: "Export desk", body: "Logistics, documentation & freight", link: { label: siteConfig.contact.exportsEmail, href: `mailto:${siteConfig.contact.exportsEmail}` } },
  { title: "General & trade", body: siteConfig.contact.phone, link: { label: siteConfig.contact.generalEmail, href: `mailto:${siteConfig.contact.generalEmail}` } },
  { title: "Better Sisal Initiative", body: "Décor sales & custom work", link: { label: "Visit the BSI division →", href: "/bsi" } },
  { title: "Culinary Guild", body: "Premium food supply", link: { label: "Visit the Culinary Guild division →", href: "/culinary" } },
  { title: "Elite Fenestration", body: "Architectural systems", link: { label: "elitefenestration.com ↗", href: siteConfig.links.elite, external: true } },
];

const faqs = [
  { question: "Do you export internationally, and what are your shipping terms?", answer: "Yes. TGS ships across three continents and 18+ markets. We handle export documentation, protective packaging and freight to destination, and can quote EXW, FOB or CIF depending on your preference. Share your destination and we'll advise on the most efficient route." },
  { question: "What are minimum order quantities and lead times for BSI products?", answer: "Most catalogue pieces are available from a single unit, with volume pricing for trade and contract orders. Indicative lead time is 6–8 weeks depending on size, quantity and finish — because each piece is hand-woven. Confirmed timelines are provided with every quote." },
  { question: "Can BSI produce custom sizes, finishes or bespoke pieces?", answer: "Absolutely. Beyond the catalogue, our artisan network produces bespoke sisal creations — mats, rugs, carpets and made-to-spec forms tailored to your space, concept and sustainability goals. Tell us the brief and we'll scope it." },
  { question: "How is sisal sustainable, and which SDGs does BSI support?", answer: "Sisal is a fast-growing, renewable, biodegradable agave fibre that's minimally processed. The craft is largely women-led and fairly paid. Our commitments align to UN SDGs 5, 8, 12, 13 and 15 — gender equality, decent work, responsible production, climate action and life on land." },
  { question: "How are products packaged and protected for freight?", answer: "Pieces are protected with appropriate cushioning and rigid outer packaging sized to the item, palletised for larger orders. We optimise for safe arrival and efficient volumetric weight, and can accommodate specific carrier or labelling requirements." },
  { question: "Do you supply food products outside Zanzibar?", answer: "Culinary Guild currently focuses on hotels, resorts, restaurants and retailers across Zanzibar, with daily and scheduled delivery. For inquiries outside this area, contact us and we'll advise on options." },
  { question: "How do I engage Elite Fenestration for a build project?", answer: "You can brief us here and we'll coordinate, or go direct: the Elite Fenestration division operates its own site at elitefenestration.com with full project portfolio, services and contact. For projects needing both décor and glazing, briefing TGS once lets us coordinate both divisions." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact & export desk"
        title={
          <>
            Tell us what you&rsquo;re <em className="italic text-leaf-d">building.</em>
          </>
        }
        description="Product inquiry, specification support, custom work or a turnkey brief — one form reaches the right division. We respond within one business day."
      />

      <section id="form" className="py-14 sm:py-[72px]">
        <Container className="grid grid-cols-1 items-start gap-9 lg:grid-cols-[1.2fr_0.8fr]">
          <ContactForm />
          <div className="space-y-4">
            {asideBlocks.map((b) => (
              <div
                key={b.title}
                className={
                  b.promise
                    ? "rounded-2xl bg-forest p-6 text-white"
                    : "rounded-2xl border border-line bg-paper-2 p-6"
                }
              >
                <h3 className={`mb-2.5 font-sans text-sm font-semibold ${b.promise ? "text-white" : "text-ink"}`}>
                  {b.title}
                </h3>
                <p className={`text-[14.5px] ${b.promise ? "text-[oklch(0.85_0.03_150)]" : "text-soft"}`}>{b.body}</p>
                {b.link ? (
                  b.link.external ? (
                    <a href={b.link.href} target="_blank" rel="noopener noreferrer" className="font-medium text-forest">
                      {b.link.label}
                    </a>
                  ) : (
                    <Link href={b.link.href} className="font-medium text-forest">
                      {b.link.label}
                    </Link>
                  )
                ) : null}
              </div>
            ))}
            <p className="rounded-full border border-line bg-paper-2 px-3.5 py-1.5 font-sans text-xs text-mute">
              Contact details are placeholders for the prototype.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-paper-2 py-14 sm:py-[72px]">
        <Container className="max-w-[880px]">
          <SectionHeading eyebrow="Frequently asked" title="Questions buyers ask first." />
          <FaqAccordion items={faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
        </Container>
      </section>
    </>
  );
}
