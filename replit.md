# Dr JP Calitz Inc — Orthopaedic Surgeon Website

A professional 5-page medical specialist website for Dr JP Calitz Inc, a specialist orthopaedic surgeon practice based in Pretoria, South Africa (Netcare Montana Hospital).

## Run & Operate

- `pnpm --filter @workspace/dr-jp-calitz run dev` — run the frontend website (port assigned by workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, wouter routing, framer-motion animations
- UI: shadcn/ui components, Tailwind CSS
- Fonts: Cormorant Garamond (headings), Raleway (subheadings/labels), Lato (body) — via Google Fonts
- Build: Vite

## Where things live

- `artifacts/dr-jp-calitz/` — the main website artifact
- `artifacts/dr-jp-calitz/src/pages/` — Home, About, Services, FAQs, Contact, not-found
- `artifacts/dr-jp-calitz/src/components/layout/` — Header and Footer shared components
- `artifacts/dr-jp-calitz/src/index.css` — brand colour palette and font setup
- `artifacts/dr-jp-calitz/public/logo.png` — Dr JP Calitz Inc logo
- `attached_assets/` — original brand assets and copy documents

## Architecture decisions

- Frontend-only (no backend needed for this marketing/brochure site)
- All copy is inline in the React components — no CMS; update copy directly in the page files
- Logo imported from `/public/logo.png` (not the attached_assets alias)
- Google Fonts loaded via CSS @import at the top of index.css
- framer-motion used for scroll-triggered animations and staggered card entrances

## Product

A 5-page professional medical website with:
- **Home** — Hero, trust strip, 6-service grid, about teaser, affiliations, contact CTA
- **About** — Full bio, qualifications, memberships, clinical focus, philosophy quote, beyond the clinic
- **Services** — All 6 orthopaedic services with full copy and bullet points
- **FAQs** — Accordion-style with 7 Q&As and patient info checklist
- **Contact** — Practice details, operating hours, contact form, Google Maps embed
- Global sticky header with logo, nav, click-to-call, and "Book an Appointment" CTA
- Global footer with address, hours, quick links, maps, and legal links

## Brand Colours

- Background: #FAF9F7 | Section alt: #F2EFEB
- Headings: #9C8B7A (taupe-bronze) | Accent teal: #4A9FA8 | Warm gold: #C4A882
- Body text: #3A3530 | Footer bg: #2C2825

## User preferences

- Warm, refined aesthetic — not clinical-cold
- Cormorant Garamond for headings, Raleway for labels, Lato for body
- Thin rule lines above/below section headings (brand signature)
- Cards use gold left-border accent and soft warm shadows

## Gotchas

- Google Fonts @import must be the FIRST line in index.css (before @import "tailwindcss")
- Logo is at `public/logo.png`, imported as `/logo.png` in components
- Contact form submits locally only (no backend email handler) — wire up a form service when needed
- Google Maps iframe uses a query-based embed URL (no API key required)
