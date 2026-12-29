# LeapsDev website

Marketing site for LeapsDev, The Frontier AI Company: the full voice AI stack (real-time transport, speech, LLMs, telephony) run on the client's terms (cloud, private cloud or on-premises), as engineering services and its own products. Scope: multi-page static site (home, /products/[slug], /services and /services/[slug], /industries/[slug], /about, /contact); see BRIEF §4.

## Source of truth
- `docs/BRIEF.md`: positioning, offer, design tokens, sitemap, homepage order, quality bar. Read it before any UI work and follow it over your own defaults.
- `reference/`: screenshots of the current site and the reference sites (structure/feel only; never copy their text, images, logos or layouts).
- `content/`: ALL copy, typed, one file per section type (site, home, products, services, industries, pages, forms). Components never hardcode copy.

## Environment
Windows, PowerShell, VS Code + Claude Code extension. npm only (never pnpm/yarn). Use PowerShell-compatible commands (no bash-only syntax like `rm -rf`).

## Stack
Next.js App Router · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui · Motion · lucide-react · Geist + Satoshi (local).

## Rules
- Use the frontend-design skill for every visual decision. Avoid generic AI aesthetics: no purple gradients, no Inter, no robot/brain imagery, no stock photos.
- The accent is signal orange `#FF5A1F` (fills only), hover `#E8410A`; orange text on light is `#C93605`. Text on orange is always ink `#0A0A0A`, never white. No teal or cobalt anywhere. Use the tokens in `app/globals.css` (DESIGN-BRIEF §3), never ad-hoc hex values.
- Product proof = real product screenshots where they exist (`public/images/opsode.png`). No fake UI widgets, mocked dashboards or status pills in cards.
- Use only facts from BRIEF §1, §2 and §4. Never invent stats, client names, logos, testimonials, certifications, prices or product brand names. An empty array in content/ hides its section.
- One section per component in `components/sections/`, page templates in `components/templates/`, shared bits in `components/ui/`.
- Respect `prefers-reduced-motion`; all interactive elements keyboard-accessible; one H1 per page.
- After finishing a section or page, take Playwright screenshots at 375px and 1440px, compare against BRIEF §3 and §6, and fix issues before moving on.
- Work one step at a time and stop for review after each step.

## Commands
- `npm run dev`: local dev on :3000
- `npm run build` then `npm run start`: production check
- `npm run lint`
- `node scripts/capture.mjs <url> <out.png> [--viewport] [--wait=ms]`: capture a reference screenshot at 1440
