import { productName, productNames, products } from "./products";
import type { HomeContent } from "./types";

/* Homepage copy (BRIEF §4). Products, services and industries come from their own files.
   Copy rules: numbered eyebrows ("01 …"), two-part headlines ("Claim. Payoff."), one benefit line to "you",
   sentences under 20 words. */

export const home: HomeContent = {
  seo: {
    title: "LeapsDev | Voice AI you own. Every layer of it.",
    description:
      "LeapsDev builds the full voice AI stack, from real-time transport to speech and language, and runs it on your terms: cloud, private cloud or on-premises.",
  },

  hero: {
    eyebrow: { label: "The Frontier AI Company", href: "#stack" },
    title: ["Voice AI you own.", "Every layer of it."],
    lede: "You get the full voice stack, built by one team. It runs in the cloud, your private cloud or on-premises.",
    ctas: [
      { label: "Book a demo", href: "/contact", variant: "primary" },
      { label: "Explore products", href: "#products", variant: "secondary" },
    ],
    sphereFallback: {
      src: "/images/hero-voice-stack.webp",
      alt: "",
      width: 1200,
      height: 1000,
    },
  },

  techStrip: {
    label: "Built on and around",
    items: [
      { name: "WebRTC", icon: "siWebrtc" },
      { name: "LiveKit", icon: "siLivekit" },
      { name: "SIP" },
      { name: "Asterisk", icon: "siAsterisk" },
      { name: "FreeSWITCH" },
    ],
  },

  stack: {
    id: "stack",
    eyebrow: "01 Our stack",
    title: "Every layer of voice AI. Under one roof.",
    lede: "You get one team that answers for the whole call, from the first packet to your CRM.",
    inLabel: "Caller audio in",
    outLabel: "Action in your systems",
    bracket: "One team, every layer",
    columns: { layer: "Layer", build: "What we build", tech: "Technology" },
    layers: [
      {
        id: "transport",
        icon: "transport",
        name: "Transport",
        plate: "Transport",
        token: "WebRTC",
        body: "Real-time audio between callers, browsers, apps and agents.",
        tech: ["WebRTC", "LiveKit", "Media servers"],
      },
      {
        id: "audio",
        icon: "noise",
        name: "Audio",
        plate: "Audio",
        token: "VAD",
        body: "Voice activity detection decides who is speaking; noise cancellation removes everything else.",
        tech: ["VAD", "Noise cancellation"],
      },
      {
        id: "stt",
        icon: "stt",
        name: "Speech-to-text",
        plate: "STT",
        token: "STT",
        body: "Streaming transcription tuned to your vocabulary and your call audio.",
        tech: ["Streaming STT", "Custom STT"],
      },
      {
        id: "llm",
        icon: "llm",
        name: "Language",
        plate: "Language",
        token: "LLM",
        body: "Reasoning over the conversation: your rules, your tools, the next action.",
        tech: ["LLM", "Fine-tuning", "Tool calling"],
      },
      {
        id: "tts",
        icon: "tts",
        name: "Text-to-speech",
        plate: "TTS",
        token: "TTS",
        body: "Low-latency speech in a voice fitted to your brand.",
        tech: ["Streaming TTS", "Fine-tuning"],
      },
      {
        id: "telephony",
        icon: "telephony",
        name: "Telephony",
        plate: "Telephony",
        token: "SIP",
        body: "Phone lines, dialers, contact center platforms and CRMs, where a call turns into work.",
        tech: ["SIP trunks", "Dialers", "CRM"],
      },
    ],
  },

  products: {
    id: "products",
    eyebrow: "02 Products",
    title: "Products on our own stack. Ready for your team to run.",
    lede: "You get what we build for clients, packaged so you can run it yourself.",
    capabilitiesLabel: `What ${productName("opsode")} does`,
  },

  comingSoon: {
    id: "coming-soon",
    eyebrow: "03 Coming soon",
    title: "Four more products. Same stack underneath.",
    lede: "You can join each waitlist and hear first when it opens.",
  },

  services: {
    id: "services",
    eyebrow: "04 Services",
    title: "Voice AI engineering. For production, not demos.",
    lede: "You can hire us for a single layer or hand over the whole call.",
    all: { label: "All services", href: "/services", variant: "link" },
  },

  onPrem: {
    id: "on-prem",
    eyebrow: "05 On-premises",
    title: "Your calls stay inside your walls. Every layer, on your servers.",
    lede: "You keep audio, transcripts and keys on systems you control.",
    points: [
      { icon: "lock", title: "Data stays in your network", body: "Audio, transcripts and call data live on systems you control." },
      { icon: "key", title: "Your keys, your providers", body: "Your cloud keys and your choice of STT, TTS, LLM and SIP providers." },
      { icon: "server", title: "Air-gapped when required", body: "On-premises setups for regulated environments." },
    ],
    options: [
      {
        id: "cloud",
        icon: "cloud",
        name: "Cloud",
        boundary: "LeapsDev cloud",
        yours: false,
        facts: [
          { label: "Where it runs", value: "LeapsDev cloud" },
          { label: "Keys", value: "LeapsDev" },
          { label: "Operated by", value: "Our team" },
        ],
      },
      {
        id: "private-cloud",
        icon: "network",
        name: "Private cloud",
        boundary: "Your cloud account",
        yours: true,
        facts: [
          { label: "Where it runs", value: "Your cloud account" },
          { label: "Keys", value: "Yours" },
          { label: "Operated by", value: "Our team or yours" },
        ],
      },
      {
        id: "on-prem",
        icon: "server",
        name: "On-premises",
        boundary: "Your data center",
        yours: true,
        facts: [
          { label: "Where it runs", value: "Your servers" },
          { label: "Keys", value: "Yours" },
          { label: "Operated by", value: "Our team or yours" },
        ],
      },
    ],
    parts: ["STT", "LLM", "TTS", "Media"],
    cta: { label: "On-premises deployment", href: "/services/on-premises", variant: "link" },
  },

  industries: {
    id: "industries",
    eyebrow: "06 Industries",
    title: "Built for regulated, high-volume voice. One stack for every line.",
    lede: "You get call flows designed around the rules your industry already follows.",
    viewLabel: "See how it works",
    featured: ["call-centers", "banking", "insurance", "healthcare", "agencies"],
    moreLabel: "Also built for",
  },

  how: {
    id: "how",
    eyebrow: "07 How we work",
    title: "From first call to full production. In four steps.",
    lede: "You hear a working agent on your own calls before anything goes live.",
    steps: [
      {
        title: "Discovery & architecture",
        body: "We map your call flows, systems and data rules, then decide where each layer runs.",
      },
      {
        title: "Proof of concept",
        body: "A working agent on your own scenarios, tested before anything goes live.",
      },
      {
        title: "Production rollout",
        body: "Deployed where you decide, and connected to your telephony and CRM.",
      },
      {
        title: "Managed operations & tuning",
        body: "We monitor live calls and keep tuning prompts, models and flows.",
      },
    ],
    note: "Most projects start within 48 hours of the discovery call.",
  },

  statement: { text: "Every layer of voice AI. One team. ·" },

  faq: {
    id: "faq",
    eyebrow: "08 FAQ",
    title: "Questions before you start. Straight answers.",
    lede: "You can also ask an engineer directly, on a free call.",
    items: [
      {
        question: "What does LeapsDev do?",
        answer:
          "We build the full voice AI stack, from real-time transport to telephony. We run it in our cloud, your private cloud or on your servers. Hire us as an engineering team, or use our products.",
      },
      {
        question: "Can the whole stack run on-premises?",
        answer:
          "Yes. Every layer can run on your own servers, including air-gapped setups. Audio, transcripts and call data stay in your network.",
      },
      {
        question: "Can we keep the providers we already use?",
        answer: "Yes. Bring your own STT, TTS, LLM and SIP providers, or let us run any layer for you.",
      },
      {
        question: `What is ${productName("opsode")}?`,
        answer:
          "Our voice AI agent platform, now in private beta. Bring your own providers and build with the no-code builder or the REST API. Request early access on its product page.",
      },
      {
        question: "Which products are coming next?",
        answer:
          `${productNames(products.filter((x) => x.status === "coming-soon"))}. Each has a waitlist, and we'll email you when yours opens.`,
      },
      {
        question: "Can you move us off our current voice platform?",
        answer:
          "Yes. We run the old and new platforms side by side and move traffic in stages. Calls keep flowing during the switch.",
      },
      {
        question: "How does a project start?",
        answer:
          "With a free discovery call. We map your calls, systems and data rules, then build a proof of concept. Most projects start within 48 hours of that call.",
      },
      {
        question: "Do you support agents after launch?",
        answer: "Yes. Managed operations covers monitoring live calls and tuning prompts, models and flows after go-live.",
      },
    ],
    help: {
      title: "Still have questions?",
      body: "Talk to an engineer about your calls, your stack and where it has to run.",
      cta: { label: "Book a demo", href: "/contact", variant: "secondary" },
    },
  },

  contact: {
    id: "contact",
    eyebrow: "09 Contact",
    title: "Tell us about your calls. The first call is free.",
    lede: "You tell us about your calls and your stack, and we set up a discovery call.",
    detailsTitle: "Talk to us directly",
    emailLabel: "Email",
    hoursLabel: "Hours",
    officesLabel: "Offices",
  },
};
