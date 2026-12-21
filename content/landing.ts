import type { Cta, Link, SampleCall } from "./types";
import { developers, startBuilding } from "./chrome";
import { home } from "./home";
import { photos } from "./photos";
import { productBySlug, productName, productsCopy } from "./products";
import { opsodePage } from "./product-pages/opsode";

/*
 * Copy for the redesigned homepage sections (DESIGN-BRIEF §7.3 to §7.14). The hero call is the
 * "Appointment booking" sample call from the Opsode page, so the same call runs through the hero, the
 * call story, the Opsode dashboard and the product page. Everything shown from that call is sample data:
 * one footer line says so (footer.sampleNote), never a caption in the sections (REDESIGN-V2 §4).
 * The stack section itself keeps its copy in content/home.ts (home.stack).
 */

const booking = opsodePage.hear.calls.find((c) => c.id === "booking") as SampleCall;

/** The tools the agent calls during the booking call, for the call story. */
type ToolCall = { tool: string; args: Record<string, string>; result: string };
const bookingTools = {
  verify: { tool: "verify_caller", args: { name: "Sam Rivera", date_of_birth: "03-04" }, result: "verified" },
  slots: { tool: "find_slots", args: { after: "friday" }, result: "monday_am, tuesday_pm" },
} satisfies Record<string, ToolCall>;

/* --------------------------------------------------------------------- Hero (§7.3) */

export type HeroCall = {
  call: SampleCall;
  /** The pill under the hero buttons that opens the call panel. */
  hook: string;
  /** Accessible name of the panel's close button. */
  close: string;
  replayLabel: string;
  controls: { play: string; pause: string; replay: string };
  speakers: { caller: string; unknown: string; agent: string };
  question: string;
  options: { person: string; agent: string };
  outcome: { right: string; wrong: string };
  reveal: string;
  follow: Link;
};

export const heroCtas: { talk: Cta; build: Cta } = {
  // No live agent endpoint yet: the hero offers a demo call through the contact page. When a live agent
  // exists, switch this back to "Talk to an agent" and point it at the agent.
  talk: { label: "Book a demo call", href: "/contact", variant: "primary" },
  build: startBuilding,
};

export const heroCall: HeroCall = {
  call: booking,
  hook: "Hear a 27-second call. Person or agent?",
  close: "Close the call",
  replayLabel: "Transcript replay",
  controls: { play: "Play the transcript", pause: "Pause the transcript", replay: "Replay the transcript" },
  speakers: { caller: "Caller", unknown: "Who?", agent: "Agent" },
  question: "Who answered: a person or an agent?",
  options: { person: "A person", agent: "An agent" },
  outcome: { right: "Right. An agent answered.", wrong: "It was an agent." },
  reveal: "The new rows above are what it did in the booking system while it talked.",
  follow: { label: "Follow this call through the stack", href: "#call-story" },
};

/** The Opsode screen that rises out of the bottom of the hero (REDESIGN-V2 §3: a composed *-shot, used as is). */
export const heroShot = {
  src: "/images/product/opsode-calls-shot.webp",
  width: 3200,
  height: 1500,
  /** Phones show the call list, large enough to read (the Opsode section shows the open call). */
  crop: { x: 19, zoom: 306 },
  alt: "Opsode's calls screen: the list of today's calls, and the appointment call from this page with its waveform, transcript, tool calls, latency per turn, providers and fee.",
};

/* The strip under the hero (§7.4) is the logo marquee: its copy is home.techStrip in content/home.ts. */

/* --------------------------------------------------------------------- One call, step by step (§7.6) */

/** latency: how long the step took on the sample call, in Geist Mono beside the step (sample data). */
type StepBase = { id: string; tab: string; title: string; body: string; link: Link; latency: { value: string; label: string } };

export type CallStep =
  | (StepBase & { kind: "speak"; line: string; speaker: string })
  | (StepBase & { kind: "stt"; partials: string[]; finalLabel: string; partialLabel: string })
  | (StepBase & { kind: "llm"; calls: { tool: string; args: Record<string, string>; result: string }[] })
  | (StepBase & { kind: "tts"; reply: string; chunksLabel: string })
  | (StepBase & { kind: "log" });

