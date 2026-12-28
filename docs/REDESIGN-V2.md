# LeapsDev redesign v2: from "AI template" to startup-grade

Read this whole file before touching any section. It replaces the visual rules in `DESIGN-BRIEF.md` where the two disagree. Content (words, pages, links) stays as it is unless a prompt says otherwise. Only the design changes.

Reference screenshots are in `docs/design-refs/v2/`. Open them with the Read tool before you design anything:

- `ref-vapi.jpg`: atmosphere photo hero, live-call widget in the hero, big product screens on coloured backgrounds, enterprise grid.
- `ref-linear.jpg`: huge real product UI right under the hero, calm medium-weight type, hairline 3-column feature grids.
- `ref-elevenlabs.jpg`: light, airy, product tabs, logo wall, bento cards with imagery.
- `ref-retell.jpg`: real photography, image-backed bento cards, one coloured hero visual.
- `current-home-*.jpg` and `current-pages.jpg`: our site today. Compare against these.

## 1. Why the current site reads as AI-generated

These are the problems to remove. Check each section against this list before you call it done.

1. **One recipe, repeated twelve times.**
   - What we do: big two-line headline with a grey second line, a small paragraph on the right, and a black box under it.
   - What the reference sites do: change the layout from section to section.
2. **Label noise.** The homepage has about 40 small monospace uppercase labels and pills: SAMPLE CALL, CALLER, WHO?, WHERE IT RUNS, 01, 02 and more. Real sites use one quiet eyebrow at most.
3. **Disclaimers inside the design.** Lines like "Illustrative", "Sample call and sample data", "Endpoints can change" and "sample figures" make the product look fake. Remove them from the sections. One footnote in the footer covers it (section 4).
4. **No imagery and no atmosphere.**
   - What we have: flat black and flat white boxes only.
   - What every reference has:
     - real photography (Retell)
     - atmospheric gradients (Vapi, ElevenLabs)
     - large real product UI (Linear, Vapi)
   - We now have all three in `public/images/` (section 3).
5. **Heavy type everywhere.**
   - What we do: Inter Tight 600 at tight tracking for every heading.
   - What top sites do: 400–500 weight, shorter headlines, more air.
6. **The product is small.**
   - What we do: Opsode appears as small dark boxes on dark backgrounds.
   - What the reference sites do: show the product big, often bleeding off the bottom of a coloured panel.
7. **Same density everywhere.** There are no full-bleed moments, no bento grids and no big single statements, so the scroll has no rhythm.
8. **The hero looks broken.** The right card is cut off by the screen edge.

## 2. New visual rules

**Type**

| Role | Desktop | Mobile |
|---|---|---|
| H1 | Inter Tight 500, 76px, line-height 1.0, tracking -0.035em | 44px |
| H2 | Inter Tight 500, 52px, line-height 1.05, tracking -0.03em | 34px |
| H3 | Inter Tight 500, 24px, tracking -0.015em | |
| Body | Inter 17px / 1.6, ash on light, stone on dark | |
| Small | Inter 14px | |

- Grey second-line headlines are allowed only in the hero. Everywhere else a heading is one colour.
- Keep headings short: 3–7 words where the content allows. If it doesn't, keep the words and use the H2 size.
- **Eyebrow:** at most one per section. Inter 14px, sentence case, ash, no pill border, no mono.
- **Mono (Geist Mono):** only for code, latency figures, prices inside product UI, and phone numbers. Never for labels.

**Colour**
- Tokens: ink, carbon, graphite, ash, stone, fog, linen, paper, and signal #FF5A1F as the accent (see `ORANGE-THEME.md`).
- Signal is always a fill: primary buttons, one active state per component, and the atmosphere images.
- Never use signal for borders or text links.

**Surfaces**
- Cards: radius 20px, inner elements 12px.
- Hairline borders: 1px, fog on light, `#1E1E20` on dark.
- No drop shadows on light cards. Product shots get one large soft shadow.

**Spacing**
- Section padding 160px top and bottom on desktop, 96px on mobile.
- Container 1200px; product shots may go up to 1360px.
- Heading to body gap 20px; body to visual 64px.

**Rhythm.** No two neighbouring sections share a layout. Pick from these:
- full-bleed atmosphere with a centred statement
- big product shot
- bento grid of 3–5 cards
- split text and visual
- list or table
- image cards (photography)

**Motion**
- Fade-up 12px over 600ms with ease-out, one stagger per group.
- Product shots get slight parallax, at most 40px.
- Only the stack section may pin to the scroll. Respect `prefers-reduced-motion`.

**Startup feel.** The owner wants it to feel like a funded startup.
- Confident, short, and calm.
- One big idea per screen, not five small ones.
- Large product proof early.
- Logos and numbers near the top.

## 3. New assets

Copy these into the repo exactly as listed. Use `next/image` or `<img>` with width and height set, and lazy-load everything below the hero.

| File | Size | Use |
|---|---|---|
| `public/images/atmos/hero-field-dark.webp` | 2880×1440 | Hero background: signal light streaks on ink, dark on the left for text. Also the closing CTA. |
| `public/images/atmos/aura-signal.webp` | 1600×1200 | Card background, strongest accent (featured card, Opsode). |
| `public/images/atmos/aura-dawn.webp` | 1600×1200 | Card or panel background, signal glow from below. |
| `public/images/atmos/aura-ink.webp` | 1600×1200 | Quiet dark card background. |
| `public/images/atmos/aura-paper.webp` | 1600×1200 | Light card background with a faint signal tint. |
| `public/images/product/opsode-calls.webp` | 3200×1760 | Raw app screen: call list, waveform, transcript with tool calls, fee. |
| `public/images/product/opsode-agent-builder.webp` | 3200×1760 | Raw app screen: system prompt, tools, provider stack, test call. |
| `public/images/product/opsode-analytics.webp` | 3200×1760 | Raw app screen: KPIs, call volume, why calls ended, latency by layer. |
| `public/images/product/opsode-providers.webp` | 3200×1760 | Raw app screen: BYOK provider cards, vault, routing rules. |
| `public/images/product/opsode-*-shot.webp` | 3200×1500 | The same four screens composed on an atmosphere background, bleeding off the bottom. Use as-is for big product moments. |
| `public/images/industries/*.webp` | existing | Real photos per industry. They are already in the repo but the homepage doesn't use them. |

The raw screens are images, not code. Put them in a simple frame: rounded 16px corners, a 1px `#1E1E20` border and a soft shadow. Do not rebuild them in JSX, and do not add "sample" captions.

## 4. Honesty without noise

Add one line to the site footer, small and ash: "Product screens show sample data." Remove every other "illustrative / sample / can change" line from the sections.

## 5. How to work, every prompt

1. Read this file and the reference images. Load the `frontend-design` skill.
2. Before changing anything, take Playwright screenshots of the sections you are about to change at 1440 and 390.
3. Build. Then take screenshots again, put them side by side with the matching reference image, and write down 3 things that still look weaker than the reference. Fix them, and repeat once more.
4. Check:
   - `npm run build`, lint and typecheck pass.
   - No horizontal scroll at 390.
   - No contrast failures.
   - Images have alt text.
   - LCP image (the hero) is not lazy-loaded.
5. Do not commit, push or create branches. Do not change words, except removing the disclaimers listed above.
