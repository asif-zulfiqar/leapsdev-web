import type { Service, ServiceGroup, ServicesCopy } from "./types";

/* Services (BRIEF §2): 6 groups, 17 pages at /services/[slug]. */

export const servicesCopy: ServicesCopy = {
  seo: {
    title: "Voice AI engineering services | LeapsDev",
    description:
      "Voice agents, on-premises deployments, speech and LLM engineering, real-time WebRTC, telephony integration and platform migration, from one team.",
  },
  title: "Voice AI engineering, layer by layer.",
  lede: "Six disciplines, one team. Hire us for a single layer or hand over the whole call.",
  pointsTitle: "What we build",
  processTitle: "How we deliver",
  relatedTitle: "Related services",
  productsTitle: "Related products",
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "voice-ai-agents",
    name: "Voice AI Agents",
    line: "Inbound and outbound agents, tested against your call flows.",
    icon: "agents",
    visual: {
      kind: "calls",
      rows: [
        { label: "Inbound · Card services", direction: "in", status: "Live" },
        { label: "Outbound · Payment reminder", direction: "out", status: "Calling" },
        { label: "Test suite · Verification flow", direction: "test", status: "Passed" },
      ],
    },
  },
  {
    id: "on-premises",
    name: "On-Premises",
    line: "The full stack on your servers or in your cloud account.",
    icon: "server",
    visual: {
      kind: "boundary",
      label: "Your network",
      parts: ["Speech-to-text", "LLM", "Text-to-speech", "Media server"],
      badge: "Air-gapped option",
    },
  },
  {
    id: "speech-ai",
    name: "Speech & AI Engineering",
    line: "Speech and language tuned to your callers and your domain.",
    icon: "models",
    visual: {
      kind: "models",
      rows: [
        { name: "Speech-to-text", tag: "Custom" },
        { name: "Text-to-speech", tag: "Fine-tuned" },
        { name: "Noise cancellation", tag: "Trained" },
        { name: "LLM", tag: "Fine-tuned" },
      ],
    },
  },
  {
    id: "real-time",
    name: "Real-Time Engineering",
    line: "Low-latency audio for browsers, apps and phone lines.",
    icon: "realtime",
    visual: { kind: "stream", from: "Caller", via: "Media server", to: "Agent", tags: ["WebRTC", "SIP", "LiveKit"] },
  },
  {
    id: "telephony",
    name: "Telephony & Integration",
    line: "Agents wired into the phone lines and systems you run.",
    icon: "telephony",
    visual: {
      kind: "connect",
      center: "Voice agent",
      tools: [
        { name: "SIP trunk", icon: "sip" },
        { name: "Dialer", icon: "dialer" },
        { name: "CRM", icon: "crm" },
      ],
    },
  },
  {
    id: "migration",
    name: "Migration",
    line: "Change platforms without dropping calls.",
    icon: "migration",
    visual: {
      kind: "flow",
      nodes: [
        { label: "Current platform", icon: "server" },
        { label: "Side by side", icon: "migration" },
        { label: "New stack", icon: "rocket" },
      ],
    },
  },
];

