# LeapsDev redesign: design brief

This brief is the source of truth for the new LeapsDev look. Read it fully before changing any UI.

## 1. What we are building

- A redesign of the existing site, not a new site. Every route, page and `content/*.ts` file stays. Only the visual layer changes: tokens, layout, components, sections, motion.
- The homepage becomes a **sales landing page** that walks a visitor step by step: curiosity first, then understanding, proof, a developer path, pricing and deployment, and a final call to action. See `docs/design-refs/visitor-journey.jpg`.
- All LeapsDev products are **developer-first**: every product page and the homepage give engineers a way to start (Docs, API reference, code samples, "Start building") without booking a call.

## 2. Quality bar

The current site and the reference mockups are a **starting point, not the ceiling**. The result must look like a top-tier 2026 AI company site. Study these before designing and match their level of craft:

- vapi.ai: dark, confident, product-led hero with a live call.
- linear.app, vercel.com: precision, spacing, typography, restraint.
- apple.com, x.com: monochrome luxury, big type, generous whitespace.
- elevenlabs.io/agents, retellai.com: voice demo in the first screen.

Rules that keep it from looking AI-generated:

- No generic gradient washes, no glassmorphism everywhere, no emoji, no stock icons as decoration, no card grids where every card looks the same.
- Vary section layouts: split, full-bleed, bento, sticky scroll, table. No two consecutive sections share a layout.
- Headlines are short and specific. Do not repeat the "Claim. Fragment." two-sentence heading pattern on every section.
- Every visual must explain something (a call, a layer, a screen). No decoration for its own sake.
- Real detail: realistic transcripts, tool calls, dashboard rows, prices. Never lorem ipsum.

## 3. Theme: monochrome luxury, signal accent

| Token | Hex | Use |
| --- | --- | --- |
| ink | #0A0A0A | Text on light, dark sections, primary buttons |
| carbon | #141414 | Cards on dark |
| graphite | #232322 | Borders on dark |
| ash | #6B6963 | Small grey text on light (passes 4.5:1) |
| stone | #8E8C86 | Grey text on dark, large grey headline parts |
| fog | #D5D3CC | Borders on light |
| linen | #F2F1ED | Page background |
| paper | #FBFAF8 | Cards on light |
| **signal** | **#FF5A1F** | The single accent |
| on-signal | #0A0A0A | Text and icons on signal, never white |
| signal-deep | #E8410A | Hover and pressed fills |
| ember | #C93605 | The rare orange words on paper and linen |
| signal-ring | #FFA27A | Focus ring of the primary button |

**Accent rules (important):**

- Signal covers about **5 to 15 percent** of any screen. Black, white and the greys carry the rest.
- Signal is always a **fill**, never an outline. Active tabs, the active stack layer, primary highlight chips, the mic button, the live dot, selected states and the main CTA band are **solid signal with ink text**. Do not use signal borders or signal outlined boxes.
- Primary buttons stay black (`ink`) on light and `linen` on dark; one hero CTA may be signal.

## 4. Type

- Display: **Inter Tight 600**, tracking −4% to −5.5%, line height 0.92 to 1.0. Hero 80 to 124 px, section headings 48 to 72 px.
- Body: **Inter 400/500**, 15 to 19 px, line height 1.5 to 1.6, max 60 to 70 characters per line.
- Labels, prices, live states, code: **Geist Mono**, small caps style, letter spacing 0.1 to 0.12em.
- Load fonts with `next/font/google`.

## 5. Visual language

- Brand visuals are in `public/images/brand/`: `voice-ribbon-dark.webp` (hero, dark cards), `voice-ribbon-light.webp` (light cards), `voice-orb.webp` (agent and product cards). Use them instead of generic illustrations.
- A slow drift or scale on the ribbon is fine; a voice bar (animated bars) marks anything you can talk to.
- Real UI is the main visual: the Opsode dashboard, call timelines, transcripts, code windows.

## 6. Motion