export type CallStory = {
  id: string;
  title: string;
  lede: string;
  tabsLabel: string;
  steps: CallStep[];
};

const callerLine = booking.lines.find((l) => l.who === "caller")?.text ?? "";
const slotsLine = booking.lines.filter((l) => l.who === "agent")[1]?.text ?? "";

export const callStory: CallStory = {
  id: "call-story",
  title: "One sentence, five systems.",
  lede: "The call from the top of the page, slowed down. Each step is a layer we build, and each one can run on your servers.",
  tabsLabel: "Steps of the call",
  steps: [
    {
      id: "speak",
      kind: "speak",
      tab: "The caller speaks",
      title: "Telephony and voice activity",
      body: "The call reaches the agent over your SIP trunk, a WebRTC widget or WhatsApp.",
      link: { label: "SIP trunking", href: "/services/sip-trunking" },
      latency: { value: "120 ms", label: "end of turn" },
      line: callerLine,
      speaker: "Caller",
    },
    {
      id: "stt",
      kind: "stt",
      tab: "Speech becomes text",
      title: "Speech-to-text",
      body: "Streaming transcription, tuned to your vocabulary and your call audio.",
      link: { label: "Custom speech-to-text", href: "/services/custom-stt" },
      partials: callerLine
        ? [callerLine.split(" ").slice(0, 3).join(" "), callerLine.split(" ").slice(0, 5).join(" "), callerLine.split(" ").slice(0, 6).join(" "), callerLine]
        : [],
      partialLabel: "partial",
      finalLabel: "final",
      latency: { value: "180 ms", label: "final transcript" },
    },
    {
      id: "llm",
      kind: "llm",
      tab: "The model decides",
      title: "Language model and tools",
      body: "The model follows your rules and calls your tools.",
      link: { label: "LLM development", href: "/services/llm-development" },
      calls: [bookingTools.verify, bookingTools.slots],
      latency: { value: "290 ms", label: "decision" },
    },
    {
      id: "tts",
      kind: "tts",
      tab: "A voice replies",
      title: "Text-to-speech",
      body: "Low-latency speech in a voice fitted to your brand.",
      link: { label: "TTS fine-tuning", href: "/services/tts-fine-tuning" },
      reply: slotsLine,
      chunksLabel: "audio chunks",
      latency: { value: "210 ms", label: "first audio" },
    },
    {
      id: "log",
      kind: "log",
      tab: "The call is logged",
      title: "Opsode dashboard",
      body: "Audio, transcript, tool calls and the fee land in Opsode, next to the provider keys that ran the call.",
      link: { label: "See the call in Opsode", href: "#opsode-dashboard" },
      latency: { value: "40 ms", label: "written to the call log" },
    },
  ],
};

/* --------------------------------------------------------------------- Opsode dashboard (§7.7) */

/** One raw app screen (REDESIGN-V2 §3), shown behind its tab. */
export type OpsodeScreen = {
  id: string;
  tab: string;
  src: string;
  alt: string;
  /** Phones show one readable part of the screen: how much is hidden on the left (%), and the zoom (%). */
  crop: { x: number; zoom: number };
};

export type OpsodeDashboard = {
  id: string;
  title: string;
  lede: string;
  link: Link;
  tabsLabel: string;
  screens: OpsodeScreen[];
  points: { title: string; body: string }[];
  /** The hero's sample call as the call log stores it: the last step of the call story. */
  meta: { direction: string };
  call: { id: string; crumb: string; status: string; direction: string; /** Seconds. */ duration: number; outcome: string };
  fee: { title: string; rate: number; durationLabel: string };
};

