import { mailHref, telHref, waHref } from "@/lib/links";
import type { CallScript, HomeContent, Site } from "./types";

/* ===========================================================================
   All homepage copy lives here. Facts come only from docs/BRIEF.md §1, §2, §4.
   An empty array hides its section. Names, numbers and amounts inside the call
   mockups are sample data, not clients.
   ======================================================================== */

const site: Site = {
  name: "LeapsDev",
  legalName: "LeapsDev.com (Pvt) Ltd.",
  url: "https://leapsdev.com",
  logo: {
    src: "/brand/leapsdev-wordmark.png", // wordmark without the tagline; swap for an .svg when available
    alt: "LeapsDev",
    width: 390,
    height: 101,
  },
  logoLight: "/brand/leapsdev-wordmark-light.png",
  email: "Contact@leapsdev.com",
  phones: [
    { label: "US", display: "+1 786 952 0251", e164: "+17869520251" },
    { label: "UK", display: "+44 7886 116711", e164: "+447886116711" },
  ],
  whatsapp: { label: "WhatsApp", display: "+92 327 1080439", digits: "923271080439" },
  hours: [
    { days: "Mon–Fri", time: "9:00 AM – 6:00 PM EST" },
    { days: "Sat", time: "10:00 AM – 4:00 PM EST" },
  ],
  offices: [
    { city: "Miami", region: "Florida, USA" },
    { city: "Kasur", region: "Pakistan" },
  ],
};

const talkToEngineers = { label: "Talk to our engineers", href: "#contact", variant: "primary" } as const;
const getNotified = { label: "Get notified", href: "#contact", variant: "secondary" } as const;

/* ---------------------------------------------------------------------------
   Call scripts (hero orb + "Built in action")
   ------------------------------------------------------------------------ */
const bankingCall: CallScript = {
  id: "banking-helpline",
  direction: "inbound",
  contact: { name: "Aisha M.", phone: "+1 (305) 555-0128", context: "Inbound · Card services" },
  checklistTitle: "Card services",
  checklist: [
    { id: "verified", label: "Caller verified" },
    { id: "blocked", label: "Card blocked" },
    { id: "balance", label: "Balance given" },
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
    {
      speaker: "agent",
      text: "I've blocked the card ending in 4471. No new payments can be made with it.",
      ticks: ["blocked"],
    },
    { speaker: "caller", text: "Thanks. What's my available balance?" },
    {
      speaker: "agent",
      text: "Your available balance is $2,340.18. Shall I send a replacement card to your address on file?",
      ticks: ["balance"],
    },
    { speaker: "caller", text: "Yes, please." },
    {
      speaker: "agent",
      text: "Done. Your new card will arrive within five working days, and I've logged a case on your account.",
      ticks: ["replacement"],
    },
  ],
  outcome: { label: "Card blocked · replacement ordered", detail: "Case logged on the account" },
};

const telecomCall: CallScript = {
  id: "telecom-support",
  direction: "inbound",
  contact: { name: "Daniel R.", phone: "+1 (212) 555-0187", context: "Inbound · Broadband support" },
  checklistTitle: "Resolution",
  checklist: [
    { id: "account", label: "Account verified" },
    { id: "outage", label: "Outage checked" },
    { id: "reset", label: "Router reset" },
    { id: "closed", label: "Ticket closed" },
  ],
  lines: [
    { speaker: "agent", text: "You're through to technical support. What's the phone number on the account?" },
    { speaker: "caller", text: "It's 212 555 0187.", ticks: ["account"] },
    {
      speaker: "agent",
      text: "Thanks, Daniel. There's no outage in your area, so let's check the router. Is the internet light green?",
      ticks: ["outage"],
    },
    { speaker: "caller", text: "No, it's red." },
    { speaker: "agent", text: "I've sent a remote reset to your router. It will restart in about a minute." },
    { speaker: "caller", text: "It's green now, and the internet is back.", ticks: ["reset"] },
    {
      speaker: "agent",
      text: "Great. I've added a note to your account and closed the ticket. Is there anything else?",
      ticks: ["closed"],
    },
    { speaker: "caller", text: "No, that's all. Thanks." },
  ],
  outcome: { label: "Resolved on the first call", detail: "Remote reset, ticket closed" },
};

