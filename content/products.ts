import type { Product, ProductsCopy } from "./types";

/* Products (BRIEF §2). Names are working names and live only in this file: other content calls
   productName(slug). Slugs describe the function, so a rename never changes a URL. Opsode is in
   private beta; the rest are coming soon and their pages describe what is planned, nothing more:
   no dashboards, metrics or customers. No model products. */

export const productsCopy: ProductsCopy = {
  statusLabel: { "private-beta": "Private beta", "coming-soon": "Coming soon" },
  capabilitiesTitle: { "private-beta": "What it does", "coming-soon": "What it will do" },
  audienceTitle: "Who it's for",
  waitlistTitle: "Join the waitlist",
  viewLabel: "View product",
  breadcrumb: "Products",
  plannedNote: "{name} is in development. This page describes what we plan to ship; details may change before launch.",
  servicesTitle: "How it relates to our services",
  faqTitle: "Questions about it",
  comingSoonCtas: [
    { label: "Join the waitlist", href: "#waitlist", variant: "primary" },
    { label: "Talk to an engineer", href: "/contact", variant: "secondary" },
  ],
  waitlist: {
    title: "Be first when it opens.",
    body: "Leave your details and what you'd use it for. We'll email you when early access starts, and nothing else.",
  },
  betaClosing: {
    title: "Run your next voice agent on {name}.",
    body: "Request early access, or try the demo first.",
  },
};