export const services: Service[] = [
  /* Voice AI Agents */
  {
    slug: "custom-voice-agents",
    group: "voice-ai-agents",
    name: "Custom voice agents",
    line: "Inbound and outbound agents built around your call flows.",
    summary:
      "Voice agents designed around how your calls actually go: who calls, what they need, what has to be checked and when a person takes over.",
    points: [
      "Call flows designed with your team, including verification and hand-off to people",
      "Agents connected to your telephony, CRM and internal tools",
      "Agentic workflows that update your systems while the call is live",
      "Tested against your real call scenarios before launch",
    ],
    seo: {
      title: "Custom voice agents | LeapsDev",
      description: "Inbound and outbound voice agents built around your call flows, systems and hand-off rules.",
    },
  },
  {
    slug: "ai-contact-center",
    group: "voice-ai-agents",
    name: "AI contact center",
    line: "Agents that take first-line, overflow and after-hours calls.",
    summary:
      "Voice agents that work next to your human team: they answer first-line, overflow and after-hours calls, and pass on the ones that need a person.",
    points: [
      "First-line and overflow calls answered without a queue",
      "Hand-off to advisors with the call summary attached",
      "Runs alongside your current contact-center platform",
      "Deployed in the cloud, your private cloud or on-premises",
    ],
    seo: {
      title: "AI contact center | LeapsDev",
      description: "Voice agents for first-line, overflow and after-hours calls, working alongside your human advisors.",
    },
  },
  {
    slug: "agent-testing",
    group: "voice-ai-agents",
    name: "Agent testing",
    line: "Load and behavior testing before and after launch.",
    summary:
      "Find out how a voice agent behaves under real load and real callers before your customers do, and keep checking after every change.",
    points: [
      "Scripted test calls that cover your real scenarios",
      "Load tests at the call volumes you plan for",
      "Regression runs after every prompt, model or flow change",
      "Reports that show where calls fail and why",
    ],
    seo: {
      title: "Voice agent testing | LeapsDev",
      description: "Load and behavior testing for voice agents, with regression runs after every change.",
    },
  },

  /* On-Premises */
  {
    slug: "on-premises",
    group: "on-premises",
    name: "On-premises deployment",
    line: "The full voice AI stack on your own servers.",
    summary:
      "Every layer of the stack, from telephony to speech and language, installed and run inside your own data center.",
    points: [
      "Speech, language and telephony components self-hosted",
      "Audio, transcripts and call data stay in your network",
      "Air-gapped setups for regulated environments",
      "Installed, monitored and updated with your IT team",
    ],
    seo: {
      title: "On-premises voice AI | LeapsDev",
      description: "The full voice AI stack on your own servers, with air-gapped setups for regulated environments.",
    },
  },
  {
    slug: "private-cloud",
    group: "on-premises",
    name: "Private cloud",
    line: "The stack in your own cloud account, under your keys.",
    summary: "The same stack, deployed in your cloud account, inside your network rules and under your own keys.",
    points: [
      "Runs in your cloud account with your keys and access policies",
      "Your choice of STT, TTS, LLM and SIP providers",
      "The same architecture as our cloud and on-premises deployments",
      "Operated by our team or handed over to yours",
    ],
    seo: {
      title: "Private cloud voice AI | LeapsDev",
      description: "The full voice AI stack in your own cloud account, under your keys and access policies.",
    },
  },

  /* Speech & AI Engineering */
  {
    slug: "custom-stt",
    group: "speech-ai",
    name: "Custom speech-to-text",
    line: "Transcription tuned to your callers and vocabulary.",
    summary:
      "Speech-to-text trained on the audio your calls actually carry: your product names, your account formats, your phone lines.",
    points: [
      "Trained and evaluated on your own call audio",
      "Product names, domain terms and account formats recognized",
      "Streaming transcription for live calls",
      "Hosted in our cloud, your cloud or on-premises",
    ],
    seo: {
      title: "Custom speech-to-text | LeapsDev",
      description: "Speech-to-text trained and evaluated on your call audio, hosted where your data is allowed to go.",
    },
  },
  {
    slug: "tts-fine-tuning",
    group: "speech-ai",
    name: "TTS fine-tuning",
    line: "Text-to-speech fitted to your brand voice.",
    summary: "A voice that sounds like your brand on a phone line, and says your names and numbers correctly.",
    points: [
      "Voices fine-tuned for clarity on phone audio",
      "Names, terms and numbers pronounced the way you say them",
      "Streaming synthesis for live calls",
      "Self-hosted when your data rules require it",
    ],
    seo: {
      title: "TTS fine-tuning | LeapsDev",
      description: "Text-to-speech fine-tuned for your brand voice, your terms and phone-line audio.",
    },
  },
  {
    slug: "llm-fine-tuning",
    group: "speech-ai",
    name: "LLM fine-tuning",
    line: "Language models tuned for your calls and rules.",
    summary:
      "The reasoning layer of your agent, fine-tuned on your transcripts and policies so it makes the decisions your team would.",
    points: [
      "Fine-tuned on your transcripts and policies",
      "Evaluated against the decisions your agents must get right",
      "Tool calling into your own systems",
      "Hosted where your data is allowed to go",
    ],
    seo: {
      title: "LLM fine-tuning for voice agents | LeapsDev",
      description: "LLMs fine-tuned on your transcripts and policies, evaluated on the decisions your calls depend on.",
    },
  },
  {
    slug: "noise-cancellation",
    group: "speech-ai",
    name: "Noise cancellation",
    line: "Clean audio before a word is transcribed.",
    summary:
      "Background noise, echo and crosstalk removed in the media path, so speech-to-text hears the caller and not the room.",
    points: [
      "Noise and echo removed from real call audio",
      "Voice activity detection tuned to your callers",
      "Fewer false interruptions and misheard words downstream",
      "Runs in the media path, built for live calls",
    ],
    seo: {
      title: "Noise cancellation and VAD for voice AI | LeapsDev",
      description: "Noise cancellation and voice activity detection that clean call audio before it reaches speech-to-text.",
    },
  },

  /* Real-Time Engineering */
  {
    slug: "webrtc",
    group: "real-time",
    name: "WebRTC engineering",
    line: "Real-time audio for browsers and apps.",
    summary: "The transport layer of a voice agent: low-latency audio between callers, browsers, apps and agents.",
    points: [
      "WebRTC clients and servers built for voice agents",
      "Low-latency streaming between callers and agents",
      "NAT traversal, TURN and unreliable networks handled",
      "Built to scale with concurrent calls",
    ],
    seo: {
      title: "WebRTC engineering for voice AI | LeapsDev",
      description: "WebRTC clients, servers and low-latency streaming for voice agents in browsers and apps.",
    },
  },
  {
    slug: "livekit",
    group: "real-time",
    name: "LiveKit development",
    line: "Voice agents and real-time apps on LiveKit.",
    summary: "Voice agents and real-time audio apps built on LiveKit, self-hosted or in the cloud.",
    points: [
      "LiveKit agents and rooms designed for your use case",
      "Self-hosted or cloud LiveKit deployments",
      "Phone calls connected through SIP",
      "Monitoring and scaling in production",
    ],
    seo: {
      title: "LiveKit development | LeapsDev",
      description: "LiveKit voice agents and real-time apps, self-hosted or in the cloud, connected to phone lines through SIP.",
    },
  },
  {
    slug: "media-servers",
    group: "real-time",
    name: "Media servers",
    line: "Media servers that route, bridge and record calls.",
    summary: "The media layer between phone networks, browsers and agents: routing, bridging and recording audio.",
    points: [
      "Media server setup, tuning and scaling",
      "Call recording and audio routing for agents",
      "Bridges between WebRTC and SIP",
      "Upgrades and migrations without downtime",
    ],
    seo: {
      title: "Media servers for voice AI | LeapsDev",
      description: "Media server setup, scaling, recording and WebRTC-to-SIP bridging for voice agents.",
    },
  },

  /* Telephony & Integration */
  {
    slug: "sip-trunking",
    group: "telephony",
    name: "SIP trunking",
    line: "Phone lines connected to your voice agents.",
    summary: "Your carrier's phone lines connected to your agents, inbound and outbound, with transfers to people.",
    points: [
      "SIP trunks connected to agents and media servers",
      "Inbound numbers routed to the right agent",
      "Outbound calling through your carrier",
      "Call transfers to human advisors",
    ],
    seo: {
      title: "SIP trunking for voice agents | LeapsDev",
      description: "SIP trunks connected to voice agents for inbound routing, outbound calling and transfers to people.",
    },
  },
  {
    slug: "dialer-integration",
    group: "telephony",
    name: "Dialer integration",
    line: "Voice agents inside your dialer campaigns.",
    summary: "Voice agents that join your existing dialer, so campaigns can run with agents, people or both.",
    points: [
      "Agents connected to the dialer you already use",
      "Campaigns handled by agents, people or both",
      "Call outcomes written back to the dialer",
      "Your calling rules kept inside the call flow",
    ],
    seo: {
      title: "Dialer integration | LeapsDev",
      description: "Voice agents connected to your existing dialer, with outcomes written back to each campaign.",
    },
  },
  {
    slug: "crm-integration",
    group: "telephony",
    name: "CRM integration",
    line: "Every call written to your CRM.",
    summary: "Agents that look up the caller before they speak and update your CRM before the call ends.",
    points: [
      "Caller lookup before the agent speaks",
      "Outcomes, summaries and next steps logged on every call",
      "Tickets, cases and follow-ups created during the call",
      "Connected through your CRM's API or your middleware",
    ],
    seo: {
      title: "CRM integration for voice agents | LeapsDev",
      description: "Voice agents that look up callers and log outcomes, cases and follow-ups in your CRM during the call.",
    },
  },

  /* Migration */
  {
    slug: "platform-migration",
    group: "migration",
    name: "Platform migration",
    line: "Move between voice AI platforms without downtime.",
    summary:
      "Move your agents from one voice or AI platform to another while calls keep coming in, with your numbers and providers intact.",
    points: [
      "Current agents, flows and prompts mapped and rebuilt",
      "Old and new platforms run side by side",
      "Traffic moved in stages while calls keep flowing",
      "Your numbers and providers stay yours",
    ],
    seo: {
      title: "Voice AI platform migration | LeapsDev",
      description: "Move voice agents between platforms in stages, side by side, without downtime.",
    },
  },
  {
    slug: "contact-center-migration",
    group: "migration",
    name: "Contact center migration",
    line: "A new contact center stack without dropped calls.",
    summary: "Move queues, routing and recordings to a new contact center stack in stages, with a way back until sign-off.",
    points: [
      "Queues, routing and IVR flows mapped before anything moves",
      "Agents and human advisors cut over in stages",
      "Recordings and call data moved with the platform",
      "A rollback path until you sign off",
    ],
    seo: {
      title: "Contact center migration | LeapsDev",
      description: "Move your contact center to a new stack in stages, with recordings, routing and a rollback path.",
    },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const servicesInGroup = (groupId: string) => services.filter((s) => s.group === groupId);
