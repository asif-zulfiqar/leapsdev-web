import type { HomeContent } from "./types";

/* Homepage copy (BRIEF §4). Products, services and industries come from their own files. */

export const home: HomeContent = {
  seo: {
    title: "LeapsDev | Voice AI you own. Every layer of it.",
    description:
      "LeapsDev builds the full voice AI stack, from real-time transport to speech and language, and runs it on your terms: cloud, private cloud or on-premises.",
  },

  hero: {
    label: "The Frontier AI Company",
    title: ["Voice AI you own.", "Every layer of it."],
    lede: "We build the full voice AI stack, from real-time transport to speech and language, and run it on your terms: cloud, private cloud or on-premises.",
    ctas: [
      { label: "Book a demo", href: "/contact", variant: "primary" },
      { label: "Explore products", href: "#products", variant: "secondary" },
    ],
    stripLabel: "The layers of the voice AI stack",
  },

  stack: {
    id: "stack",
    title: "Every layer of voice AI, under one roof.",
    lede: "A call can fail at any layer: lag, room noise, a misheard number, a slow answer, a flat voice, a dropped transfer. One team builds all six, so one team answers for the whole call.",
    columns: { layer: "Layer", build: "What we build", tech: "Technology" },
    layers: [
      {
        id: "transport",
        name: "Transport",
        token: "WebRTC",
        body: "Real-time audio between callers, browsers, apps and agents.",
        tech: ["WebRTC", "LiveKit", "Media servers"],
      },
      {
        id: "audio",
        name: "Audio",
        token: "VAD",
        body: "Voice activity detection decides who is speaking; noise cancellation removes everything else.",
        tech: ["VAD", "Noise cancellation"],
      },
      {
        id: "stt",
        name: "Speech-to-text",
        token: "STT",
        body: "Streaming transcription tuned to your vocabulary and your call audio.",
        tech: ["Streaming STT", "Custom STT"],
      },
      {
        id: "llm",
        name: "Language",
        token: "LLM",
        body: "Reasoning over the conversation: your rules, your tools, the next action.",
        tech: ["LLM", "Fine-tuning", "Tool calling"],
      },
      {
        id: "tts",
        name: "Text-to-speech",
        token: "TTS",
        body: "Low-latency speech in a voice fitted to your brand.",
        tech: ["Streaming TTS", "Fine-tuning"],
      },
      {
        id: "telephony",
        name: "Telephony",
        token: "SIP",
        body: "Phone lines, dialers, contact center platforms and CRMs, where a call turns into work.",
        tech: ["SIP trunks", "Dialers", "CRM"],
      },
    ],
  },

  products: {
    id: "products",
    title: "Products built on our own stack.",
    lede: "What we build for clients, packaged so you can run it yourself.",
    comingSoonTitle: "Coming next",
  },

  services: {
    id: "services",
    title: "Voice AI engineering for production, not demos.",
    lede: "Six disciplines, one team. Hire us for a single layer or hand over the whole call.",
    all: { label: "All services", href: "/services", variant: "link" },
  },

  onPrem: {
    id: "on-prem",
    title: "Your calls stay inside your walls.",
    lede: "Some calls can't leave your network. Every layer of our stack can run where you decide.",
    points: [
      { title: "Data stays in your network", body: "Audio, transcripts and call data live on systems you control." },
      { title: "Your keys, your providers", body: "Your cloud keys and your choice of STT, TTS, LLM and SIP providers." },
      { title: "Air-gapped when required", body: "On-premises setups for regulated environments." },
    ],
    table: {
      caption: "Where the stack can run",
      columns: ["Cloud", "Private cloud", "On-premises"],
      rows: [
        { label: "Where it runs", values: ["LeapsDev cloud", "Your cloud account", "Your servers"] },
        { label: "Who holds the keys", values: ["LeapsDev", "You", "You"] },
        { label: "Who operates it", values: ["Our team", "Our team or yours", "Our team or yours"] },
      ],
    },
    cta: { label: "On-premises deployment", href: "/services/on-premises", variant: "link" },
  },

  industries: {
    id: "industries",
    title: "Built for high-volume, regulated voice.",
  },

  how: {
    id: "how",
    title: "From first call to full production.",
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
        body: "Deployed to the cloud, your private cloud or your servers, and connected to telephony and your CRM.",
      },
      {
        title: "Managed operations & tuning",
        body: "We monitor live calls and keep tuning prompts, models and flows.",
      },
    ],
    note: "Most projects start within 48 hours of the discovery call.",
  },

  faq: {
    id: "faq",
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
  },

  contact: {
    id: "contact",
    title: "Let's put voice AI on your infrastructure.",
    lede: "Tell us about your calls, your stack and where it has to run. We'll set up a discovery call.",
    detailsTitle: "Talk to us directly",
    emailLabel: "Email",
    hoursLabel: "Hours",
    officesLabel: "Offices",
  },
};
