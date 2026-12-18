import type { Cta, Link, SampleCall } from "./types";
import { developers, startBuilding } from "./chrome";
import { home } from "./home";
import { productName, productsCopy } from "./products";
import { opsodePage } from "./product-pages/opsode";

/*
 * Copy for the redesigned homepage sections (DESIGN-BRIEF §7.3 to §7.14). The hero call is the
 * "Appointment booking" sample call from the Opsode page, so the same call runs through the hero, the
 * call story, the Opsode dashboard and the product page. Everything shown from that call is sample data,
 * labelled as such. The stack section itself keeps its copy in content/home.ts (home.stack).
 */

const booking = opsodePage.hear.calls.find((c) => c.id === "booking") as SampleCall;

/** The tools the agent calls during the booking call: shared by the call story and the dashboard. */
type ToolCall = { tool: string; args: Record<string, string>; result: string };
const bookingTools = {
  verify: { tool: "verify_caller", args: { name: "Sam Rivera", date_of_birth: "03-04" }, result: "verified" },
  slots: { tool: "find_slots", args: { after: "friday" }, result: "monday_am, tuesday_pm" },
  move: { tool: "move_appointment", args: { from: "fri_0930", to: "tue_1430" }, result: "moved" },
  sms: { tool: "send_sms", args: { to: "+1•••0142", template: "appointment_moved" }, result: "queued" },
} satisfies Record<string, ToolCall>;

/* --------------------------------------------------------------------- Hero (§7.3) */

export type HeroCall = {
  call: SampleCall;
  label: string;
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
  // No live agent endpoint yet: talking to one goes through the contact page. Swap when it exists.
  talk: { label: "Talk to an agent", href: "/contact", variant: "primary" },
  build: startBuilding,
};

export const heroCall: HeroCall = {
  call: booking,
  label: "Sample call",
  replayLabel: "Transcript replay",
  controls: { play: "Play the transcript", pause: "Pause the transcript", replay: "Replay the transcript" },
  speakers: { caller: "Caller", unknown: "Who?", agent: "Agent" },
  question: "Who answered: a person or an agent?",
  options: { person: "A person", agent: "An agent" },
  outcome: { right: "Right. An agent answered.", wrong: "It was an agent." },
  reveal: "The new rows above are what it did in the booking system while it talked.",
  follow: { label: "Follow this call through the stack", href: "#call-story" },
};

/* --------------------------------------------------------------------- Stack strip (§7.4) */

export const stackStrip: { label: string; items: Link[] } = {
  label: "Built on and around the stack you already run",
  items: [
    { label: "LiveKit", href: "/services/livekit-agents-development" },
    { label: "Pipecat", href: "/services/pipecat-development" },
    { label: "Asterisk", href: "/services/asterisk-freeswitch" },
    { label: "FreeSWITCH", href: "/services/asterisk-freeswitch" },
    { label: "Vapi", href: "/services/vapi-integration" },
    { label: "Retell", href: "/services/retell-integration" },
    { label: "Ultravox", href: "/services/ultravox-integration" },
    { label: "WhatsApp", href: "/services/whatsapp-voice-agents" },
  ],
};

/* --------------------------------------------------------------------- One call, step by step (§7.6) */

type StepBase = { id: string; tab: string; title: string; body: string; link: Link };

export type CallStep =
  | (StepBase & { kind: "sip"; log: string[] })
  | (StepBase & { kind: "noise"; before: string; after: string })
  | (StepBase & { kind: "stt"; partials: string[]; finalLabel: string; partialLabel: string })
  | (StepBase & { kind: "llm"; calls: { tool: string; args: Record<string, string>; result: string }[] })
  | (StepBase & { kind: "tts"; reply: string; chunksLabel: string });

export type CallStory = {
  id: string;
  title: string;
  lede: string;
  tabsLabel: string;
  note: string;
  steps: CallStep[];
};

const callerLine = booking.lines.find((l) => l.who === "caller")?.text ?? "";
const slotsLine = booking.lines.filter((l) => l.who === "agent")[1]?.text ?? "";