export const opsodeDashboard: OpsodeDashboard = {
  id: "opsode-dashboard",
  title: "The same call, in Opsode.",
  lede: "Every call lands in Opsode with its audio, transcript, tool calls and fee, next to the provider keys that ran it.",
  link: { label: "Explore Opsode", href: "/products/opsode" },
  tabsLabel: "Opsode screens",
  screens: [
    {
      id: "calls",
      tab: "Calls",
      src: "/images/product/opsode-calls.webp",
      alt: "Opsode's calls screen: the call list, and an appointment call with its waveform, transcript, tool calls, latency per turn, providers and fee.",
      crop: { x: 51.2, zoom: 205 },
    },
    {
      id: "agent-builder",
      tab: "Agent builder",
      src: "/images/product/opsode-agent-builder.webp",
      alt: "Opsode's agent builder: the booking agent's system prompt, its tools, the provider for each layer and a test call.",
      crop: { x: 14.6, zoom: 190 },
    },
    {
      id: "analytics",
      tab: "Analytics",
      src: "/images/product/opsode-analytics.webp",
      alt: "Opsode's analytics: calls, resolution, response time and fee, call volume over a month, why calls ended and latency by layer.",
      crop: { x: 14.6, zoom: 185 },
    },
    {
      id: "providers",
      tab: "Providers",
      src: "/images/product/opsode-providers.webp",
      alt: "Opsode's providers screen: the connected speech, language, telephony and storage accounts, the key vault and the routing rules.",
      crop: { x: 14.6, zoom: 185 },
    },
  ],
  points: (productBySlug("opsode")?.capabilities ?? []).slice(0, 3),
  meta: { direction: "Direction" },
  call: {
    id: "call_8f21",
    crumb: "Calls",
    status: "Completed",
    direction: "Inbound",
    duration: 27,
    outcome: "Appointment moved",
  },
  fee: { title: "Opsode fee", rate: 0.04, durationLabel: "Duration" },
};

/* --------------------------------------------------------------------- Developer first (§7.8) */

export type CodeSample = { id: string; label: string; lang: "shell" | "js" | "python"; code: string };

export type DeveloperFirst = {
  id: string;
  title: string;
  lede: string;
  steps: { title: string; body: string }[];
  cta: Cta;
  code: {
    label: string;
    method: string;
    path: string;
    copy: string;
    copied: string;
    response: { label: string; status: string; body: string };
    samples: CodeSample[];
  };
};

const callBody = { agent: "clinic-bookings", from: "sip-trunk-01", to: "+14155550142" };

export const developerFirst: DeveloperFirst = {
  id: "developers",
  title: "From API key to first call.",
  lede: developers.intro,
  steps: [
    { title: "Get an API key", body: "Opsode is in private beta. We onboard teams in stages." },
    { title: "Connect your providers", body: "Add your STT, LLM, TTS, storage and SIP keys to the vault." },
    {
      title: "Place a call",
      body: "Map a SIP trunk or Twilio number to an agent, then take inbound calls or start outbound ones.",
    },
  ],
  cta: startBuilding,
  code: {
    method: "POST",
    path: "/v1/calls",
    label: "Start an outbound call",
    copy: "Copy code",
    copied: "Copied",
    response: {
      label: "Response",
      status: "201 Created",
      body: `{ "id": "call_9a04", "status": "queued", "agent": "${callBody.agent}" }`,
    },
    samples: [
      {
        id: "curl",
        label: "cURL",
        lang: "shell",
        code: `curl https://api.opsode.com/v1/calls \\
  -H "Authorization: Bearer $OPSODE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent": "${callBody.agent}",
    "from": "${callBody.from}",
    "to": "${callBody.to}"
  }'`,
      },
      {
        id: "node",
        label: "Node.js",
        lang: "js",
        code: `const res = await fetch("https://api.opsode.com/v1/calls", {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.OPSODE_API_KEY}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    agent: "${callBody.agent}",
    from: "${callBody.from}",
    to: "${callBody.to}",
  }),
});

const call = await res.json();`,
      },
      {
        id: "python",
        label: "Python",
        lang: "python",
        code: `import os
import requests

res = requests.post(
    "https://api.opsode.com/v1/calls",
    headers={"Authorization": f"Bearer {os.environ['OPSODE_API_KEY']}"},
    json={
        "agent": "${callBody.agent}",
        "from": "${callBody.from}",
        "to": "${callBody.to}",
    },
)

call = res.json()`,
      },
    ],
  },
};

/* --------------------------------------------------------------------- Industries (§7.9) */

