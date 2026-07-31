# Taheri General Supplies (TGS) — Website

Production Next.js implementation of the TGS corporate website, covering all three
divisions: **Better Sisal Initiative** (sustainable sisal décor), **Culinary Guild**
(premium food supply) and **Elite Fenestration** (architectural systems).

This app was built from a Claude Design HTML/CSS/JS prototype (see `../project/` and
`../chats/` at the repo root for the original design source and design rationale) and
rebuilt as a typed, componentized, accessible, SEO-ready production codebase.

## Tech stack

- **Next.js 16** (App Router, Turbopack, React 19)
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (CSS-first theme, brand tokens in `src/app/globals.css`)
- **Framer Motion** — subtle scroll-reveal only, respects `prefers-reduced-motion`
- **Radix UI primitives** (Accordion, Select, Label, Slot) styled shadcn/ui-style
- **Lucide icons**
- **React Hook Form + Zod** for the contact form, with a typed `/api/contact` route ready to be wired to a real CRM/email integration

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build (Turbopack)
npm run start   # serve the production build
npm run lint    # ESLint (flat config, next/core-web-vitals + typescript)
npx tsc --noEmit  # type-check only
```

## Project structure

```
web/
  src/
    app/                    # App Router routes
      page.tsx              # Home
      about/page.tsx
      bsi/page.tsx           # Better Sisal Initiative
      culinary/page.tsx
      elite/page.tsx
      products/page.tsx      # Filterable catalogue (36 SKUs)
      products/[id]/page.tsx # Product detail (generateStaticParams over all SKUs)
      contact/page.tsx
      api/contact/route.ts   # Validates + logs inquiries (swap in a real integration)
      sitemap.ts / robots.ts / opengraph-image.tsx
      layout.tsx             # Fonts, metadata, JSON-LD, Navbar/Footer shell
      globals.css            # Tailwind v4 theme tokens (brand palette, fonts, keyframes)
    components/
      layout/                # Navbar, Footer, Breadcrumb, SkipLink
      sections/               # Page-level building blocks (Hero pieces, DivisionCard,
                                # ProductCard, StatStrip/StatGrid, FAQAccordion,
                                # ContactForm, Timeline, Testimonial, CTASection…)
      motion/fade-in.tsx      # Reduced-motion-aware scroll reveal wrapper
      ui/                     # Primitives: Button, Input, Textarea, Select, Accordion,
                                # Label, Container, Eyebrow, PhotoTile, PlaceholderTile
    lib/
      products.ts             # BSI product data (36 SKUs) + query helpers
      collections.ts          # 5 BSI collections (Msingi/Nguzo/Anga/Mwanga/Uhai)
      site.ts                 # Site config, nav links, footer links
      validations/contact.ts  # Zod schema shared by the form and the API route
      utils.ts                # `cn()` class-merge helper
    types/product.ts
  public/assets/               # Brand logos (TGS, BSI, Elite) — colour-corrected SVGs
  next.config.ts               # Image remotePatterns/qualities, formats
```

There is intentionally no `/pages`, `/hooks`, or `/styles` directory — this app has no
legacy Pages Router code, no custom hooks were needed beyond what Radix/RHF provide,
and styling lives in Tailwind utility classes plus the single `globals.css` token file
rather than a separate stylesheet tree.

## Content notes

- **Product photography**: BSI product tiles intentionally use a labelled placeholder
  swatch (`PlaceholderTile`) rather than stock photography — per the client's explicit
  direction, real product photography will be supplied and swapped in later. Every
  other photographic slot (heroes, division cards, Culinary categories, Elite
  projects) uses licensed Unsplash imagery via `next/image` with `remotePatterns`
  configured in `next.config.ts`.
- **Figures and specs** (pricing, lead times, company milestones, leadership,
  testimonials) are realistic placeholders, clearly flagged in-page, pending the
  client's verified data — this mirrors the source design's documented gaps.

## Accessibility & SEO

- Skip-to-content link, semantic landmarks (`nav`/`main`/`footer`), single `h1` per
  page, visible focus rings, `aria-current`/`aria-pressed`/`aria-expanded` on
  stateful controls, and reduced-motion support throughout.
- Per-page `metadata` (title templates, description, canonical URL, Open Graph +
  Twitter Card), a generated OG image, `sitemap.ts` covering all 36 product routes,
  `robots.ts`, and JSON-LD (`Organization` sitewide, `Product` on detail pages).
- Verified with Lighthouse (desktop) against a local production build:
  **Accessibility 100 · SEO 100 · Performance 98–100** on every route, **Best
  Practices 96–100** (the only recurring deduction is blocked outbound requests to
  the Unsplash image CDN inside this sandboxed dev environment — not present in a
  normal deployment).

## Deployment (Vercel)

1. Push this repository to GitHub (see below).
2. In Vercel: **New Project → Import** the GitHub repo, set the **Root Directory** to
   `web` (this app lives in a subdirectory, not the repo root).
3. Framework preset: **Next.js** (auto-detected). No environment variables are
   required for the current feature set — the contact form endpoint
   (`src/app/api/contact/route.ts`) has no external dependencies yet. When you wire
   it to a real CRM/email provider, add the relevant keys as Vercel environment
   variables and reference them from that route handler.
4. Deploy. Update `src/lib/site.ts` → `siteConfig.url` to the final production domain
   once known, so canonical URLs/sitemap/OG tags resolve correctly.

## Git / GitHub

This project lives inside a larger repository whose root also contains `project/`
(the original Claude Design export) and `chats/` (design-session transcripts) for
provenance. To push just this app's history, either:

- keep the monorepo layout and set Vercel's **Root Directory** to `web`, or
- ask to have `web/` split out into its own repository if a standalone repo is
  preferred.

## Summary of improvements over the original prototype

The source was a static, hand-rolled HTML/CSS/JS prototype (one shared stylesheet,
vanilla JS for the product filter/detail pages). This rebuild:

- Ports every page (Home, About, Better Sisal, Products listing + detail, Culinary
  Guild, Elite Fenestration, Contact) to typed, componentized React, with the design
  system's OKLCH brand palette expressed as Tailwind v4 theme tokens instead of a
  hand-maintained CSS file.
- Replaces the vanilla-JS product filter/detail logic with server-rendered data
  (`generateStaticParams` prerenders all 36 product pages) and a small, typed client
  component for the interactive filter — fixing a real layout-shift bug the port
  surfaced (CLS 0.36 → 0) by resolving the active filter server-side instead of via
  `useSearchParams` + an empty Suspense fallback.
- Adds real form validation (Zod + React Hook Form) with inline field errors and a
  working (if stubbed) POST endpoint, replacing the prototype's client-only
  `preventDefault` demo submit.
- Adds the accessibility and SEO scaffolding the prototype had none of: skip link,
  landmarks, focus states, per-page metadata, sitemap, robots.txt, structured data.
- Fixes several WCAG AA color-contrast shortfalls found by an actual Lighthouse
  audit (small label text, SDG badges, the amber and leaf button variants) at the
  token/component level rather than one-off overrides.
- Colour-corrects the three brand SVG logos (TGS/BSI/Elite), whose `<defs>` had been
  stripped empty by a prior SVG optimiser, using the class→hex mapping documented in
  the design chat transcript.