- Use `motion` (already installed). UI transitions 150 to 300 ms, section reveals 600 to 900 ms, ease-out.
- Scroll-linked storytelling where it explains something (the stack section, the call story).
- Respect `prefers-reduced-motion`: everything must look finished with motion off.

## 7. Homepage, top to bottom

Reference: `docs/design-refs/landing-mockup-full.jpg`. Improve on it; do not copy it pixel for pixel.

1. **Announcement bar**: "Opsode is live in private beta at $0.04 per minute." + link to docs.
2. **Nav**: Products, Developers, Solutions (services, use cases, industries), Pricing, Company. Right side: Docs, "Start building". Keep the existing mega-menu content, restyled.
3. **Hero: the hook.** Eyebrow "The Frontier AI Company", H1 "Voice AI you own. Every layer of it." (approved tagline, keep exactly). Right side: a recorded call card with transcript and a "Who answered: a person or an agent?" guess interaction that reveals it was an agent. CTAs: "Talk to an agent" and "Start building".
4. **Stack strip**: LiveKit, Pipecat, Asterisk, FreeSWITCH, Vapi, Retell, Ultravox, WhatsApp as quiet wordmarks.
5. **Our stack (convert the existing section).** Keep the idea of today's "Every layer of voice AI. Under one roof." section (`docs/design-refs/current-our-stack-section.png`): the stacked layer illustration with a list of layers and their tech chips. Rebuild it in the new theme: dark section, monochrome layered panels, the active layer **filled signal**, sticky scroll so each layer lights up as the visitor scrolls. Reuse the existing layer names, descriptions and tech chips from `content/home.ts` as they are.
6. **One call, step by step**: the same call from the hero followed through the layers in tabs or a scroll story (SIP, noise before/after, live transcript, tool call JSON, voice).
7. **Opsode dashboard**: a realistic product screen showing that same call (audio timeline, transcript, tool calls, provider keys, the call's fee). Built in code until real screens are supplied.
8. **Developer first**: "From API key to first call" in three steps, a code window with cURL / Node.js / Python tabs (mark as illustrative), links to Docs, API reference, Changelog, Status.
9. **Industries (new section).** All 11 industries from `content/industries`: Call centers and BPOs, Banking, Insurance, Healthcare, Agencies, Debt collection, Logistics, Education, Travel and hospitality, Retail, Telecom. Not a plain grid: a selectable list on the left and a detail panel on the right showing a real call example for the selected industry (use each industry page's sample call content), linking to the industry page.
10. **Products**: Opsode (live, $0.04/min) as the large card; On-Prem, Observe, White-label, Inference as coming soon.
11. **Pricing you can check**: minutes slider comparing platform fees: Opsode $0.04/min, Vapi $0.05/min hosting, Retell AI $0.055/min voice infrastructure. Note: platform fee only, rates as published December 2026.
12. **Deployment**: Cloud, Private cloud, On-premises.
13. **FAQ** (existing home FAQ content).
14. **Closing CTA**: "Still not sure? Ask it yourself." with the talking-agent bar, plus "Start building" and "Book a demo".
15. **Footer**: columns + very large "LeapsDev." wordmark cut at the bottom edge.

## 8. Other pages

After the homepage is approved, apply the same tokens and components to every other template (product, service, industry, use case, about, contact, legal). Content stays as it is.

## 9. Technical rules

- Next.js static export (`output: "export"`, `trailingSlash: true`) must keep working; `npm run build` must pass with lint and type checks clean.
- Keep SEO pieces: metadata, canonicals, JSON-LD, sitemap, robots, og image.
- No horizontal scroll at 375 and 390 px. Check 1440, 1024, 768, 390.
- Text contrast at least 4.5:1 (3:1 for 24 px and larger).
- Work directly on `main`. Do not create branches.

## 10. How to check your own work

After each section: run the dev server, take screenshots at 1440 and 390 with the Playwright MCP, compare with the references and this brief, list what looks generic or weak, fix it, then move on.
