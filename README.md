# Taheri General Supplies (TGS) — Website

Production-ready Next.js implementation of the TGS website, covering the three TGS
divisions: **Better Sisal Initiative**, **Culinary Guild**, and **Elite
Fenestration**.

## Where things live

- **`web/`** — the production Next.js/TypeScript/Tailwind app. This is the real,
  deployable site. See **[`web/README.md`](./web/README.md)** for setup,
  architecture, deployment, and a full summary of what was built.
- **`project/`** — the original Claude Design (claude.ai/design) HTML/CSS/JS
  prototype bundle this app was built from. Kept for design provenance; not part of
  the shipped site.
- **`chats/`** — the design-session transcripts showing how the design evolved
  (concept selection, brand colors, the addition of Culinary Guild, etc.). Useful
  context for *why* things look the way they do, but not something a build depends
  on.

## Quick start

```bash
cd web
npm install
npm run dev
```

Full instructions — including the project structure, deployment steps for Vercel,
accessibility/SEO notes, and a summary of the improvements made over the original
prototype — are in **[`web/README.md`](./web/README.md)**.
