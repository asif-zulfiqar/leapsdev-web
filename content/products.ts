import type { Product, ProductsCopy } from "./types";

/* Products (BRIEF §2). Names are working names and live only in this file: other content calls
   productName(slug). Slugs describe the function, so a rename never changes a URL.
   Opsode is in private beta. The rest are coming soon: their pages describe what is planned, in the
   future tense, with no dashboards, metrics or customers. Sample calls are labelled as samples.
   Copy rules: two-part headlines, one benefit line to "you", sentences under 20 words. */

export const productsCopy: ProductsCopy = {
  statusLabel: { "private-beta": "Private beta", "coming-soon": "Coming soon" },
  waitlistTitle: "Join the waitlist",
  viewLabel: "View product",
  breadcrumb: "Products",
  sampleLabel: "Sample call",
  speakers: { caller: "Caller", agent: "Agent" },
  comingSoonCtas: [
    { label: "Join the waitlist", href: "#waitlist", variant: "primary" },
    { label: "Talk to an engineer", href: "/contact", variant: "secondary" },
  ],
  earlyAccess: {
    title: "Request early access",
    body: "We onboard teams in stages. Tell us what your agents will do.",
  },
};

export const products: Product[] = [
  /* ---------------------------------------------------------------- Opsode */
  {
    slug: "opsode",
    name: "Opsode",
    status: "private-beta",
    line: "Voice AI agent platform. Bring your own providers.",
    headline: "Voice agents on your own stack. Built and run in one place.",
    summary: "You bring the STT, LLM, TTS and SIP accounts. Opsode runs the calls.",
    capabilities: [
      { title: "Bring your own providers", body: "Use the STT, TTS, LLM, storage and SIP accounts you already pay for." },
      { title: "Builder or API", body: "Design agents without code, or create and run them from your own code." },
      { title: "Every call, kept running", body: "Orchestration, retries and multi-region failover, handled for you." },
      { title: "Cloud or on-prem", body: "Run in the cloud, or on your servers when calls can't leave." },
    ],
    faq: [
      { q: "What does private beta mean?", a: "The platform is in use, and we're onboarding teams in stages. Request early access and we'll get in touch." },
      { q: "Do we need our own provider accounts?", a: "Yes. You connect your own STT, TTS, LLM, storage and SIP accounts." },
      { q: "Can developers skip the builder?", a: "Yes. Agents can be created and run through the REST API." },
      { q: "How is Opsode priced?", a: "Per minute: $0.04 on Standard BYOC and $0.02 on Enterprise. Your providers bill you directly." },
      { q: "Which phone numbers can we use?", a: "Any SIP trunk, or a Twilio number. Calls work inbound and outbound." },
      { q: "Can it run on our own servers?", a: "Yes. On-premises deployment is part of the Enterprise plan." },
      { q: "Can we try it first?", a: "Yes. There's a live demo at opsode.com, and the early-access form is on this page." },
    ],
    ctas: [
      { label: "Try the live demo", href: "https://www.opsode.com/demo", external: true, variant: "secondary" },
      { label: "Visit opsode.com", href: "https://www.opsode.com", external: true, variant: "link" },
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
        "Opsode, in private beta: build, deploy and monitor voice agents on your own STT, LLM, TTS and SIP, with contact center features, in the cloud or on-prem.",
    },
  },

  /* ----------------------------------------------------------------- On-Prem */
  {
    slug: "on-prem",
    name: "LeapsDev On-Prem",
    status: "coming-soon",
    line: "On-premises voice AI dashboard for call centers and banks.",
    headline: "Voice AI inside your walls. Every layer on your servers.",
    summary: "You'll run agents, models and the dashboard on hardware you control.",
    faq: [
      { q: "When will it be available?", a: "We haven't set a date. Join the waitlist and we'll email you when early access opens." },
      { q: "Can we run voice AI on-premises before then?", a: "Yes, as a service. Our on-premises team installs the full stack on your servers today." },
      { q: "Will it need internet access?", a: "No. It's being designed to run air-gapped, for sites that need it." },
      { q: "Which models will it run?", a: "Speech and language models you choose, hosted on your hardware. We don't sell models of our own." },
      { q: "Who is it for?", a: "Call centers, BPOs, agencies, banks and insurers whose calls can't go to the cloud." },
    ],
    ctas: [],
    icon: "server",
    seo: {
      title: "LeapsDev On-Prem | On-premises voice AI | LeapsDev",
      description:
        "LeapsDev On-Prem, coming soon: voice agents, self-hosted models and a dashboard on your own servers, for call centers, BPOs, banks and insurers. Join the waitlist.",
    },
  },

  /* ----------------------------------------------------------------- Observe */
  {
    slug: "observability",
    name: "LeapsDev Observe",
    status: "coming-soon",
    line: "Testing, monitoring and post-call analysis for voice agents.",
    headline: "Test voice agents before callers do. Then watch every call after.",
    summary: "You'll simulate, monitor, score and debug your agents in one place.",
    faq: [
      { q: "When will it be available?", a: "We haven't set a date. Join the waitlist and we'll email you when early access opens." },
      { q: "Will it work with agents built elsewhere?", a: "That's the plan: agents on Opsode, LiveKit, Pipecat or your own code." },
      { q: "Can we get this kind of testing now?", a: "Yes. Our agent testing and load testing services run the same checks as a project." },
      { q: "Will it cover compliance?", a: "Yes. Calls will be checked against your scripts and disclosure rules." },
      { q: "What happens to a failed call?", a: "You'll find the layer that broke, then save the call as a test for next time." },
    ],
    ctas: [],
    icon: "observe",
    seo: {
      title: "LeapsDev Observe | Voice agent testing and monitoring | LeapsDev",
      description:
        "LeapsDev Observe, coming soon: simulate callers, monitor and score live calls, check compliance and trace failed calls to the layer that broke.",
    },
  },

  /* ------------------------------------------------------------- White-label */
  {
    slug: "white-label",
    name: "LeapsDev White-label",
    status: "coming-soon",
    line: "A voice AI platform agencies resell under their own brand.",
    headline: "Your voice AI platform. Built on ours.",
    summary: "You'll sell voice agents under your brand, on your domain, at your prices.",
    faq: [
      { q: "When will it be available?", a: "We haven't set a date. Join the waitlist and we'll email you when early access opens." },
      { q: "Will our clients see LeapsDev?", a: "No. The plan is for clients to see your brand and your domain only." },
      { q: "Can we set our own prices?", a: "Yes. You'll set prices per client and bill them directly." },
      { q: "Can we sell voice agents to clients now?", a: "Yes. Our services team builds and runs client agents for agencies today." },
      { q: "Who supports the platform?", a: "LeapsDev will run the stack underneath; you stay the face to your clients." },
    ],
    ctas: [],
    icon: "agency",
    seo: {
      title: "LeapsDev White-label | Voice AI platform for agencies | LeapsDev",
      description:
        "LeapsDev White-label, coming soon: resell voice agents under your brand and domain, with a workspace and your own prices per client. Join the waitlist.",
    },
  },

  /* --------------------------------------------------------------- Inference */
  {
    slug: "inference",
    name: "LeapsDev Inference",
    status: "coming-soon",
    line: "One API for STT, TTS, LLM, VAD, noise cancellation and WebRTC.",
    headline: "One API for the whole voice stack. Not six integrations.",
    summary: "You'll get STT, TTS, LLM, VAD, noise cancellation and WebRTC behind one key.",
    faq: [
      { q: "When will it be available?", a: "We haven't set a date. Join the waitlist and we'll email you when early access opens." },
      { q: "Will it include models of your own?", a: "No. It's one interface to speech, language and real-time layers, not our own model." },
      { q: "Can we get a single pipeline now?", a: "Yes. Our voice pipeline service builds one for you, on the providers you choose." },
      { q: "Will it support real-time calls?", a: "Yes. Streaming in and out, built for live calls rather than batch jobs." },
      { q: "What happens when a provider fails?", a: "You'll set a backup per layer, and traffic moves to it." },
    ],
    ctas: [],
    icon: "api",
    seo: {
      title: "LeapsDev Inference | One API for voice AI | LeapsDev",
      description:
        "LeapsDev Inference, coming soon: one API for STT, TTS, LLM, VAD, noise cancellation and WebRTC, with a model catalog, routing and failover.",
    },
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

/** A product's current (working) name. Other content calls this instead of writing the name, so a rename only touches this file. */
export const productName = (slug: string) => productBySlug(slug)?.name ?? slug;

/** "A, B, C and D": the names of the given products. */
export const productNames = (list: Product[]) =>
  list.map((x) => x.name).reduce((acc, n, i, all) => (i === 0 ? n : `${acc}${i === all.length - 1 ? " and " : ", "}${n}`), "");