const collectionsCall: CallScript = {
  id: "collections-reminder",
  direction: "outbound",
  contact: { name: "Lena W.", phone: "+1 (415) 555-0176", context: "Outbound · Collections" },
  checklistTitle: "Collections",
  checklist: [
    { id: "identity", label: "Right party confirmed" },
    { id: "balance", label: "Balance explained" },
    { id: "plan", label: "Payment plan agreed" },
    { id: "sent", label: "Confirmation sent" },
  ],
  lines: [
    { speaker: "agent", text: "Hello, may I speak with Lena Walsh, please?" },
    { speaker: "caller", text: "Speaking." },
    { speaker: "agent", text: "Thank you. Before we continue, can you confirm your date of birth?" },
    { speaker: "caller", text: "The 2nd of June, 1990.", ticks: ["identity"] },
    {
      speaker: "agent",
      text: "Thanks, Lena. I'm calling about the overdue balance of $480 on your account, which was due on the 15th.",
      ticks: ["balance"],
    },
    { speaker: "caller", text: "I know. I can't pay it all at once this month." },
    {
      speaker: "agent",
      text: "I understand. I can split it into two payments of $240, on the 1st and the 15th of next month. Would that work?",
    },
    { speaker: "caller", text: "Yes, that works.", ticks: ["plan"] },
    { speaker: "agent", text: "That's set up. I'm sending the plan to you by text and email now.", ticks: ["sent"] },
  ],
  outcome: { label: "Payment plan agreed", detail: "Two instalments, confirmation sent" },
};

const overflowCall: CallScript = {
  id: "contact-centre-overflow",
  direction: "inbound",
  contact: { name: "Omar S.", phone: "+1 (786) 555-0163", context: "Inbound · Overflow queue" },
  checklistTitle: "Routing",
  checklist: [
    { id: "intent", label: "Intent identified" },
    { id: "details", label: "Details collected" },
    { id: "resolved", label: "Request completed" },
    { id: "summary", label: "Summary for advisors" },
  ],
  lines: [
    {
      speaker: "agent",
      text: "Thanks for holding. Our advisors are busy, but I can help you right away. What's the call about?",
    },
    { speaker: "caller", text: "I need to change the delivery address on my order." },
    { speaker: "agent", text: "I can do that. What's the order number?", ticks: ["intent"] },
    { speaker: "caller", text: "It's 58213." },
    { speaker: "agent", text: "Thanks. And what's the new address?" },
    { speaker: "caller", text: "22 Bay Street, apartment 4B.", ticks: ["details"] },
    {
      speaker: "agent",
      text: "Done. Order 58213 will now go to 22 Bay Street, 4B. You'll get a confirmation by email.",
      ticks: ["resolved"],
    },
    { speaker: "caller", text: "Great, thanks." },
    {
      speaker: "agent",
      text: "You're welcome. I've added a summary to your account in case you speak to an advisor later.",
      ticks: ["summary"],
    },
  ],
  outcome: { label: "Resolved without a queue", detail: "Summary added for the advisor team" },
};

/* ---------------------------------------------------------------------------
   Page
   ------------------------------------------------------------------------ */
