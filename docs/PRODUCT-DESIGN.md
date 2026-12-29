# Product pages: design spec (replaces the shared product template)

Goal: each product page looks like a different, real SaaS product page (the level of retellai.com, vapi.ai, dograh.com, usetuner.ai, prosodi.ai, speko.com), not five copies of one template. Copy stays as written in content/products.ts unless a section below needs new lines.

## Step 0: study the references before writing code
Capture full pages and look at them:
node scripts/capture.mjs https://www.retellai.com reference/retell.png
node scripts/capture.mjs https://vapi.ai reference/vapi.png
node scripts/capture.mjs https://www.dograh.com reference/dograh.png
node scripts/capture.mjs https://usetuner.ai reference/tuner.png
node scripts/capture.mjs https://www.cekura.ai reference/cekura.png
node scripts/capture.mjs https://prosodi.ai reference/prosodi.png
node scripts/capture.mjs https://speko.com reference/speko.png
For each, note in reference/NOTES.md: hero layout, how big the product visual is, type scale, spacing, how sections differ from each other, what makes it feel premium. Use layout ideas only; never copy their text, logos or images.

## Rules that kill the "AI template" look
1. Every product page has its OWN hero layout (listed below). No shared ProductHero for all five.
2. The product visual is the hero's main element: at least 55% of the hero width, or full width under the headline. No small icon illustrations.
3. Mockups look like real software: dense, realistic labels and values, tables, status pills, charts with axes, timestamps. No grey skeleton bars, no empty cards.
4. Two-tone "claim. payoff." headings: only in the hero and at most one other section per page. All other headings are one colour.
5. Remove the boxed "is in development" note. Use a small "Coming soon" pill next to the product name only.
6. FAQ and waitlist headings are different on every page (write them per product). Never "Questions, answered. Before you sign up." or "Be first in." again.
7. Section rhythm differs per page (see each page); not the same dark/light alternation and spacing everywhere.
8. Mono eyebrows (01 — LABEL) on at most half of the sections.
9. Motion is purposeful: a transcript that types, a chart that draws, a call that routes. Respect prefers-reduced-motion. No floating glow blobs.
10. Mobile 375: the hero visual stays visible (scaled or simplified), never hidden.

## Opsode: "platform" direction (reference: Retell, Vapi)
- Hero: centred, very large headline (clamp to ~88px desktop), one-line subline, CTAs "Request early access" + "Try the live demo". Under it, full-width product frame (max 1200px, slight perspective tilt that flattens on scroll) showing the Opsode workspace: left sidebar (Agents, Numbers, Calls, Analytics, Keys), centre a flow canvas with 5 connected nodes (Greeting → Verify caller → Look up order → Answer → Escalate), right panel "Providers" with STT / LLM / TTS / SIP dropdowns set to "Your account", bottom a live call strip with a waveform and timer.
- Strip under hero: "Bring keys for" + provider-type chips (Speech-to-text, LLM, Text-to-speech, Storage, SIP trunk). No vendor logos.
- "Hear it": three sample calls as audio-player cards (play button, animated waveform, duration) and a transcript that types as it "plays" (simulated, no real audio needed; label "Sample call").
- Bento (mixed sizes, each tile a mini real UI): flow builder node editor; REST API code tile; numbers tile (SIP trunk / Twilio number rows); analytics tile (calls per day bar chart + success rate); reliability tile (multi-region map dots + retry log).
- Four steps as a horizontal timeline with a screenshot-like card per step.
- Use cases: 6 tiles, each with a one-line scenario, in a 3x2 grid on a light band.
- Pricing: two cards + a small calculator (minutes per month slider × $0.04 / $0.02 = platform fee) with the note that provider usage is billed by the providers.
- Enterprise: split block, left text, right checklist. FAQ: two columns. Final CTA: big centred line + both buttons.

