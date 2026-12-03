# LeapsDev website

Marketing site for LeapsDev: AI agents and automation (voice agents, chat agents, automation pipelines, custom AI) plus a full software, marketing and design team. Current scope: homepage only.

## Source of truth
- `docs/BRIEF.md`: positioning, offer architecture, design tokens, section order, quality bar. Read it before any UI work and follow it over your own defaults.
- `reference/`: screenshots of the current site and the reference sites (structure/feel only; never copy their text, images, logos or layouts).
- `content/home.ts`: ALL page copy. Components never hardcode copy.

## Environment
Windows, PowerShell, VS Code + Claude Code extension. npm only (never pnpm/yarn). Use PowerShell-compatible commands (no bash-only syntax like `rm -rf`).

## Stack
Next.js App Router · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui · Motion · lucide-react · Geist + Satoshi (local).

## Rules
- Use the frontend-design skill for every visual decision. Avoid generic AI aesthetics: no purple gradients, no Inter, no robot/brain imagery, no stock photos.
- Logo teal `#2B9077` is the only accent color. Use the tokens in BRIEF §3, never ad-hoc hex values.
- Product proof = HTML/Tailwind UI mockups with realistic data, not screenshots.
- Use only facts from BRIEF §1, §2 and §4. Never invent stats, client names, logos, testimonials, certifications, prices or product brand names. An empty array in content/home.ts hides its section.
- One section per component in `components/sections/`, shared bits in `components/ui/` and `components/mockups/`.
- Respect `prefers-reduced-motion`; all interactive elements keyboard-accessible; one H1.
- After finishing a section, take Playwright screenshots at 375px and 1440px, compare against BRIEF §3 and §6, and fix issues before moving on.
- Work one step at a time and stop for review after each step.

## Commands
- `npm run dev`: local dev on :3000
- `npm run build` then `npm run start`: production check
- `npm run lint`