export const products: Product[] = [
  {
    slug: "opsode",
    name: "Opsode",
    status: "private-beta",
    line: "Voice AI agent platform. Bring your own providers.",
    summary:
      "A voice AI agent platform to build, train and deploy agents. Bring your own STT, TTS, LLM and SIP providers, work in the no-code builder or the REST API, and run it in the cloud or on-prem.",
    capabilities: [
      { title: "Bring your own providers", body: "Use the STT, TTS, LLM and SIP providers you already have contracts with." },
      { title: "Builder or API", body: "Design agents in the no-code builder, or create and run them from your own code through the REST API." },
      { title: "Train on your calls", body: "Refine prompts, tools and flows from how real calls go, then redeploy." },
      { title: "Cloud or on-prem", body: "Run agents in the cloud, or on your own infrastructure when calls can't leave your network." },
    ],
    flow: {
      title: "From idea to live agent in one place.",
      body: "How an agent goes from first draft to answering calls.",
      nodes: [
        { label: "Connect providers", detail: "Your STT, LLM, TTS, SIP" },
        { label: "Build", detail: "No-code builder or API" },
        { label: "Train", detail: "Refine from test calls" },
        { label: "Deploy", detail: "Cloud or on-prem" },
        { label: "Take calls", detail: "Inbound and outbound" },
      ],
    },
    audience: [
      { title: "Teams running agents in production", body: "One platform for every agent, on your own providers.", photo: "integrations" },
      { title: "Contact centers and BPOs", body: "Agents that work next to advisors, in the cloud or on-prem.", photo: "call-centers" },
      { title: "Developers building on voice", body: "Create and run agents from your own code through the REST API.", photo: "advisory" },
    ],
    servicesNote:
      "Opsode is built on the same stack as our engineering work. When an agent needs custom integrations, tuning or an on-premises install, our services team does it on the platform.",
    services: ["custom-voice-agents", "platform-migration", "on-premises"],
    faq: [
      { q: "What does private beta mean?", a: "The platform is in use and we're onboarding teams in stages. Request early access and we'll get in touch." },
      { q: "Do we need our own provider accounts?", a: "It's built for bring-your-own providers: you connect the STT, TTS, LLM and SIP accounts you already have." },
      { q: "Can developers use it without the builder?", a: "Yes. Agents can be created and run through the REST API." },
      { q: "Can it run on our own servers?", a: "Yes. It runs in the cloud or on-prem." },
      { q: "Where do we sign up?", a: "At opsode.com. There's also a demo you can try first." },
    ],
    ctas: [
      { label: "Request early access", href: "https://www.opsode.com", external: true, variant: "primary" },
      { label: "Try the demo", href: "https://www.opsode.com/demo", external: true, variant: "secondary" },
    ],
    // Set to { src: "/images/opsode.png", alt: "…", width, height } once the real product screenshot is in
    // place: it then replaces the agent-builder mockup in the tilted frames.
    screenshot: undefined,
    frameLabel: "opsode.com",
    icon: "agents",
    mockup: {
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
        "Opsode, in private beta: build, train and deploy voice agents on your own STT, TTS, LLM and SIP providers, with a no-code builder or REST API, cloud or on-prem.",
    },
  },
  {
    slug: "on-prem",
    name: "LeapsDev On-Prem",
    status: "coming-soon",
    line: "On-premises voice AI dashboard for call centers and banks.",
    summary:
      "A voice AI dashboard and module that will run inside your own data center, for call centers, BPOs, agencies, banks and insurers that can't send calls to the cloud.",
    visual: "rack",
    capabilities: [
      { title: "Runs on your servers", body: "Agents, call data and the dashboard itself will stay inside your network." },
      { title: "One dashboard", body: "Run and watch your voice agents from a single screen." },
      { title: "Made for regulated teams", body: "Designed around the access and data rules of banks, insurers and BPOs." },
      { title: "Fits your telephony", body: "Planned to connect to the PBX, dialer and SIP trunks you already run." },
    ],
    flow: {
      title: "Planned: every part inside your walls.",
      body: "How it is designed to sit in your data center.",
      nodes: [
        { label: "Your phone system", detail: "PBX, dialer, SIP" },
        { label: "On-prem module", detail: "On your servers" },
        { label: "Voice agents", detail: "Self-hosted models" },
        { label: "Dashboard", detail: "Run and watch agents" },
        { label: "Your storage", detail: "Recordings stay in" },
      ],
    },
    audience: [
      { title: "Call centers and BPOs", body: "Voice agents on the floor's own infrastructure.", photo: "call-centers" },
      { title: "Banks", body: "Card and account calls handled inside the bank.", photo: "banking" },
      { title: "Insurers and agencies", body: "Claims and client calls kept on your servers.", photo: "insurance" },
    ],
    servicesNote:
      "Until it ships, our on-premises services deliver the same result as a project: the full stack installed and run on your hardware.",
    services: ["on-premises", "private-cloud", "managed-operations"],
    faq: [
      { q: "When will it be available?", a: "We haven't set a date. Join the waitlist and we'll email you when early access opens." },
      { q: "Can we get on-premises voice AI before then?", a: "Yes, as a service. Our on-premises deployment work installs the full stack on your servers today." },
      { q: "Will it need internet access?", a: "It's being designed to run without calling out, for teams that need air-gapped setups." },
      { q: "Who is it for?", a: "Call centers, BPOs, agencies, banks and insurers whose calls can't go to the cloud." },
    ],
    ctas: [],
    icon: "server",
    seo: {
      title: "LeapsDev On-Prem | On-premises voice AI dashboard | LeapsDev",
      description:
        "LeapsDev On-Prem, coming soon: an on-premises voice AI dashboard and module for call centers, BPOs, agencies, banks and insurers. Join the waitlist.",
    },
  },
  {
    slug: "observability",
    name: "LeapsDev Observe",
    status: "coming-soon",
    line: "Testing, monitoring and post-call analysis for voice agents.",
    summary:
      "One place to test voice agents before launch and watch them after it: load and behavior testing, monitoring, debugging, evaluation, compliance management and post-call analysis.",
    visual: "pulse",
    capabilities: [
      { title: "Load and behavior testing", body: "Run scripted calls at volume and see how agents hold up." },
      { title: "Monitoring and debugging", body: "Follow live calls and trace a failed call back to the layer that broke it." },
      { title: "Evaluation", body: "Score agents against the outcomes your calls have to reach." },
      { title: "Compliance management", body: "Check calls against your scripts and disclosure rules." },
      { title: "Post-call analysis", body: "Summaries, outcomes and trends from every finished call." },
    ],
    flow: {
      title: "Planned: test, watch, explain, improve.",
      body: "How it is designed to follow an agent through its life.",
      nodes: [
        { label: "Test", detail: "Load and behavior runs" },
        { label: "Launch", detail: "Agent goes live" },
        { label: "Monitor", detail: "Live calls followed" },
        { label: "Debug", detail: "Failures traced" },
        { label: "Analyze", detail: "Outcomes and trends" },
      ],
    },
    audience: [
      { title: "Teams with agents in production", body: "See what your agents do on every call.", photo: "operate" },
      { title: "QA and operations teams", body: "Test suites and compliance checks in one place.", photo: "advisory" },
      { title: "Contact centers", body: "Agent quality watched alongside advisor quality.", photo: "call-centers" },
    ],
    servicesNote:
      "Our testing and operations services do this work by hand today; the product is planned to put the same checks in your team's hands.",
    services: ["agent-testing", "load-quality-testing", "call-analytics-data"],
    faq: [
      { q: "When will it be available?", a: "We haven't set a date. Join the waitlist and we'll email you when early access opens." },
      { q: "Will it work with agents built elsewhere?", a: "That's the plan: it's being designed to test and monitor voice agents whatever they're built on." },
      { q: "Can we get this kind of testing now?", a: "Yes. Our agent testing and load testing services run the same checks as a project." },
      { q: "Will it cover compliance?", a: "Compliance management is one of the planned parts: checking calls against your scripts and disclosure rules." },
    ],
    ctas: [],
    icon: "observe",
    seo: {
      title: "LeapsDev Observe | Voice agent testing and monitoring | LeapsDev",
      description:
        "LeapsDev Observe, coming soon: load and behavior testing, monitoring, debugging, evaluation, compliance management and post-call analysis for voice agents.",
    },
  },
  {
    slug: "white-label",
    name: "LeapsDev White-label",
    status: "coming-soon",
    line: "A voice AI platform agencies resell under their own brand.",
    summary: "A voice AI platform your agency will sell as its own: your brand, your clients, our stack underneath.",
    visual: "layers",
    capabilities: [
      { title: "Your brand", body: "Your clients will see your agency on the platform, not ours." },
      { title: "Your clients", body: "Set up and manage voice agents for each client from one account." },
      { title: "Our stack", body: "Telephony, speech and language layers run by LeapsDev behind your brand." },
      { title: "Separate client spaces", body: "Each client's agents, numbers and call data kept apart." },
    ],
    flow: {
      title: "Planned: you sell it, we run the stack.",
      body: "How it is designed to sit between your agency and your clients.",
      nodes: [
        { label: "Your brand", detail: "Logo, domain, pricing" },
        { label: "Your clients", detail: "One space each" },
        { label: "Their agents", detail: "Set up by your team" },
        { label: "Our stack", detail: "Telephony to voice" },
        { label: "Their callers", detail: "Served under your name" },
      ],
    },
    audience: [
      { title: "Agencies", body: "Add voice agents to what you sell clients.", photo: "agencies" },
      { title: "Consultancies", body: "Deliver voice AI projects on a platform with your name on it.", photo: "advisory" },
      { title: "Resellers", body: "Offer voice AI without building a platform.", photo: "integrations" },
    ],
    servicesNote:
      "Agencies can already build and run client agents with us as a service; the product is planned to let you do it yourself, under your brand.",
    services: ["custom-voice-agents", "agent-testing", "managed-operations"],
    faq: [
      { q: "When will it be available?", a: "We haven't set a date. Join the waitlist and we'll email you when early access opens." },
      { q: "Will our clients see LeapsDev?", a: "No. The plan is for clients to see your brand only." },
      { q: "Can we sell voice agents to clients now?", a: "Yes. Our services team builds and runs client agents for agencies today." },
      { q: "Who supports the platform?", a: "LeapsDev will run the stack underneath; your agency stays the face to your clients." },
    ],
    ctas: [],
    icon: "agency",
    seo: {
      title: "LeapsDev White-label | Voice AI platform for agencies | LeapsDev",
      description:
        "LeapsDev White-label, coming soon: a voice AI platform agencies resell under their own brand, with LeapsDev's stack underneath. Join the waitlist.",
    },
  },
  {
    slug: "inference",
    name: "LeapsDev Inference",
    status: "coming-soon",
    line: "One API for STT, TTS, LLM, VAD, noise cancellation and WebRTC.",
    summary:
      "One place for every layer of a voice agent: speech-to-text, text-to-speech, LLM, voice activity detection, noise cancellation and WebRTC, behind a single API.",
    visual: "pipeline",
    capabilities: [
      { title: "One API, every layer", body: "STT, TTS, LLM, VAD, noise cancellation and WebRTC behind a single interface." },
      { title: "Built for real time", body: "Streaming in and out, for live calls rather than batch jobs." },
      { title: "One integration", body: "One integration to maintain instead of one per provider." },
      { title: "One bill", body: "Every layer metered in one place instead of several invoices." },
    ],
    flow: {
      title: "Planned: one call in, every layer handled.",
      body: "How a single session is designed to cover a whole voice turn.",
      nodes: [
        { label: "WebRTC in", detail: "Caller audio" },
        { label: "VAD + denoise", detail: "Clean speech only" },
        { label: "STT", detail: "Streaming text" },
        { label: "LLM", detail: "Your prompt and tools" },
        { label: "TTS out", detail: "Streaming voice" },
      ],
    },
    audience: [
      { title: "Developers building agents", body: "Every layer from one API key.", photo: "integrations" },
      { title: "Platforms adding voice", body: "Voice features without stitching providers together.", photo: "real-time" },
      { title: "Teams replacing several providers", body: "One integration and one bill instead of many.", photo: "operate" },
    ],
    servicesNote:
      "Until it ships, our pipeline and real-time engineering services assemble the same layers for you, on providers you choose.",
    services: ["voice-pipelines", "webrtc", "noise-cancellation"],
    faq: [
      { q: "When will it be available?", a: "We haven't set a date. Join the waitlist and we'll email you when early access opens." },
      { q: "Will it include its own models?", a: "No. It's planned as one interface to speech, language and real-time layers, not a model of our own." },
      { q: "Can we get a single pipeline now?", a: "Yes. Our voice pipeline service builds one for you on the providers you choose." },
      { q: "Will it support real-time calls?", a: "Yes, that's the point: streaming in and out, built for live calls." },
    ],
    ctas: [],
    icon: "api",
    seo: {
      title: "LeapsDev Inference | One API for voice AI | LeapsDev",
      description:
        "LeapsDev Inference, coming soon: one API for STT, TTS, LLM, VAD, noise cancellation and WebRTC, built for real-time voice. Join the waitlist.",
    },
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

/** A product's current (working) name. Other content calls this instead of writing the name, so a rename only touches this file. */
export const productName = (slug: string) => productBySlug(slug)?.name ?? slug;

/** "A, B, C and D": the names of the given products. */
export const productNames = (list: Product[]) =>
  list.map((x) => x.name).reduce((acc, n, i, all) => (i === 0 ? n : `${acc}${i === all.length - 1 ? " and " : ", "}${n}`), "");
