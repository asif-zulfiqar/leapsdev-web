import type { Product, ProductsCopy } from "./types";

/* Products (BRIEF §2). Opsode is in private beta; the rest are coming soon. No model products. */

export const productsCopy: ProductsCopy = {
  statusLabel: { "private-beta": "Private beta", "coming-soon": "Coming soon" },
  capabilitiesTitle: { "private-beta": "What it does", "coming-soon": "What it will do" },
  audienceTitle: "Who it's for",
  waitlistTitle: "Join the waitlist",
  viewLabel: "View product",
};

export const products: Product[] = [
  {
    slug: "opsode",
    name: "Opsode",
    status: "private-beta",
    line: "Voice AI agent platform. Bring your own providers.",
    summary:
      "A voice AI agent platform. Bring your own STT, TTS, LLM and SIP providers, build with the no-code builder or the REST API, and run it in the cloud or on-prem.",
    capabilities: [
      {
        title: "Bring your own providers",
        body: "Use the STT, TTS, LLM and SIP providers you already have contracts with.",
      },
      {
        title: "Builder or API",
        body: "Design agents in the no-code builder, or create and run them from your own code through the REST API.",
      },
      {
        title: "Cloud or on-prem",
        body: "Run agents in the cloud, or on your own infrastructure when calls can't leave your network.",
      },
    ],
    audience: ["Teams running voice agents in production", "Contact centers and BPOs", "Developers building on voice"],
    ctas: [
      { label: "Request early access", href: "https://www.opsode.com", external: true, variant: "primary" },
      { label: "Try the demo", href: "https://www.opsode.com/demo", external: true, variant: "secondary" },
    ],
    // Set to { src: "/images/opsode.png", alt: "…", width, height } once the real product screenshot is in
    // place: it then replaces the mockup in the products bento.
    screenshot: undefined,
    frameLabel: "opsode.com",
    icon: "agents",
    mockup: {
      kind: "builder",
      title: "Agent providers",
      providers: [
        { layer: "Speech-to-text", value: "Your provider" },
        { layer: "LLM", value: "Your provider" },
        { layer: "Text-to-speech", value: "Your provider" },
        { layer: "SIP", value: "Your trunk" },
      ],
      modes: ["No-code builder", "REST API"],
      deploy: ["Cloud", "On-prem"],
    },
    seo: {
      title: "Opsode | Voice AI agent platform | LeapsDev",
      description:
        "Opsode is a voice AI agent platform in private beta: bring your own STT, TTS, LLM and SIP providers, use the no-code builder or REST API, run in the cloud or on-prem.",
    },
  },
  {
    slug: "on-prem",
    name: "LeapsDev On-Prem",
    status: "coming-soon",
    line: "On-premises voice AI dashboard for call centers and banks.",
    summary:
      "A voice AI dashboard that runs inside your own data center, for call centers, BPOs, banks and insurers that can't send calls to the cloud.",
    capabilities: [
      { title: "Runs on your servers", body: "Agents, call data and the dashboard itself stay inside your network." },
      { title: "One dashboard", body: "Run and watch your voice agents from a single screen." },
      { title: "Made for regulated teams", body: "Designed around the access and data rules of banks, insurers and BPOs." },
    ],
    audience: ["Call centers and BPOs", "Banks", "Insurance companies"],
    ctas: [],
    icon: "server",
    mockup: {
      kind: "dashboard",
      title: "Voice agents",
      location: "Your data center",
      rows: [
        { name: "Card services · Inbound", status: "Running" },
        { name: "Collections · Outbound", status: "Running" },
        { name: "Claims intake · Inbound", status: "Paused" },
      ],
    },
    seo: {
      title: "LeapsDev On-Prem | On-premises voice AI dashboard | LeapsDev",
      description:
        "LeapsDev On-Prem, coming soon: an on-premises voice AI dashboard for call centers, BPOs, banks and insurers. Join the waitlist.",
    },
  },
  {
    slug: "observability",
    name: "LeapsDev Observe",
    status: "coming-soon",
    line: "Testing, monitoring and post-call analysis for voice agents.",
    summary:
      "Test voice agents before launch and watch them after it: load and behavior testing, monitoring, debugging, evaluation, compliance checks and post-call analysis.",
    capabilities: [
      { title: "Load and behavior testing", body: "Run scripted calls at volume and see how agents hold up." },
      { title: "Monitoring and debugging", body: "Follow live calls and trace a failed call back to the layer that broke it." },
      { title: "Evaluation", body: "Score agents against the outcomes your calls have to reach." },
      { title: "Compliance checks", body: "Check calls against your scripts and disclosure rules." },
      { title: "Post-call analysis", body: "Summaries, outcomes and trends from every finished call." },
    ],
    audience: ["Teams running voice agents in production", "QA and operations teams", "Contact centers"],
    ctas: [],
    icon: "observe",
    mockup: {
      kind: "qa",
      title: "Call QA",
      call: "Inbound · Card services",
      checks: [
        { label: "Caller verified before account details", pass: true },
        { label: "Required disclosure read", pass: true },
        { label: "Transfer offered when asked", pass: true },
        { label: "Response time within target", pass: false },
      ],
      verdict: "Flagged for review",
    },
    seo: {
      title: "LeapsDev Observe | Voice agent testing and monitoring | LeapsDev",
      description:
        "LeapsDev Observe, coming soon: load and behavior testing, monitoring, debugging, evaluation, compliance checks and post-call analysis for voice agents.",
    },
  },
  {
    slug: "white-label",
    name: "LeapsDev White-label",
    status: "coming-soon",
    line: "A voice AI platform agencies resell under their own brand.",
    summary: "A voice AI platform your agency sells as its own: your brand, your clients, our stack underneath.",
    capabilities: [
      { title: "Your brand", body: "Your clients see your agency on the platform, not ours." },
      { title: "Your clients", body: "Set up and manage voice agents for each client from one account." },
      { title: "Our stack", body: "Telephony, speech and language layers run by LeapsDev behind your brand." },
    ],
    audience: ["Agencies", "Consultancies", "Resellers"],
    ctas: [],
    icon: "agency",
    mockup: {
      kind: "brands",
      title: "Client workspaces",
      brands: ["Your agency", "Client workspace", "Client workspace"],
      poweredBy: "Runs on the LeapsDev stack",
    },
    seo: {
      title: "LeapsDev White-label | Voice AI platform for agencies | LeapsDev",
      description:
        "LeapsDev White-label, coming soon: a voice AI platform agencies resell under their own brand. Join the waitlist.",
    },
  },
  {
    slug: "inference",
    name: "LeapsDev Inference",
    status: "coming-soon",
    line: "One API for STT, TTS, LLM, VAD, noise cancellation and WebRTC.",
    summary:
      "One API for every layer of a voice agent: speech-to-text, text-to-speech, LLM, voice activity detection, noise cancellation and WebRTC.",
    capabilities: [
      { title: "One API, every layer", body: "STT, TTS, LLM, VAD, noise cancellation and WebRTC behind a single interface." },
      { title: "Built for real time", body: "Streaming in and out, for live calls rather than batch jobs." },
      { title: "One integration", body: "One integration to maintain instead of one per provider." },
    ],
    audience: ["Developers building voice agents", "Platforms adding voice", "Teams replacing several providers"],
    ctas: [],
    icon: "api",
    mockup: {
      kind: "connect",
      center: "One API",
      tools: [
        { name: "LLM", icon: "llm" },
        { name: "Speech-to-text", icon: "stt" },
        { name: "Text-to-speech", icon: "tts" },
        { name: "VAD + noise", icon: "noise" },
        { name: "WebRTC", icon: "transport" },
      ],
    },
    seo: {
      title: "LeapsDev Inference | One API for voice AI | LeapsDev",
      description:
        "LeapsDev Inference, coming soon: one API for STT, TTS, LLM, VAD, noise cancellation and WebRTC. Join the waitlist.",
    },
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
