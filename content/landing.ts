import type { Cta, Link, SampleCall } from "./types";
import { startBuilding } from "./chrome";
import { opsodePage } from "./product-pages/opsode";

/*
 * Copy for the redesigned homepage sections (DESIGN-BRIEF §7.3 to §7.6). The hero call is the
 * "Appointment booking" sample call from the Opsode page, so the same call runs through the hero, the
 * call story and the product page. Everything shown from that call is sample data, labelled as such.
 * The stack section itself keeps its copy in content/home.ts (home.stack).
 */

const booking = opsodePage.hear.calls.find((c) => c.id === "booking") as SampleCall;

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
      calls: [
        { tool: "verify_caller", args: { name: "Sam Rivera", date_of_birth: "03-04" }, result: "verified" },
        { tool: "find_slots", args: { after: "friday" }, result: "monday_am, tuesday_pm" },
      ],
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