export type IndustriesSection = {
  id: string;
  title: string;
  lede: string;
  listLabel: string;
  speakers: { caller: string; agent: string };
  /** Link to the selected industry's page. */
  pageLink: (name: string) => string;
};

export const industriesSection: IndustriesSection = {
  id: "industries",
  title: "Built for the calls your industry takes.",
  lede: "Pick an industry to read a sample call on its line: what the agent says, checks and does in your systems.",
  listLabel: "Industries",
  speakers: { caller: "Caller", agent: "Agent" },
  pageLink: (name) => `Voice AI for ${name.charAt(0).toLowerCase()}${name.slice(1)}`,
};

/* --------------------------------------------------------------------- Products (§7.10) */

const opsodePlan = opsodePage.pricing.plans[0]!;

export const productsSection = {
  id: "products",
  title: "Five products. One stack.",
  lede: `Start with ${productName("opsode")} today. The rest open one by one, each with its own waitlist.`,
  live: {
    slug: "opsode",
    price: `${opsodePlan.price} / min`,
    shot: {
      src: "/images/product/opsode-agent-builder-shot.webp",
      alt: "Opsode agent builder: a system prompt, the provider stack and a test call",
      width: 3200,
      height: 1500,
    },
    // On the cobalt card, so the lead button is the solid light one
    primary: { label: productsCopy.earlyAccess.title, href: "/products/opsode#early-access", variant: "secondary" } as Cta,
    secondary: { label: productsCopy.viewLabel, href: "/products/opsode", variant: "ghost" } as Cta,
  },
};

/* --------------------------------------------------------------------- Pricing (§7.11) */

export type PricingSection = {
  id: string;
  title: string;
  lede: string;
  minutesLabel: string;
  perMonth: string;
  perMinute: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  rows: { name: string; rate: number; basis: string; ours?: boolean }[];
  /** The two plan prices under the comparison, from the Opsode page. */
  plans: { name: string; price: string; unit: string; featured?: boolean }[];
  note: string;
  link: Link;
};

export const pricingSection: PricingSection = {
  id: "pricing",
  title: "Pricing you can check.",
  lede: "Move the slider to compare platform fees at your volume. Speech, model and phone costs are billed separately on all three.",
  minutesLabel: "Call minutes per month",
  perMonth: "per month",
  perMinute: "/ min",
  min: 1000,
  max: 200000,
  step: 1000,
  initial: 60000,
  rows: [
    { name: productName("opsode"), rate: 0.04, basis: "platform fee", ours: true },
    { name: "Vapi", rate: 0.05, basis: "hosting" },
    { name: "Retell AI", rate: 0.055, basis: "voice infrastructure" },
  ],
  plans: opsodePage.pricing.plans.map(({ name, price, unit, featured }) => ({ name, price, unit, featured })),
  note: "Platform fee only. Rates as published December 2026.",
  link: { label: `${productName("opsode")} pricing`, href: "/products/opsode#opsode-pricing" },
};

/* --------------------------------------------------------------------- Deployment (§7.12) */

export const deploymentSection = {
  id: "deployment",
  title: "Run it where your calls are allowed to go.",
  lede: "The same stack runs in our cloud, in your cloud account or in your own data center.",
  photo: photos["server-room"],
  options: home.onPrem.options,
  parts: home.onPrem.parts,
  partsLabel: "What runs there",
  link: home.onPrem.cta,
};

/* --------------------------------------------------------------------- FAQ (§7.13) */

export const faqSection = {
  id: "faq",
  title: "Before your first call.",
  lede: home.faq.lede,
  items: home.faq.items.map((i) => ({ q: i.question, a: i.answer })),
  help: home.faq.help,
};

/* --------------------------------------------------------------------- Closing CTA (§7.14) */

export const closingSection = {
  id: "ask",
  title: "Still not sure? Ask it yourself.",
  lede: "Ask about pricing, on-premises or your own call flows.",
  // The contact page, like the hero's "Book a demo call", until a live agent endpoint exists.
  talk: { label: "Talk to an agent", href: "/contact", variant: "primary" } as Cta,
  build: startBuilding,
  demo: { label: "Book a demo", href: "/contact", variant: "ghost" } as Cta,
};