export const callStory: CallStory = {
  id: "call-story",
  title: "One sentence, five systems.",
  lede: "The call from the top of the page, slowed down. Each step is a layer we build, and each one can run on your servers.",
  tabsLabel: "Steps of the call",
  note: "Illustrative: the sample call from the hero.",
  steps: [
    {
      id: "sip",
      kind: "sip",
      tab: "The phone rings",
      title: "Telephony and transport",
      body: "The call reaches the agent over your SIP trunk, a WebRTC widget or WhatsApp. You keep your numbers, your dialer and your carrier.",
      link: { label: "SIP trunking", href: "/services/sip-trunking" },
      log: [
        "INVITE sip:+14155550142@trunk.example SIP/2.0",
        "100 Trying",
        "180 Ringing",
        "200 OK",
        "m=audio  opus/48000",
        "stream open → audio layer",
      ],
    },
    {
      id: "noise",
      kind: "noise",
      tab: "Noise is removed",
      title: "Voice activity and noise",
      body: "Voice activity detection decides who is speaking. Noise cancellation removes the street, the TV and the hold music before a word is transcribed.",
      link: { label: "Noise cancellation", href: "/services/noise-cancellation" },
      before: "Before",
      after: "After",
    },
    {
      id: "stt",
      kind: "stt",
      tab: "Speech becomes text",
      title: "Speech-to-text",
      body: "Streaming transcription, tuned to your vocabulary and your call audio. Words arrive while the caller is still talking.",
      link: { label: "Custom speech-to-text", href: "/services/custom-stt" },
      partials: callerLine
        ? [callerLine.split(" ").slice(0, 3).join(" "), callerLine.split(" ").slice(0, 5).join(" "), callerLine.split(" ").slice(0, 6).join(" "), callerLine]
        : [],
      partialLabel: "partial",
      finalLabel: "final",
    },
    {
      id: "llm",
      kind: "llm",
      tab: "The model decides",
      title: "Language model and tools",
      body: "The model follows your rules and calls your tools. Here it checks the caller against your records, then looks for open slots.",
      link: { label: "LLM development", href: "/services/llm-development" },
      calls: [bookingTools.verify, bookingTools.slots],
    },
    {
      id: "tts",
      kind: "tts",
      tab: "A voice replies",
      title: "Text-to-speech",
      body: "Low-latency speech in a voice fitted to your brand. The reply streams back in chunks, so the caller hears it before the sentence is finished.",
      link: { label: "TTS fine-tuning", href: "/services/tts-fine-tuning" },
      reply: slotsLine,
      chunksLabel: "audio chunks",
    },
  ],
};

/* --------------------------------------------------------------------- Opsode dashboard (§7.7) */

/**
 * One event on the call's timeline, in seconds from pickup. Speech events carry the transcript line;
 * tool events carry the call the model made, what came back and how long it took.
 */
export type DashEvent =
  | { kind: "caller" | "agent"; start: number; end: number; text: string }
  | { kind: "tool"; start: number; end: number; call: ToolCall; ms: number };

/** The layer working at a moment of the call: lights the matching provider row. */
export type DashLayer = "sip" | "stt" | "llm" | "tts";

export type OpsodeDashboard = {
  id: string;
  title: string;
  lede: string;
  note: string;
  link: Link;
  /** Accessible name of the whole screen. */
  label: string;
  address: string;
  product: string;
  workspace: string;
  navLabel: string;
  /** The workspace plan, shown at the foot of the sidebar. */
  plan: { name: string; price: string };
  nav: { label: string; icon: "agents" | "sip" | "telephony" | "observe" | "key"; current?: boolean }[];
  meta: { direction: string; number: string; agent: string; started: string };
  call: {
    id: string;
    crumb: string;
    title: string;
    status: string;
    direction: string;
    number: string;
    agent: string;
    started: string;
    /** Seconds. */
    duration: number;
    outcome: string;
  };
  player: { play: string; pause: string; seek: string; lanes: { caller: string; agent: string; tool: string } };
  transcript: { title: string; speakers: { caller: string; agent: string; tool: string } };
  events: DashEvent[];
  providers: { title: string; rows: { layer: DashLayer; name: string; key: string; owner: string }[]; vault: string };
  fee: { title: string; rate: number; rateTitle: string; rateLabel: string; durationLabel: string; note: string };
};

/* The hero call with times: the spoken lines in the order the call has them, tools where the agent acted. */
const spoken = booking.lines.filter((l) => l.who !== "action").map((l) => l.text);
const say = (i: number) => spoken[i] ?? "";
const standardPlan = opsodePage.pricing.plans[0]!;

