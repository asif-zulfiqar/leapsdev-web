import type { CallScript, HomeContent } from "./types";

/* Homepage copy (BRIEF §4). Products, services and industries come from their own files.
   Names, numbers and amounts in the call script are sample data, not clients. */

/** Drives the hero orb's live caption: an enterprise banking call. */
const bankingCall: CallScript = {
  id: "banking-helpline",
  direction: "inbound",
  contact: { name: "Aisha M.", phone: "+1 (305) 555-0128", context: "Inbound · Card services" },
  checklistTitle: "Card services",
  checklist: [
    { id: "verified", label: "Caller verified" },
    { id: "blocked", label: "Card blocked" },
    { id: "replacement", label: "New card ordered" },
  ],
  lines: [
    {
      speaker: "agent",
      text: "Thank you for calling card services. For your security, can you confirm your date of birth and the last four digits of your card?",
    },
    { speaker: "caller", text: "Sure. It's the 14th of March, 1988, and the card ends in 4471." },
    { speaker: "agent", text: "Thank you, you're verified. How can I help today?", ticks: ["verified"] },
    { speaker: "caller", text: "I think I lost my debit card this morning. Can you block it?" },
    { speaker: "agent", text: "I've blocked the card ending in 4471. No new payments can be made with it.", ticks: ["blocked"] },
    { speaker: "caller", text: "Thanks. Can you send me a new one?" },
    {
      speaker: "agent",
      text: "Done. Your new card will arrive within five working days, and I've logged a case on your account.",
      ticks: ["replacement"],
    },
  ],
  outcome: { label: "Card blocked · new card ordered", detail: "Case logged on the account" },
};