export const home: HomeContent = {
  site,

  seo: {
    title: "LeapsDev | Frontier voice AI, engineered end to end",
    description:
      "LeapsDev engineers the full voice AI stack (real-time transport, speech-to-text, LLMs, text-to-speech and noise cancellation) and builds custom and on-premises voice systems for enterprises, alongside its own products and models.",
    ogImage: "/og.png",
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

  nav: {
    skip: "Skip to content",
    label: "Main",
    servicesLabel: "Services",
    servicesAll: { label: "All services", href: "#services" },
    productsLabel: "Products",
    companyLabel: "Company",
    company: [
      { label: "About", href: "#why" },
      { label: "Contact", href: "#contact" },
    ],
    links: [
      { label: "Industries", href: "#industries" },
      { label: "How we work", href: "#how" },
    ],
    cta: { label: "Talk to an engineer", href: "#contact", variant: "primary" },
    menuLabel: "Open menu",
    menuTitle: "Menu",
  },

  hero: {
    eyebrow: { label: "Frontier voice AI", href: "#stack" },
    title: {
      lead: "Frontier voice AI,",
      rotate: [
        "engineered end to end.",
        "from WebRTC to LLMs.",
        "built for the enterprise.",
        "deployed on your infrastructure.",
      ],
      sr: "Frontier voice AI, engineered end to end: from WebRTC to LLMs, built for the enterprise and deployed on your infrastructure.",
    },
    lede: "LeapsDev engineers the full voice AI stack (real-time transport, speech-to-text, LLMs, text-to-speech and noise cancellation) and builds custom and on-premises voice systems for enterprises, alongside our own products and models.",
    ctas: [talkToEngineers, { label: "Explore products", href: "#products", variant: "secondary" }],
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
    eyebrow: "The voice stack",
    title: "We engineer every layer of voice AI.",
    lede: "We don't just wire APIs together. We build and tune each layer of the pipeline, so latency, accuracy and where it all runs stay under your control.",
    inLabel: "Caller audio in",
    outLabel: "Action in your systems",
    bracket: "LeapsDev engineers every layer",
    layers: [
      {
        id: "transport",
        icon: "transport",
        name: "Transport",
        tags: ["WebRTC", "SIP"],
        body: "Real-time audio in and out of browsers, apps and phone lines, with as little delay as the network allows.",
      },
      {
        id: "audio",
        icon: "noise",
        name: "Audio",
        tags: ["Noise cancellation"],
        body: "Background noise and echo removed before a single word is transcribed.",
      },
      {
        id: "stt",
        icon: "stt",
        name: "Speech-to-text",
        tags: ["Streaming", "Custom models"],
        body: "Streaming transcription tuned to your domain vocabulary and real call audio.",
      },
      {
        id: "llm",
        icon: "llm",
        name: "LLM / reasoning",
        tags: ["Agentic workflows", "Fine-tuning"],
        body: "Understands the request, follows your business rules and decides the next action.",
      },
      {
        id: "tts",
        icon: "tts",
        name: "Text-to-speech",
        tags: ["Fine-tuned voices"],
        body: "Natural, low-latency speech in a voice tuned for your brand.",
      },
      {
        id: "telephony",
        icon: "telephony",
        name: "Telephony & enterprise systems",
        tags: ["SIP trunks", "Contact centre", "CRM"],
        body: "Connects to your phone lines, dialers, contact-centre platform and CRM, where the work actually gets done.",
      },
    ],
  },

  services: {
    id: "services",
    eyebrow: "Services",
    title: "Voice AI engineering, from model to phone line",
    lede: "Custom engineering for teams that need more than an off-the-shelf agent.",
    items: [
      {
        id: "agents",
        icon: "agents",
        name: "Custom voice AI agents",
        line: "Inbound and outbound agents built around your call flows and business rules.",
        items: ["Inbound and outbound agents", "Agentic workflows", "Contact-centre automation", "Voice agent testing"],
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
        id: "models",
        icon: "models",
        name: "Speech & model engineering",
        line: "Speech and language models trained and tuned on your data.",
        items: ["Custom speech-to-text", "TTS fine-tuning", "Noise-cancellation models", "LLM fine-tuning", "Model hosting"],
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
        id: "realtime",
        icon: "realtime",
        name: "Real-time engineering",
        line: "Low-latency audio pipelines, from the caller's microphone to the agent and back.",
        items: ["WebRTC", "Low-latency streaming", "Media servers", "SIP"],
        visual: { kind: "stream", from: "Caller", via: "Media server", to: "Agent", tags: ["WebRTC", "SIP"] },
      },
      {
        id: "migrations",
        icon: "migration",
        name: "Voice platform migrations",
        line: "Move between voice and AI platforms and media servers without downtime.",
        items: ["Voice and AI platforms", "Media servers", "No downtime"],
        visual: {
          kind: "flow",
          nodes: [
            { label: "Current platform", icon: "server" },
            { label: "Side by side", icon: "migration" },
            { label: "New stack", icon: "rocket" },
          ],
        },
      },
      {
        id: "on-prem",
        icon: "server",
        name: "On-prem & private deployments",
        line: "Self-hosted models and pipelines, inside your own infrastructure.",
        items: ["Self-hosted models and pipelines", "Private cloud", "Air-gapped options"],
        visual: {
          kind: "boundary",
          label: "Your network",
          parts: ["Speech-to-text", "LLM", "Text-to-speech", "Media server"],
          badge: "Air-gapped option",
        },
      },
      {
        id: "telephony",
        icon: "telephony",
        name: "Telephony & contact-centre integration",
        line: "Voice agents wired into the phone and contact-centre systems you already run.",
        items: ["SIP trunking", "Dialers", "CRM systems", "Contact-centre platforms"],
        visual: {
          kind: "connect",
          center: "Voice agent",
          tools: [
            { name: "SIP trunk", icon: "sip" },
            { name: "Dialer", icon: "dialer" },
            { name: "CRM", icon: "crm" },
            { name: "Contact centre", icon: "headset" },
          ],
        },
      },
    ],
  },

  products: {
    id: "products",
    eyebrow: "Products",
    title: "Our own voice AI products",
    lede: "Built on the same stack we engineer for our clients.",
    items: [
      {
        id: "opsode",
        icon: "agents",
        name: "Opsode",
        status: "Private beta",
        value:
          "Voice AI infrastructure for teams running production agents: bring your own STT, TTS, LLM and SIP providers, no-code builder or REST API, cloud or on-prem.",
        ctas: [
          { label: "Visit opsode.com", href: "https://www.opsode.com", external: true, variant: "primary" },
          { label: "Try live demo", href: "https://www.opsode.com/demo", external: true, variant: "secondary" },
        ],
        mockup: {
          kind: "opsode",
          title: "Bring your own providers",
          providers: [
            { layer: "Speech-to-text", value: "Your provider" },
            { layer: "LLM", value: "Your provider" },
            { layer: "Text-to-speech", value: "Your provider" },
            { layer: "SIP", value: "Your trunk" },
          ],
          modes: ["No-code builder", "REST API"],
          deploy: ["Cloud", "On-prem"],
        },
      },
      {
        id: "inference",
        icon: "api",
        name: "LeapsDev Inference",
        status: "Coming soon",
        value: "One API for LLM, speech-to-text, text-to-speech and noise-cancellation models.",
        ctas: [getNotified],
        mockup: {
          kind: "inference",
          endpoint: "One API",
          models: [
            { name: "LLM", icon: "llm" },
            { name: "Speech-to-text", icon: "stt" },
            { name: "Text-to-speech", icon: "tts" },
            { name: "Noise cancellation", icon: "noise" },
          ],
        },
      },
      {
        id: "models",
        icon: "models",
        name: "LeapsDev Models",
        status: "Coming soon",
        value: "Our own speech and language models, tuned for real-time voice.",
        ctas: [getNotified],
        mockup: {
          kind: "models",
          models: [
            { name: "Speech models", tag: "Real-time" },
            { name: "Language models", tag: "Real-time" },
          ],
        },
      },
    ],
  },

  enterprise: {
    id: "enterprise",
    eyebrow: "Enterprise & on-prem",
    title: "Runs where your data is allowed to live",
    lede: "Choose where the stack runs. The architecture stays the same.",
    options: [
      {
        id: "cloud",
        icon: "cloud",
        name: "Cloud",
        body: "Managed by our team, so you can go live without running any infrastructure.",
        boundary: "LeapsDev cloud",
        yours: false,
      },
      {
        id: "private-cloud",
        icon: "network",
        name: "Private cloud",
        body: "Deployed in your own cloud account and network, under your keys.",
        boundary: "Your private cloud",
        yours: true,
      },
      {
        id: "on-prem",
        icon: "server",
        name: "On-premises",
        body: "Runs on your own servers, with air-gapped options for regulated industries.",
        boundary: "Your data centre",
        yours: true,
      },
    ],
    parts: ["STT", "LLM", "TTS", "Media"],
    points: [
      {
        icon: "lock",
        title: "Data stays in your infrastructure",
        body: "Audio, transcripts and call data stay on systems you control.",
      },
      {
        icon: "key",
        title: "Your keys and providers",
        body: "Use your own cloud keys and your choice of STT, TTS, LLM and SIP providers.",
      },
      {
        icon: "bank",
        title: "Built for regulated industries",
        body: "Deployment, access and data handling are planned with your security team from the first architecture session.",
      },
    ],
  },

  voiceDemo: {
    id: "demo",
    eyebrow: "Built in action",
    title: "Enterprise calls, handled end to end",
    lede: "Four scripted calls that show the agent verifying callers, completing requests and updating the systems behind them.",
    scenariosLabel: "Choose a call",
    replayLabel: "Replay call",
    scenarios: [
      {
        id: "banking",
        label: "Banking helpline",
        script: bankingCall,
        caption:
          "Example call: a bank customer reports a lost debit card. The agent verifies her date of birth and card digits, blocks the card, gives the available balance, orders a replacement and logs a case.",
      },
      {
        id: "telecom",
        label: "Telecom support",
        script: telecomCall,
        caption:
          "Example call: a broadband customer has no internet. The agent verifies the account, checks for outages, sends a remote router reset and closes the ticket once the line is back.",
      },
      {
        id: "collections",
        label: "Collections reminder",
        script: collectionsCall,
        caption:
          "Example call: the agent confirms it is speaking to the right person, explains an overdue balance, agrees a two-payment plan and sends the confirmation by text and email.",
      },
      {
        id: "overflow",
        label: "Contact-centre overflow",
        script: overflowCall,
        caption:
          "Example call: while advisors are busy, the agent picks up a queued call, changes the delivery address on an order, confirms by email and leaves a summary for the advisor team.",
      },
    ],
  },

  industries: {
    id: "industries",
    eyebrow: "Industries",
    title: "Built for teams that run on voice",
    lede: "Enterprise voice systems for industries where calls are high-volume, regulated, or both.",
    items: [
      {
        icon: "bank",
        name: "Banking & finance",
        useCase: "Card services, balance enquiries and payment reminders, with caller verification built into the flow.",
      },
      {
        icon: "headset",
        name: "Contact centres & BPO",
        useCase: "Overflow, after-hours and first-line calls, with clean hand-offs to human advisors.",
      },
      {
        icon: "telecom",
        name: "Telecom",
        useCase: "Technical support, outage updates and plan changes across high-volume support lines.",
      },
      {
        icon: "clinic",
        name: "Healthcare",
        useCase: "Appointment scheduling, reminders and patient enquiries, deployed in private infrastructure.",
      },
      {
        icon: "retail",
        name: "E-commerce & retail",
        useCase: "Order status, returns and delivery changes over the phone, connected to your order systems.",
      },
      {
        icon: "government",
        name: "Government & public sector",
        useCase: "Citizen helplines and service enquiries, with on-premises deployment where it's required.",
      },
    ],
  },

  howWeWork: {
    id: "how",
    eyebrow: "How we work",
    title: "From architecture to production",
    lede: "Four stages, and you see it working on your own scenarios before anything goes live.",
    steps: [
      {
        title: "Discovery & architecture",
        body: "We map your call flows, systems and infrastructure, then design the stack and decide where it runs.",
        visual: {
          kind: "brief",
          title: "Architecture review",
          slot: "Call flows · systems · infrastructure",
          confirm: "Architecture agreed",
        },
      },
      {
        title: "Proof of concept",
        body: "A working agent on your use case, tested against real call scenarios before anything is rolled out.",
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
        body: "We deploy to the cloud, your private cloud or your own servers, and connect telephony, contact-centre and CRM systems.",
        visual: {
          kind: "connect",
          center: "Voice agent",
          tools: [
            { name: "SIP trunk", icon: "sip" },
            { name: "Contact centre", icon: "headset" },
            { name: "CRM", icon: "crm" },
          ],
        },
      },
      {
        title: "Managed operations & tuning",
        body: "We monitor live calls and keep tuning models, prompts and call flows as your traffic changes.",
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

  why: {
    id: "why",
    eyebrow: "Why LeapsDev",
    title: "One engineering team for the whole voice stack",
    items: [
      {
        icon: "network",
        title: "Full voice stack under one roof",
        body: "Transport, speech, language models and telephony are built by one team, so there's no gap between vendors when something needs fixing.",
        visual: {
          kind: "team",
          center: "LeapsDev",
          roles: [
            { label: "Real-time", icon: "realtime" },
            { label: "Speech", icon: "stt" },
            { label: "LLM", icon: "llm" },
            { label: "Telephony", icon: "telephony" },
          ],
        },
      },
      {
        icon: "models",
        title: "Model-level engineering, not just API glue",
        body: "We train, fine-tune and host speech and language models instead of only wiring third-party APIs together.",
        visual: {
          kind: "tools",
          tools: ["Custom STT", "TTS fine-tuning", "Noise cancellation", "LLM fine-tuning", "Model hosting"],
        },
      },
      {
        icon: "server",
        title: "On-prem and private deployments",
        body: "Cloud, private cloud or your own servers, including air-gapped setups for regulated industries.",
        visual: {
          kind: "ownership",
          tree: [
            { name: "your-infrastructure/", depth: 0 },
            { name: "models/", depth: 1 },
            { name: "pipelines/", depth: 1 },
            { name: "call-data/", depth: 1 },
          ],
          badge: "Stays on your servers",
        },
      },
      {
        icon: "migration",
        title: "Migrations without downtime",
        body: "We move live voice agents between platforms and media servers while calls keep flowing.",
        visual: { kind: "migration", from: "Current platform", to: "New stack", status: "Calls live throughout" },
      },
      {
        icon: "sparkles",
        title: "Our own products and infrastructure",
        body: "Opsode, LeapsDev Inference and LeapsDev Models run on the same stack we build for clients.",
        visual: {
          kind: "status",
          rows: [
            { label: "Opsode", status: "Private beta" },
            { label: "LeapsDev Inference", status: "Coming soon" },
            { label: "LeapsDev Models", status: "Coming soon" },
          ],
        },
      },
      {
        icon: "support",
        title: "Long-term operations and support",
        body: "We stay after launch: monitoring live calls, tuning models and flows, and supporting your team.",
        visual: {
          kind: "status",
          rows: [
            { label: "Monitoring", status: "Active" },
            { label: "Tuning", status: "Active" },
            { label: "Support", status: "Active" },
          ],
        },
      },
    ],
  },

  testimonials: {
    id: "testimonials",
    eyebrow: "Client stories",
    title: "What our clients say",
    // Hidden until verified client quotes are available (owner decision).
    items: [],
  },

  faq: {
    id: "faq",
    eyebrow: "FAQ",
    title: "Questions enterprise teams ask us",
    items: [
      {
        question: "What does LeapsDev do?",
        answer:
          "We engineer voice AI end to end: real-time transport, noise cancellation, speech-to-text, LLMs, text-to-speech and the telephony around them. We build custom and on-premises voice systems for enterprises, and we build our own products and models.",
      },
      {
        question: "Do you build custom or sell products?",
        answer:
          "Both. Our engineers build custom voice systems around your use case, and we run our own products: Opsode is in private beta, and LeapsDev Inference and LeapsDev Models are coming soon.",
      },
      {
        question: "Can you deploy on-premises?",
        answer:
          "Yes. The stack can run in our cloud, in your private cloud or on your own servers, including air-gapped setups for regulated industries. Your audio, transcripts and call data stay in your infrastructure.",
      },
      {
        question: "Can you fine-tune STT/TTS or LLMs for our data?",
        answer:
          "Yes. We build custom speech-to-text, fine-tune text-to-speech voices and LLMs, train noise-cancellation models, and host them where you need them to run.",
      },
      {
        question: "Can you migrate us from our current voice platform?",
        answer:
          "Yes. We move voice agents between voice and AI platforms and media servers, running the old and new setups side by side so calls keep flowing without downtime.",
      },
      {
        question: "What is Opsode?",
        answer:
          "Opsode is our voice AI infrastructure for teams running production agents. Bring your own STT, TTS, LLM and SIP providers, build with the no-code builder or the REST API, and run it in the cloud or on-prem. It's in private beta; you can try the live demo at opsode.com.",
      },
      {
        question: "How does a project start?",
        answer:
          "With a discovery and architecture session. We map your call flows, systems and infrastructure, then build a proof of concept before the production rollout. Most projects start within 48 hours of the discovery call.",
      },
      {
        question: "Do you provide ongoing support?",
        answer:
          "Yes. After rollout we run managed operations: monitoring live calls, tuning models and call flows, and long-term support for your team.",
      },
    ],
    help: {
      title: "Still have questions?",
      body: "Talk to an engineer about your use case, your stack and where it needs to run.",
      cta: { label: "Talk to an engineer", href: "#contact", variant: "secondary" },
    },
  },

  contact: {
    id: "contact",
    eyebrow: "Contact",
    title: "Building something serious with voice AI? Talk to our engineers.",
    lede: "Tell us what you're building, what it needs to connect to and where it has to run. We'll reply within 24 hours.",
    channelsTitle: "Talk to us",
    hoursTitle: "Hours",
    officesTitle: "Offices",
    emailLabel: "Email",
    form: {
      fields: [
        { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
        { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
        { name: "phone", label: "Phone", type: "tel", required: false, autoComplete: "tel" },
        { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization" },
        { name: "projectType", label: "What do you need?", type: "select", required: true },
        {
          name: "details",
          label: "Project details",
          type: "textarea",
          required: true,
          placeholder: "What are you building? Include your current stack and where it needs to run.",
        },
      ],
      projectTypes: [
        "Custom voice AI agent",
        "Speech or model engineering",
        "Real-time engineering",
        "Voice platform migration",
        "On-prem or private deployment",
        "Telephony or contact-centre integration",
        "Opsode",
        "LeapsDev Inference or Models (early access)",
        "Not sure yet",
      ],
      selectPlaceholder: "Choose one",
      requiredHint: "Required",
      endpoint: "https://api.web3forms.com/submit",
      subject: "New website enquiry — {name}",
      submitLabel: "Send message",
      sendingLabel: "Sending…",
      successMessage: "Thanks, {name}. We'll reply within 24 hours.",
      errorMessage: "Your message couldn't be sent. Check your connection and try again, or message us on WhatsApp.",
      notConfiguredMessage: "This form isn't connected yet, so your message wasn't sent. Message us on WhatsApp instead.",
      whatsappFallback: { label: "Chat with us on WhatsApp", href: waHref(site.whatsapp.digits), external: true },
      whatsappAlt: { prompt: "Prefer WhatsApp?", label: "Chat with us", href: waHref(site.whatsapp.digits), external: true },
      errors: {
        required: "Fill in this field.",
        email: "Enter an email address like name@company.com.",
        phone: "Enter a phone number with digits only, spaces or +.",
        summary: "Check the highlighted fields.",
      },
    },
  },

  footer: {
    blurb:
      "Frontier voice AI, engineered end to end. Custom and on-premises voice systems for enterprises, and our own products and models.",
    socialsLabel: "Reach LeapsDev",
    socials: [
      { label: "WhatsApp", href: waHref(site.whatsapp.digits), external: true, icon: "whatsapp" },
      { label: "Email", href: mailHref(site.email), icon: "email" },
    ],
    columns: [
      {
        title: "Services",
        links: [
          { label: "Custom voice AI agents", href: "#service-agents" },
          { label: "Speech & model engineering", href: "#service-models" },
          { label: "Real-time engineering", href: "#service-realtime" },
          { label: "Voice platform migrations", href: "#service-migrations" },
          { label: "On-prem & private deployments", href: "#service-on-prem" },
          { label: "Telephony & contact-centre integration", href: "#service-telephony" },
        ],
      },
      {
        title: "Products",
        links: [
          { label: "Opsode", href: "#product-opsode" },
          { label: "LeapsDev Inference", href: "#product-inference" },
          { label: "LeapsDev Models", href: "#product-models" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "#why" },
          { label: "How we work", href: "#how" },
          { label: "Industries", href: "#industries" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      {
        title: "Contact",
        links: [
          ...site.phones.map((p) => ({ label: `${p.label} ${p.display}`, href: telHref(p.e164) })),
          { label: `WhatsApp ${site.whatsapp.display}`, href: waHref(site.whatsapp.digits), external: true },
          { label: site.email, href: mailHref(site.email) },
        ],
      },
    ],
    copyright: "© 2026 LeapsDev.com (Pvt) Ltd.",
    legal: [], // Privacy / Terms come back when those pages exist
  },
};
