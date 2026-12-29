# LeapsDev Website

Marketing website for **LeapsDev** ([leapsdev.com](https://leapsdev.com)), *The Frontier AI Company*: the full voice AI stack (real-time transport, speech, language models, telephony) built by one team and run on the client's terms, in the cloud, a private cloud or on-premises.

The site presents LeapsDev's products and its voice AI engineering services under one umbrella.

**Live:** https://leapsdev-web.vercel.app/ (deploys automatically from `main`)

---

## Contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Site map](#site-map)
- [Editing content](#editing-content)
- [Design system](#design-system)
- [Images](#images)
- [SEO](#seo)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4, shadcn/ui, Radix primitives |
| Motion | `motion`, Lenis smooth scroll; every animation respects `prefers-reduced-motion` |
| 3D | three.js with `@react-three/fiber` and `drei` (homepage hero only, lazy-loaded; phones get a static image) |
| Icons | lucide-react, Tabler icons, simple-icons |
| Fonts | Satoshi (local, `public/fonts`) and Geist / Geist Mono |
| Forms | [Web3Forms](https://web3forms.com) (the site is static, so there is no server) |
| Output | Static export (`output: "export"`), hosted on Vercel |

Package manager: **npm only**.

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/asif-zulfiqar/leapsdev-web.git
cd leapsdev-web
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev
```

Open http://localhost:3000.

## Environment variables

Copy `.env.example` to `.env.local`. The file name must start with a dot; `.env.local` is git-ignored and must never be committed.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Yes, for forms | Web3Forms access key used by the contact and waitlist forms. It is inlined at build time, so also add it in Vercel (Project Settings, Environment Variables) and redeploy. Without it, forms fall back to WhatsApp. |
| `UNSPLASH_ACCESS_KEY` | No | Used only by `scripts/fetch-images.mjs` to search photos through the official Unsplash API. The site itself never reads it. |

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local development server on port 3000 |
| `npm run build` | Production build; writes the static site to `out/` |
| `npm run start` | Serves a production build (use `npx serve out` for the static export) |
| `npm run lint` | ESLint |
| `node scripts/capture.mjs <url> <out.png> [--viewport] [--wait=ms] [--width=1440]` | Full-page screenshot with Playwright, for design review at 375, 768 and 1440 |
| `node scripts/fetch-images.mjs` | Search and download Unsplash photos (see [Images](#images)) |
| `node scripts/prepare-images.mjs [--force]` | Convert originals in `images-src/` to the 800 and 1600 px WebP files the site uses |
| `node scripts/capture-sphere.mjs` | Re-render the hero sphere fallback image |

Playwright needs its browsers once: `npx playwright install chromium`.

## Project structure

```
app/                    Routes (App Router), layout, global CSS, sitemap.ts, robots.ts
  services/[slug]/      Service pages
  products/[slug]/      Product pages
  industries/[slug]/    Industry pages
  about/  contact/
components/
  sections/             Homepage sections and the site header and footer (one section per file)
  templates/            Page templates: service, services overview, product, industry, simple
  services/             Service page visuals: diagrams, process timeline, layer stack
  products/             Product frame
  mockups/              Opsode agent-builder UI (a drawn UI, not a fake screenshot)
  three/                3D hero sphere
  ui/                   Shared primitives (buttons, accordion, forms, badges, photo, etc.)
content/                ALL site copy and data, typed (see below)
hooks/  lib/            Shared hooks and helpers
public/                 brand/ (logos), fonts/, images/
scripts/                Dev tooling (screenshots, image pipeline)
docs/                   SITEMAP.md, IMAGES.md (photo credits)
```

## Site map

| Section | Pages |
|---|---|
| Home | `/` |
| Products | `/products/opsode` (private beta), `/products/on-prem`, `/products/observability`, `/products/white-label`, `/products/inference` (coming soon, with waitlist) |
| Services | `/services` plus the service pages at `/services/[slug]`, grouped into Voice AI & Agents, Speech & Model Engineering, Voice Platform Integrations, Real-Time Engineering, Telephony & Integration, Migration, On-Premises, Advisory & Audits and Operate & Scale |
| Industries | `/industries/call-centers`, `banking`, `insurance`, `healthcare`, `agencies` |
| Company | `/about`, `/contact` |
| Generated | `/sitemap.xml`, `/robots.txt` |

The full list with groups and status is in [`docs/SITEMAP.md`](docs/SITEMAP.md).

## Editing content

All copy lives in `content/`. Components never hard-code text.

| File | Holds |
|---|---|
| `site.ts` | Company name, tagline, contact details, navigation, footer |
| `home.ts` | Homepage sections |
| `products.ts` | Products, their status and capabilities |
| `services.ts`, `services/*.ts` | Service groups and every service page, one file per group |
| `industries.ts` | Industry pages |
| `pages.ts` | About and contact copy |
| `forms.ts` | Form labels and endpoints |
| `photos.ts` | Photo slots |
| `types.ts` | The TypeScript types for all of the above |

Rules of thumb:

- **Add a service, product or industry:** add an entry to the matching content file. The route, metadata, sitemap entry and menus are generated from it.
- **Hide a section:** set its array to `[]`.
- **Rename a product:** change the name in `content/products.ts` only; URLs use function-based slugs and do not change.
- **Copy style:** short, confident and specific. No invented numbers, clients, logos, testimonials, prices or certifications.

## Design system

- **Accent:** signal orange `#FF5A1F` is the only accent colour, used as a fill; hover `#E8410A`, orange text on light `#C93605`. Text on orange is always ink, never white.
- **Tokens:** ink `#0A0A0A`, carbon `#141414`, linen `#F2F1ED`, paper `#FBFAF8`, fog `#D5D3CC`. They are defined in `app/globals.css`; use tokens, not ad-hoc hex values.
- **Layout:** a floating glass navbar; light and dark sections alternate, each with its own visual device.
- **Accessibility and performance:** keyboard-accessible menus, tabs and accordions; one `<h1>` per page; no horizontal scroll at 375, 768, 1280 and 1536 px; Lighthouse performance target of 85 or more; 3D and images are lazy-loaded.

## Images

Photos come from Unsplash under the [Unsplash License](https://unsplash.com/license): real, natural, non-famous people and places; no posed stock smiles and no visible third-party logos. Files live in `public/images/<section>/<name>-800.webp` and `-1600.webp`. Every photo, photographer and source link is listed in [`docs/IMAGES.md`](docs/IMAGES.md), together with how to replace one.

Until a real Opsode screenshot exists, the product frame shows the drawn agent-builder UI. Do not add screenshots of third-party sites.

## SEO

- Per-page `<title>`, description and canonical URL, set from the content files.
- `FAQPage` and related JSON-LD on product, service and industry pages.
- `sitemap.xml` and `robots.txt` are generated at build time from the content arrays.
- Exactly one `<h1>` per page.

## Deployment

The site is a static export hosted on **Vercel**.

1. Push to `main`; Vercel builds and deploys automatically (feature branches get preview URLs).
2. Environment variables are set in Vercel, not in the repository.
3. Because the output is static, there are no API routes; form submissions go to Web3Forms. Removing `output: "export"` from `next.config.ts` later enables API routes and ISR without rewriting components.

## Contributing

- Branch off `main` (for example `feat/…` or `fix/…`) and open a pull request.
- Before pushing, run `npm run lint` and `npm run build`, and check changed pages at 375, 768 and 1440 px.
- Never commit `.env*` files (except `.env.example`) or API keys.
- Use clear commit messages in the form `feat: …`, `fix: …`, `docs: …`.

## Company

LeapsDev.com (Pvt) Ltd. Contact: [Contact@leapsdev.com](mailto:Contact@leapsdev.com).