export const home: HomeContent = {
  seo: {
    title: "LeapsDev | Voice AI you own. Every layer of it.",
    description:
      "LeapsDev builds the full voice AI stack, from real-time transport to speech and language, and runs it on your terms: cloud, private cloud or on-premises.",
  },

  ui: {
    call: {
      connecting: "Connecting…",
      live: "Live call",
      ended: "Call ended",
      agent: "AI agent",
      calling: "Calling",
      answering: "Answering",
      recording: "Recording",
      transcribing: "Transcribing live",
    },
  },

  hero: {
    eyebrow: { label: "The Frontier AI Company", href: "#stack" },
    title: ["Voice AI you own.", "Every layer of it."],
    lede: "We build the full voice AI stack, from real-time transport to speech and language, and run it on your terms: cloud, private cloud or on-premises.",
    ctas: [
      { label: "Book a demo", href: "/contact", variant: "primary" },
      { label: "Explore products", href: "#products", variant: "secondary" },
    ],
    stripLabel: "The layers of the voice AI stack",
    call: bankingCall,
    chips: [
      { label: "WebRTC", icon: "transport" },
      { label: "Speech-to-text", icon: "stt" },
      { label: "LLM", icon: "llm" },
      { label: "Text-to-speech", icon: "tts" },
      { label: "Noise cancellation", icon: "noise" },
    ],
  },

  stack: {
    id: "stack",
    eyebrow: "Our stack",
    title: "Every layer of voice AI, under one roof.",
    lede: "A call can fail at any layer: lag, room noise, a misheard number, a slow answer, a flat voice, a dropped transfer. One team builds all six, so one team answers for the whole call.",
    inLabel: "Caller audio in",
    outLabel: "Action in your systems",
    bracket: "One team, every layer",
    columns: { layer: "Layer", build: "What we build", tech: "Technology" },
    layers: [
      {
        id: "transport",
        icon: "transport",
        name: "Transport",
        token: "WebRTC",
        body: "Real-time audio between callers, browsers, apps and agents.",
        tech: ["WebRTC", "LiveKit", "Media servers"],
      },
      {
        id: "audio",
        icon: "noise",
        name: "Audio",
        token: "VAD",
        body: "Voice activity detection decides who is speaking; noise cancellation removes everything else.",
        tech: ["VAD", "Noise cancellation"],
      },
      {
        id: "stt",
        icon: "stt",
        name: "Speech-to-text",
        token: "STT",
        body: "Streaming transcription tuned to your vocabulary and your call audio.",
        tech: ["Streaming STT", "Custom STT"],
      },
      {
        id: "llm",
        icon: "llm",
        name: "Language",
        token: "LLM",
        body: "Reasoning over the conversation: your rules, your tools, the next action.",
        tech: ["LLM", "Fine-tuning", "Tool calling"],
      },
      {
        id: "tts",
        icon: "tts",
        name: "Text-to-speech",
        token: "TTS",
        body: "Low-latency speech in a voice fitted to your brand.",
        tech: ["Streaming TTS", "Fine-tuning"],
      },
      {
        id: "telephony",
        icon: "telephony",
        name: "Telephony",
        token: "SIP",
        body: "Phone lines, dialers, contact center platforms and CRMs, where a call turns into work.",
        tech: ["SIP trunks", "Dialers", "CRM"],
      },
    ],
  },

  products: {
    id: "products",
    eyebrow: "Products",
    title: "Products built on our own stack.",
    lede: "What we build for clients, packaged so you can run it yourself.",
    comingSoonTitle: "Coming next",
  },

  services: {
    id: "services",
    eyebrow: "Services",
    title: "Voice AI engineering for production, not demos.",
    lede: "Six disciplines, one team. Hire us for a single layer or hand over the whole call.",
    all: { label: "All services", href: "/services", variant: "link" },
  },

  onPrem: {
    id: "on-prem",
    eyebrow: "On-premises",
    title: "Your calls stay inside your walls.",
    lede: "Some calls can't leave your network. Every layer of our stack can run where you decide.",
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
    eyebrow: "Industries",
    title: "Built for high-volume, regulated voice.",
    viewLabel: "See how it works",
  },

  how: {
    id: "how",
    eyebrow: "How we work",
    title: "From first call to full production.",
    steps: [
      {
        title: "Discovery & architecture",
        body: "We map your call flows, systems and data rules, then decide where each layer runs.",
        visual: { kind: "brief", title: "Architecture review", slot: "Call flows · systems · data rules", confirm: "Architecture agreed" },
      },
      {
        title: "Proof of concept",
        body: "A working agent on your own scenarios, tested before anything goes live.",
        visual: {
          kind: "flow",
          nodes: [
            { label: "Prototype", icon: "brief" },
            { label: "Test calls", icon: "test" },
            { label: "Sign-off", icon: "resolve" },
          ],
        },
      },
      {
        title: "Production rollout",
        body: "Deployed to the cloud, your private cloud or your servers, and connected to telephony and your CRM.",
        visual: {
          kind: "connect",
          center: "Voice agent",
          tools: [
            { name: "SIP trunk", icon: "sip" },
            { name: "Contact center", icon: "headset" },
            { name: "CRM", icon: "crm" },
          ],
        },
      },
      {
        title: "Managed operations & tuning",
        body: "We monitor live calls and keep tuning prompts, models and flows.",
        visual: {
          kind: "monitor",
          title: "Operations",
          rows: [
            { name: "Card services · Inbound", status: "Live" },
            { name: "STT model · Domain terms", status: "Reviewed" },
            { name: "Call flow · Verification", status: "Improved" },
          ],
          trendLabel: "Call quality over time",
        },
      },
    ],
    note: "Most projects start within 48 hours of the discovery call.",
  },

  faq: {
    id: "faq",
    eyebrow: "FAQ",
    title: "Questions teams ask before they start.",
    items: [
      {
        question: "What does LeapsDev do?",
        answer:
          "We build the full voice AI stack (real-time transport, speech-to-text, LLMs, text-to-speech and telephony) and run it in our cloud, your private cloud or on your servers. You can hire us as an engineering team or use our products.",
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
        question: "What is Opsode?",
        answer:
          "Our voice AI agent platform, now in private beta. Bring your own providers, build with the no-code builder or the REST API, and run it in the cloud or on-prem. Request early access at opsode.com.",
      },
      {
        question: "Which products are coming next?",
        answer:
          "LeapsDev On-Prem, Observe, White-label and Inference. Each product page has a waitlist, and we'll email you when yours opens.",
      },
      {
        question: "Can you move us off our current voice platform?",
        answer:
          "Yes. We run the old and new platforms side by side and move traffic in stages, so calls keep flowing during the switch.",
      },
      {
        question: "How does a project start?",
        answer:
          "With a discovery call. We map your call flows, systems and data rules, then build a proof of concept on your own scenarios. Most projects start within 48 hours of the discovery call.",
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
    eyebrow: "Contact",
    title: "Let's put voice AI on your infrastructure.",
    lede: "Tell us about your calls, your stack and where it has to run. We'll set up a discovery call.",
    detailsTitle: "Talk to us directly",
    emailLabel: "Email",
    hoursLabel: "Hours",
    officesLabel: "Offices",
  },
};
