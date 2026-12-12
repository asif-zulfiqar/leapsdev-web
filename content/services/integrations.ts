import type { Service } from "../types";

/* Voice Platform Integrations. Open-source frameworks are named; hosted platforms and competitors never are. */

export const integrations: Service[] = [
  {
    slug: "livekit-agents-development",
    group: "integrations",
    name: "LiveKit Agents development",
    line: "Voice agents built on the open-source LiveKit Agents framework.",
    summary:
      "Voice agents built on LiveKit Agents: the open-source framework for real-time agents, with your choice of speech and language providers.",
    visual: "pipeline",
    intro: [
      "LiveKit Agents is an open-source framework for building real-time voice agents on top of LiveKit. It handles turn-taking, streaming and plugins for speech and language providers.",
      "We build your agent on it, connect it to your telephony and tools, and deploy it on LiveKit Cloud or your own LiveKit servers.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts"],
    capabilities: [
      { title: "Agents on an open framework", body: "Code you own, on a framework you can host anywhere." },
      { title: "Provider plugins", body: "Your STT, TTS and LLM providers, swappable later." },
      { title: "Tools and actions", body: "Function calls into your systems during the call." },
      { title: "Phone and browser", body: "The same agent on SIP calls and in web or mobile apps." },
      { title: "Your deployment", body: "LiveKit Cloud or self-hosted LiveKit servers." },
    ],
    flow: {
      title: "An agent that joins the call as a participant.",
      body: "How a LiveKit agent connects callers, providers and your tools.",
      nodes: [
        { label: "Caller joins", detail: "SIP, web or app" },
        { label: "LiveKit room", detail: "Real-time media" },
        { label: "Agent worker", detail: "Your agent code" },
        { label: "Providers", detail: "STT, LLM, TTS plugins" },
        { label: "Your tools", detail: "Function calls" },
      ],
    },
    process: [
      { title: "Scope the agent", body: "Flows, tools and channels agreed with your team." },
      { title: "Pick providers", body: "STT, TTS and LLM plugins chosen and tested." },
      { title: "Build the worker", body: "Agent code, tools and turn-taking tuned for your calls." },
      { title: "Connect channels", body: "SIP trunks, web and app clients." },
      { title: "Deploy and scale", body: "Workers deployed, monitored and scaled with demand." },
    ],
    useCases: [
      { title: "In-app voice support", body: "Agents inside your web or mobile app.", photo: "integrations" },
      { title: "Phone agents on SIP", body: "The same agent answering your phone lines.", photo: "call-centers" },
      { title: "Self-hosted stacks", body: "Agents on your own LiveKit servers.", photo: "on-premises" },
      { title: "Agency builds", body: "Agents per client on one framework.", photo: "agencies" },
    ],
    faq: [
      { q: "What's the difference between this and LiveKit development?", a: "This service builds the agent itself. LiveKit development covers the LiveKit servers, SIP and scaling underneath it." },
      { q: "Do we have to use LiveKit Cloud?", a: "No. Agents can run against LiveKit Cloud or LiveKit servers you host yourself." },
      { q: "Can we change providers later?", a: "Yes. Providers are plugins, so switching is a configuration and testing job, not a rewrite." },
      { q: "Do we own the code?", a: "Yes. The agent code is yours." },
      { q: "Can it take phone calls?", a: "Yes, through LiveKit's SIP support connected to your trunks." },
      { q: "Can you take over an existing LiveKit agent?", a: "Yes. We review it, fix what's needed and carry on from there." },
    ],
    related: ["livekit", "voice-pipelines", "pipecat-development"],
    seo: {
      title: "LiveKit Agents development | LeapsDev",
      description:
        "Voice agents built on the open-source LiveKit Agents framework, connected to your telephony and tools, on LiveKit Cloud or self-hosted.",
    },
  },
  {
    slug: "pipecat-development",
    group: "integrations",
    name: "Pipecat development",
    line: "Voice agents built on the open-source Pipecat framework.",
    summary:
      "Voice agents built on Pipecat, the open-source Python framework for real-time voice pipelines, deployed where you choose.",
    visual: "pipeline",
    intro: [
      "Pipecat is an open-source Python framework for voice and conversational agents. It chains transport, speech, language and voice services into a real-time pipeline you control.",
      "We design the pipeline, build the agent and its tools, and deploy it on your infrastructure or a cloud of your choice.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts"],
    capabilities: [
      { title: "Pipelines you control", body: "Every stage visible and replaceable in Python." },
      { title: "Any provider", body: "Speech and language services chosen per stage." },
      { title: "Custom processors", body: "Your own logic between stages: filters, checks, routing." },
      { title: "Telephony and WebRTC", body: "Phone and browser transports on the same pipeline." },
      { title: "Deploy anywhere", body: "Containers on your cloud or servers." },
    ],
    flow: {
      title: "A pipeline where every stage is yours.",
      body: "The stages a Pipecat agent runs audio and text through on each turn.",
      nodes: [
        { label: "Transport", detail: "Phone or WebRTC in" },
        { label: "VAD + STT", detail: "Speech to text" },
        { label: "LLM + tools", detail: "Decide and act" },
        { label: "TTS", detail: "Text to speech" },
        { label: "Transport", detail: "Audio back out" },
      ],
    },
    process: [
      { title: "Design the pipeline", body: "Stages, providers and custom processors agreed." },
      { title: "Build the agent", body: "Flows, prompts and tools in Python." },
      { title: "Connect transports", body: "Phone and WebRTC channels wired in." },
      { title: "Test turn-taking", body: "Interruptions, silences and latency checked on real calls." },
      { title: "Deploy", body: "Containerized and deployed where you run services." },
    ],
    useCases: [
      { title: "Custom agent logic", body: "Pipelines with your own checks between stages.", photo: "integrations" },
      { title: "Self-hosted voice", body: "Every stage on infrastructure you control.", photo: "server-room" },
      { title: "Contact center agents", body: "Phone agents built on an open stack.", photo: "call-centers" },
      { title: "Prototypes to production", body: "Start small, keep the same code in production.", photo: "advisory" },
    ],
    faq: [
      { q: "Why Pipecat instead of a hosted platform?", a: "Full control of every stage and where it runs. The trade-off is that you own more of the engineering, which is where we come in." },
      { q: "Do we need Python developers?", a: "Not to start. We build and run it; your team can take it over later if you want." },
      { q: "Can it take phone calls?", a: "Yes, through telephony transports connected to your SIP trunks or phone provider." },
      { q: "Can it run on-premises?", a: "Yes, with self-hosted speech and language services for each stage." },
      { q: "Do we own the code?", a: "Yes." },
      { q: "Can you take over an existing Pipecat project?", a: "Yes. We review the pipeline and carry on from there." },
    ],
    related: ["voice-pipelines", "livekit-agents-development", "webrtc"],
    seo: {
      title: "Pipecat development | LeapsDev",
      description:
        "Voice agents built on the open-source Pipecat framework: pipelines you control, any provider, phone and WebRTC, deployed where you choose.",
    },
  },
  {
    slug: "hosted-platform-integration",
    group: "integrations",
    name: "Hosted voice platform integration",
    line: "Connect a hosted voice agent platform to your phones and systems.",
    summary:
      "Already using a hosted voice agent platform? We connect it to your phone lines, CRM and internal tools, and make it production-ready.",
    visual: "pipeline",
    intro: [
      "Hosted voice agent platforms get a demo running quickly. Production is harder: your SIP trunks, your CRM, your verification rules and your reporting all have to be wired in.",
      "We do that integration work on the platform you already use, and tell you plainly when a requirement would be better served by a different setup.",
    ],
    layers: ["telephony", "llm"],
    capabilities: [
      { title: "Phone lines", body: "Your numbers and SIP trunks connected to the platform." },
      { title: "Tools and webhooks", body: "The agent reads and writes to your systems during calls." },
      { title: "CRM records", body: "Transcripts, summaries and outcomes saved where your team works." },
      { title: "Hand-off to people", body: "Transfers into your queues and advisors." },
      { title: "Testing", body: "Scenario tests before each change goes live." },
    ],
    flow: {
      title: "A hosted agent, wired into your business.",
      body: "What sits around a hosted platform once it's in production.",
      nodes: [
        { label: "Your numbers", detail: "SIP trunk or carrier" },
        { label: "Hosted agent", detail: "The platform you use" },
        { label: "Webhooks", detail: "Calls into your tools" },
        { label: "Your systems", detail: "CRM, bookings, tickets" },
        { label: "Hand-off", detail: "Queues and advisors" },
      ],
    },
    process: [
      { title: "Review the setup", body: "Your platform, agents and what production needs." },
      { title: "Plan the integrations", body: "Telephony, tools and data flows agreed." },
      { title: "Build", body: "Trunks, webhooks and CRM connections built and secured." },
      { title: "Test", body: "Scenario calls through the full path." },
      { title: "Go live", body: "Staged rollout with monitoring." },
    ],
    useCases: [
      { title: "From demo to production", body: "A working demo turned into a live service.", photo: "integrations" },
      { title: "Your own phone numbers", body: "Bring existing numbers and trunks to the platform.", photo: "telephony" },
      { title: "CRM-connected agents", body: "Every call recorded against the right customer.", photo: "call-centers" },
      { title: "Agency rollouts", body: "Client agents connected to each client's tools.", photo: "agencies" },
    ],
    faq: [
      { q: "Which platforms do you work with?", a: "Most hosted voice agent platforms with an API and webhooks. Tell us which one you use on the discovery call." },
      { q: "Should we move off our hosted platform?", a: "Not necessarily. If it meets your needs we integrate it; if it doesn't, we'll explain why and what the move would involve." },
      { q: "Can you connect our existing numbers?", a: "Usually, yes, through SIP or number porting, depending on the platform and your carrier." },
      { q: "Can calls be transferred to our team?", a: "Yes, into your queues or directly to advisors." },
      { q: "Do you build the agent too?", a: "If you want. Many teams have the agent and need the integration; others want both." },
      { q: "What if we later want our own stack?", a: "See our platform migration service: we move agents off hosted platforms without dropping calls." },
    ],
    related: ["platform-migration", "crm-integration", "sip-trunking"],
    seo: {
      title: "Hosted voice platform integration | LeapsDev",
      description:
        "Connect a hosted voice agent platform to your phone lines, CRM and internal tools, with testing and a staged rollout to production.",
    },
  },
  {
    slug: "voice-pipelines",
    group: "integrations",
    name: "Agentic voice pipelines",
    line: "Custom STT, LLM and TTS pipelines with tools, built for production.",
    summary:
      "Voice pipelines built from the parts you choose: transport, speech, language and voice, with tools and logic in between, tuned for low latency.",
    visual: "pipeline",
    intro: [
      "An agentic voice pipeline is the chain of services behind every voice agent: audio in, speech-to-text, a language model that can use tools, text-to-speech, audio out. Building it yourself means control over each part.",
      "We design the pipeline around your latency, cost and deployment needs, build it, and tune every hand-over between stages.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts"],
    capabilities: [
      { title: "Every stage chosen", body: "Providers or self-hosted models picked per stage." },
      { title: "Latency budget", body: "Each stage measured and tuned so replies come quickly." },
      { title: "Tools and memory", body: "The model calls your APIs and keeps the call's context." },
      { title: "Interruptions", body: "Callers can cut in, and the agent stops and listens." },
      { title: "Any deployment", body: "Cloud, private cloud or on-premises." },
    ],
    flow: {
      title: "Every hand-over tuned for speed.",
      body: "The stages of a voice pipeline and what each one passes on.",
      nodes: [
        { label: "Audio in", detail: "Phone or WebRTC" },
        { label: "STT", detail: "Streaming transcript" },
        { label: "LLM + tools", detail: "Reasons and acts" },
        { label: "TTS", detail: "Streaming voice" },
        { label: "Audio out", detail: "Back to the caller" },
      ],
    },
    process: [
      { title: "Set requirements", body: "Latency, cost, languages and where it must run." },
      { title: "Choose components", body: "Providers or models benchmarked for each stage." },
      { title: "Build the pipeline", body: "Stages, tools and turn-taking wired together." },
      { title: "Measure latency", body: "Time per stage on real calls, tuned until it fits." },
      { title: "Deploy", body: "Into your environment, with monitoring." },
    ],
    useCases: [
      { title: "Products with voice inside", body: "Your platform adds voice agents on its own pipeline.", photo: "integrations" },
      { title: "Cost control at volume", body: "Components chosen for your call volumes.", photo: "call-centers" },
      { title: "Private deployments", body: "Every stage self-hosted for regulated data.", photo: "server-room" },
      { title: "Specialist domains", body: "Tuned models in the stages that need them.", photo: "healthcare" },
    ],
    faq: [
      { q: "Why build a pipeline instead of using a platform?", a: "Control over each component, where it runs and what it costs. Platforms are faster to start; pipelines are yours." },
      { q: "Which framework do you use?", a: "Whichever fits: LiveKit Agents, Pipecat or a custom build. We'll recommend one after discovery." },
      { q: "Can it run fully on-premises?", a: "Yes, with self-hosted STT, LLM and TTS models." },
      { q: "How do you keep latency low?", a: "Streaming at every stage, components chosen for speed, and measurement on real calls." },
      { q: "Can we swap a provider later?", a: "Yes. Stages are separate, so one can change without rebuilding the rest." },
      { q: "Do we own it?", a: "Yes. The pipeline and its code are yours." },
    ],
    related: ["pipecat-development", "livekit-agents-development", "llm-fine-tuning"],
    seo: {
      title: "Agentic voice pipelines | LeapsDev",
      description:
        "Custom voice pipelines: transport, STT, LLM with tools and TTS, built from components you choose and tuned for low latency, deployed anywhere.",
    },
  },
];