## LeapsDev On-Prem: "editorial / technical" direction (reference: Dograh)
- LIGHT page (paper background), dark text; the only light product page.
- Hero: left-aligned headline over a full-width isometric illustration of a building boundary ("Your data center") containing the stack as stacked layers (Telephony, Noise cancellation, STT, LLM, TTS, Dashboard), drawn in SVG with thin orange lines, and a dashed perimeter labelled "Nothing crosses this line".
- "The stack you bring": interactive switcher. A row per layer; clicking a layer shows 2-3 options for that layer (e.g. STT: "Our tuned model", "Open-weight model", "Your existing engine") and the diagram highlights that layer.
- Numbered sections 01-05 as big editorial blocks: huge numeral, heading, two lines, and a technical drawing each, alternating left/right: 01 Data never leaves (packet path stops at the perimeter), 02 Models on your GPUs (rack with GPU cards), 03 Works with your contact center (PBX → dialer → agent → CRM line diagram), 04 Three ways to run (three columns, each a small topology sketch), 05 Built for regulated teams (industry list with what stays inside for each).
- Delivery timeline: discovery → install → tuning → support, as a thin horizontal line with dates-free milestones.
- FAQ heading e.g. "What security teams ask us." Waitlist: a quiet inline form in a bordered panel, heading e.g. "Plan an on-prem pilot."

## LeapsDev Observe: "dashboard" direction (reference: Tuner, Cekura)
- Hero: split; left headline and CTAs, right a large observability dashboard: a call table (time, agent, duration, score, status pass/fail pills, 8 rows), above it 3 KPI tiles (calls today, pass rate, p90 latency) and a small latency line chart with axes.
- Simulate: a "test run" UI: list of simulated callers (accent, patience, interruptions) running with progress bars and pass/fail results appearing one by one.
- Evaluate: scorecard UI for one call: rubric rows with scores, flags (hallucination, scope, escalation), overall score ring.
- Monitor: per-turn latency waterfall (end of speech, STT, LLM, TTS bars per turn) + an alert rule builder card ("If p90 latency > X for 5 min, alert #ops").
- Debug: a failed call timeline with the failing layer highlighted, and a button-like chip "Save as regression test".
- Works with: plain wordmark row (Opsode, LiveKit, Pipecat, Custom API).
- FAQ heading e.g. "How teams use Observe." Waitlist heading e.g. "Get early access to Observe."

## LeapsDev White-label: "your brand" direction (reference: Prosodi)
- Hero: centred headline; below it the agency console mockup with a brand toggle (3 swatches). Clicking a swatch re-themes the console instantly (logo text "Northwind Voice" / "Acme Calls" / "Your brand", accent colour, domain in the fake URL bar). Auto-cycles every 4 s when idle.
- Agency console: clients table (client, agents, minutes this month, plan, status), a revenue card.
- Per-client pricing: plan editor card (monthly price, included minutes, overage rate) + a margin calculator (your price − platform cost = margin per client).
- Client workspace: a sign-in screen on the client's domain, side by side with the workspace view.
- Who it's for: three wide rows with a small illustration each.
- Steps: 4 steps as cards that build the console piece by piece.
- FAQ heading e.g. "What agencies ask before they resell." Waitlist heading e.g. "Launch your own voice AI brand."

## LeapsDev Inference: "developer" direction (reference: Speko)
- Darkest page, code-forward, mono accents.
- Hero: split; left headline and CTAs, right a code panel with tabs (cURL, Python, TypeScript) showing one request that streams STT → LLM → TTS, with a response pane that streams JSON events line by line.
- Pipeline: one API box fanning out to six layers (WebRTC, VAD, Noise cancellation, STT, LLM, TTS) with a moving packet.
- Model catalog: a filterable table (layer, model type, streaming yes/no, deployment cloud/on-prem) with filter chips; generic model types, no vendor names.
- Routing and failover: an animated router diagram where the primary fails and traffic moves to the backup, with a small event log.
- SDKs: four cards with a 3-line snippet each (REST, WebSocket streaming, Browser, SIP).
- FAQ heading e.g. "Developer questions." Waitlist heading e.g. "Get an API key when it opens."

## Done means
- npm run build passes; lint clean.
- Screenshot each product page at 375 and 1440 with real scrolling (scroll step by step; full-page shots hide reveal-animated sections), put them side by side with the reference captures, and fix anything that still looks like the others or like a template.