export const opsodeDashboard: OpsodeDashboard = {
  id: "opsode-dashboard",
  title: "The same call, in Opsode.",
  lede: "Every call lands in Opsode with its audio, transcript, tool calls and fee, next to the provider keys that ran it.",
  note: "Sample call and sample data. Real screens replace this view at launch.",
  link: { label: "Explore Opsode", href: "/products/opsode" },
  label: "Sample Opsode screen: the call from the top of the page with its audio timeline, transcript, tool calls, provider keys and fee.",
  address: "app.opsode.com/calls/call_8f21",
  product: "Opsode",
  workspace: "Clinic bookings",
  navLabel: "Sample Opsode navigation",
  plan: { name: standardPlan.name, price: `${standardPlan.price} ${standardPlan.unit}` },
  meta: { direction: "Direction", number: "Number", agent: "Agent", started: "Started" },
  nav: [
    { label: "Agents", icon: "agents" },
    { label: "Numbers", icon: "sip" },
    { label: "Calls", icon: "telephony", current: true },
    { label: "Analytics", icon: "observe" },
    { label: "Keys", icon: "key" },
  ],
  call: {
    id: "call_8f21",
    crumb: "Calls",
    title: booking.context,
    status: "Completed",
    direction: "Inbound",
    number: "+1 (415) 555-0142",
    agent: "Bookings",
    started: "Today, 10:42",
    duration: 27,
    outcome: "Appointment moved",
  },
  player: {
    play: "Play the call",
    pause: "Pause the call",
    seek: "Call position",
    lanes: { caller: "Caller", agent: "Agent", tool: "Tools" },
  },
  transcript: { title: "Transcript", speakers: { caller: "Caller", agent: "Agent", tool: "Tool" } },
  events: [
    { kind: "caller", start: 0.8, end: 3.4, text: say(0) },
    { kind: "agent", start: 4.1, end: 7.9, text: say(1) },
    { kind: "caller", start: 8.7, end: 11.2, text: say(2) },
    { kind: "tool", start: 11.5, end: 11.9, call: bookingTools.verify, ms: 380 },
    { kind: "tool", start: 12.0, end: 12.6, call: bookingTools.slots, ms: 540 },
    { kind: "agent", start: 13.1, end: 16.9, text: say(3) },
    { kind: "caller", start: 18.0, end: 19.6, text: say(4) },
    { kind: "tool", start: 19.9, end: 20.6, call: bookingTools.move, ms: 690 },
    { kind: "agent", start: 21.1, end: 24.5, text: say(5) },
    { kind: "tool", start: 21.3, end: 21.7, call: bookingTools.sms, ms: 410 },
  ],
  providers: {
    title: "Providers on this call",
    rows: [
      { layer: "sip", name: "SIP trunk", key: "••••7a50", owner: "Your account" },
      { layer: "stt", name: "Speech-to-text", key: "••••41f2", owner: "Your account" },
      { layer: "llm", name: "LLM", key: "••••9c07", owner: "Your account" },
      { layer: "tts", name: "Text-to-speech", key: "••••e3a8", owner: "Your account" },
    ],
    vault: "Keys stored in the vault",
  },
  fee: {
    title: "Opsode fee",
    rate: 0.04,
    rateTitle: "Rate",
    rateLabel: "per minute",
    durationLabel: "Duration",
    note: "STT, LLM, TTS and SIP usage is billed by your own providers.",
  },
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
    illustrative: string;
    copy: string;
    copied: string;
    response: { label: string; status: string; body: string };
    samples: CodeSample[];
    note: string;
  };
  linksLabel: string;
  /*
   * There is no public docs site, API reference, changelog or status page yet: these point at Opsode's
   * page and its early-access form. Swap the hrefs here when they go live.
   */
  links: Link[];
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
      body: "Map a SIP trunk or Twilio number to an agent, then take inbound calls or start outbound ones with one request.",
    },
  ],
  cta: startBuilding,
  code: {
    method: "POST",
    path: "/v1/calls",
    label: "Start an outbound call",
    illustrative: "Illustrative",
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
    note: "Illustrative request. Endpoints and fields can change before general release.",
  },
  linksLabel: "Developer resources",
  links: [
    { label: "Docs", href: "/products/opsode#opsode-steps" },
    { label: "API reference", href: "/products/opsode#opsode-platform" },
    { label: "Changelog", href: "/products/opsode#early-access" },
    { label: "Status", href: "/products/opsode#early-access" },
  ],
};

/* --------------------------------------------------------------------- Industries (§7.9) */

export type IndustriesSection = {
  id: string;
  title: string;
  lede: string;
  listLabel: string;
  sampleLabel: string;
  useCasesLabel: string;
  speakers: { caller: string; agent: string };
  /** Link to the selected industry's page. */
  pageLink: (name: string) => string;
};

export const industriesSection: IndustriesSection = {
  id: "industries",
  title: "Built for the calls your industry takes.",
  lede: "Pick an industry to read a sample call on its line: what the agent says, checks and does in your systems.",
  listLabel: "Industries",
  sampleLabel: "Sample call",
  useCasesLabel: "Where agents fit",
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
    price: opsodePlan.price,
    unit: opsodePlan.unit,
    plan: opsodePlan.name,
    primary: { label: productsCopy.earlyAccess.title, href: "/products/opsode#early-access", variant: "primary" } as Cta,
    secondary: { label: productsCopy.viewLabel, href: "/products/opsode", variant: "link" } as Cta,
  },
  soonLabel: "Coming next",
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
  note: "Platform fee only. Rates as published December 2026.",
  link: { label: `${productName("opsode")} pricing`, href: "/products/opsode#opsode-pricing" },
};

/* --------------------------------------------------------------------- Deployment (§7.12) */

export const deploymentSection = {
  id: "deployment",
  title: "Run it where your calls are allowed to go.",
  lede: "The same stack runs in our cloud, in your cloud account or in your own data center.",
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
  // Same target as the hero's "Talk to an agent": the contact page, until a live agent endpoint exists.
  talk: heroCtas.talk,
  build: startBuilding,
  demo: { label: "Book a demo", href: "/contact", variant: "secondary" } as Cta,
};
