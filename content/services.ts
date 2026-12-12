import type { Service, ServiceGroup, ServicesCopy } from "./types";

/* Services (BRIEF §2): 6 groups, 17 pages at /services/[slug]. Facts only from BRIEF §1. */

export const servicesCopy: ServicesCopy = {
  seo: {
    title: "Voice AI engineering services | LeapsDev",
    description:
      "Voice agents, on-premises deployments, speech and LLM engineering, real-time WebRTC, telephony integration and platform migration, from one team.",
  },
  eyebrow: "Services",
  title: "Voice AI engineering, layer by layer.",
  lede: "Six disciplines, one team. Hire us for a single layer or hand over the whole call.",
  breadcrumb: "Services",
  pointsTitle: "What we build",
  processTitle: "How we deliver",
  forWhoTitle: "Who it's for",
  relatedTitle: "Related services",
  productsTitle: "Related products",
  faqTitle: "Common questions",
  heroCtas: [
    { label: "Book a demo", href: "/contact", variant: "primary" },
    { label: "Talk to an engineer", href: "/contact", variant: "secondary" },
  ],
  closing: {
    title: "Tell us where your calls run today.",
    body: "We'll map the layer you need, or the whole call, on a discovery call. Most projects start within 48 hours of it.",
    ctas: [
      { label: "Book a demo", href: "/contact", variant: "primary" },
      { label: "Talk to an engineer", href: "/contact", variant: "secondary" },
    ],
  },
  viewLabel: "View service",
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "voice-ai-agents",
    name: "Voice AI Agents",
    line: "Inbound and outbound agents, tested against your call flows.",
    icon: "agents",
    image: { src: "/images/services/agents", alt: "Contact center agent wearing a headset at a desk" },
    products: ["opsode", "observability"],
  },
  {
    id: "on-premises",
    name: "On-Premises",
    line: "The full stack on your servers or in your cloud account.",
    icon: "server",
    image: { src: "/images/services/on-premises", alt: "Close-up of server racks with network cables" },
    products: ["on-prem"],
  },
  {
    id: "speech-ai",
    name: "Speech & AI Engineering",
    line: "Speech and language tuned to your callers and your domain.",
    icon: "models",
    image: { src: "/images/services/speech", alt: "Studio microphone in a recording room" },
    products: ["inference"],
  },
  {
    id: "real-time",
    name: "Real-Time Engineering",
    line: "Low-latency audio for browsers, apps and phone lines.",
    icon: "realtime",
    image: { src: "/images/services/real-time", alt: "Fiber optic network cables plugged into a switch" },
    products: ["inference", "opsode"],
  },
  {
    id: "telephony",
    name: "Telephony & Integration",
    line: "Agents wired into the phone lines and systems you run.",
    icon: "telephony",
    image: { src: "/images/services/telephony", alt: "Office desk phone and headset" },
    products: ["opsode"],
  },
  {
    id: "migration",
    name: "Migration",
    line: "Change platforms without dropping calls.",
    icon: "migration",
    image: { src: "/images/services/migration", alt: "Engineer working in a data center aisle" },
    products: ["opsode", "observability"],
  },
];

export const services: Service[] = [
  /* ------------------------------------------------------------------ Voice AI Agents */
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
    process: [
      { title: "Map the calls", body: "We listen to how calls go today and write down the flows, the checks and the hand-offs." },
      { title: "Design the agent", body: "Prompts, tools and rules for each flow, including what the agent must never do." },
      { title: "Connect your systems", body: "Telephony, CRM and internal tools wired in, so the agent can act during the call." },
      { title: "Test on real scenarios", body: "Scripted test calls from your own call types, run until the agent handles them." },
      { title: "Launch and tune", body: "Go live in stages, then keep tuning from what real calls show." },
    ],
    forWho: [
      { title: "Teams with repetitive call volume", body: "Calls that follow a known flow and take your people away from harder work." },
      { title: "Businesses with strict call rules", body: "Verification steps and scripts that have to be followed every single time." },
      { title: "Teams outgrowing a no-code agent", body: "You need custom logic, your own systems or your own providers." },
    ],
    faq: [
      {
        q: "Can the agent hand a call to a person?",
        a: "Yes. Hand-off rules are part of every flow we design, and the advisor gets the call summary with the transfer.",
      },
      {
        q: "Can it handle inbound and outbound calls?",
        a: "Both. The same agent design works for answering calls and for outbound reminders and follow-ups.",
      },
      {
        q: "Which providers do you use?",
        a: "Yours, if you have them. Otherwise we choose speech, language and telephony providers for your call types and where the agent has to run.",
      },
    ],
    related: ["ai-contact-center", "agent-testing", "crm-integration"],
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
    process: [
      { title: "Pick the call types", body: "We find the calls an agent can own end to end and the ones that should stay with people." },
      { title: "Plan the routing", body: "Where agents answer, when they hand off, and what advisors see when they pick up." },
      { title: "Integrate the platform", body: "Agents connected to your queues, IVR and CRM, next to your current setup." },
      { title: "Pilot on one queue", body: "One call type goes live first, so you can compare it with your advisors' results." },
      { title: "Expand queue by queue", body: "More call types move over once each one is working." },
    ],
    forWho: [
      { title: "Call centers and BPOs", body: "Overflow and after-hours calls that wait in a queue or go unanswered." },
      { title: "Support teams with peaks", body: "Call volume that jumps with launches, incidents or seasons." },
      { title: "Teams that must keep advisors", body: "You want agents to take routine calls and leave the rest to people." },
    ],
    faq: [
      {
        q: "Do we have to replace our contact-center platform?",
        a: "No. The agents run alongside it and hand calls back into your existing queues.",
      },
      {
        q: "What do advisors see after a hand-off?",
        a: "A summary of the call so far, so the caller doesn't have to repeat themselves.",
      },
      {
        q: "Can it run on-premises?",
        a: "Yes. The same setup can run in our cloud, your private cloud or on your own servers.",
      },
    ],
    related: ["custom-voice-agents", "dialer-integration", "contact-center-migration"],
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
    process: [
      { title: "Collect scenarios", body: "We turn your call types, edge cases and past failures into test scripts." },
      { title: "Define pass and fail", body: "What the agent must say, check or do for each scenario to count as handled." },
      { title: "Run behavior tests", body: "Simulated callers work through every scenario and the results are scored." },
      { title: "Run load tests", body: "Concurrent calls at your planned volume, to see where latency and quality slip." },
      { title: "Repeat on every change", body: "The same suite runs again after each prompt, model or flow update." },
    ],
    forWho: [
      { title: "Teams about to launch an agent", body: "You want evidence it works before real customers call." },
      { title: "Teams changing agents often", body: "Prompts and models change, and you need to know nothing broke." },
      { title: "QA and operations teams", body: "You're responsible for call quality and need repeatable checks." },
    ],
    faq: [
      {
        q: "Can you test an agent we didn't build?",
        a: "Yes. We test agents on any platform that can take a phone or web call.",
      },
      {
        q: "What does a report show?",
        a: "Which scenarios failed, at which step, and what the agent said or did instead.",
      },
      {
        q: "Is this the same as LeapsDev Observe?",
        a: "It's the same kind of work, done by our team as a service. Observe is the product we're building for teams who want to run it themselves.",
      },
    ],
    related: ["custom-voice-agents", "platform-migration", "llm-fine-tuning"],
    seo: {
      title: "Voice agent testing | LeapsDev",
      description: "Load and behavior testing for voice agents, with regression runs after every change.",
    },
  },

  /* ------------------------------------------------------------------ On-Premises */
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
    process: [
      { title: "Review your environment", body: "Hardware, network rules, security requirements and who needs access to what." },
      { title: "Design the deployment", body: "Which components run where, how they scale and how updates reach them." },
      { title: "Install and harden", body: "The stack installed on your servers and locked down to your policies." },
      { title: "Connect telephony", body: "Your phone lines and internal systems connected inside your network." },
      { title: "Hand over operations", body: "Monitoring, runbooks and updates, run by our team, yours, or both." },
    ],
    forWho: [
      { title: "Banks and insurers", body: "Call audio and customer data that can't leave your infrastructure." },
      { title: "Healthcare providers", body: "Patient calls handled where patient data is allowed to live." },
      { title: "Government and public sector", body: "Environments where on-premises or air-gapped is the only option." },
    ],
    faq: [
      {
        q: "Does any data leave our network?",
        a: "No. In an on-premises deployment audio, transcripts and call data stay on your servers.",
      },
      {
        q: "Can it run without an internet connection?",
        a: "Yes. Air-gapped setups are supported for regulated environments.",
      },
      {
        q: "Who runs it after launch?",
        a: "Your choice: our team, your IT team, or both together with shared runbooks.",
      },
    ],
    related: ["private-cloud", "custom-stt", "llm-fine-tuning"],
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
    process: [
      { title: "Agree the boundaries", body: "Which account, which regions, which keys and who can touch what." },
      { title: "Set up infrastructure", body: "Networking, compute and storage in your account, defined as code." },
      { title: "Deploy the stack", body: "Speech, language and telephony layers deployed with your providers." },
      { title: "Test and sign off", body: "Test calls and security checks before any real traffic." },
      { title: "Operate or hand over", body: "We run it for you, or train your team and hand it over." },
    ],
    forWho: [
      { title: "Teams with a cloud policy", body: "Everything has to run in accounts your company controls." },
      { title: "Teams with provider contracts", body: "You already pay for speech or LLM providers and want to keep them." },
      { title: "Teams that may go on-prem later", body: "The same architecture moves to your own servers when you need it." },
    ],
    faq: [
      {
        q: "Whose keys does it use?",
        a: "Yours. The stack runs in your account under your keys and access policies.",
      },
      {
        q: "Can we keep our current providers?",
        a: "Yes. Bring your own STT, TTS, LLM and SIP providers, or let us choose them.",
      },
      {
        q: "How is this different from on-premises?",
        a: "The architecture is the same; private cloud runs in your cloud account instead of your own data center.",
      },
    ],
    related: ["on-premises", "media-servers", "platform-migration"],
    seo: {
      title: "Private cloud voice AI | LeapsDev",
      description: "The full voice AI stack in your own cloud account, under your keys and access policies.",
    },
  },

  /* ------------------------------------------------------------------ Speech & AI Engineering */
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
    process: [
      { title: "Gather audio", body: "Representative call recordings, with your permission and inside your data rules." },
      { title: "Measure the baseline", body: "Where today's transcription gets your terms and numbers wrong." },
      { title: "Train and adapt", body: "The model tuned to your vocabulary, accents and line quality." },
      { title: "Evaluate on held-out calls", body: "Compared against the baseline on calls it has never seen." },
      { title: "Deploy for streaming", body: "Served for live calls, wherever your audio is allowed to go." },
    ],
    forWho: [
      { title: "Teams with domain vocabulary", body: "Product names, medical terms or account formats that generic models miss." },
      { title: "Teams with difficult audio", body: "Noisy lines, mobile callers or speakerphones." },
      { title: "Teams that can't send audio out", body: "Transcription has to run inside your own infrastructure." },
    ],
    faq: [
      {
        q: "Do we need to provide our own recordings?",
        a: "It works best with your call audio, used within your data rules. We'll agree what's needed on the discovery call.",
      },
      {
        q: "Can it run in real time?",
        a: "Yes. It's built for streaming transcription on live calls, not only batch jobs.",
      },
      {
        q: "Where is the model hosted?",
        a: "In our cloud, your cloud account or on your own servers.",
      },
    ],
    related: ["noise-cancellation", "llm-fine-tuning", "on-premises"],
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
    process: [
      { title: "Define the voice", body: "Tone, pace and the words it must get right, agreed with your team." },
      { title: "Prepare the data", body: "Recordings and pronunciation lists for your names, terms and numbers." },
      { title: "Fine-tune", body: "The voice adapted for clarity on phone lines, not only on speakers." },
      { title: "Review with listeners", body: "Your team listens to real call scripts and flags what sounds wrong." },
      { title: "Deploy for streaming", body: "Low-latency synthesis served where your calls run." },
    ],
    forWho: [
      { title: "Brands with a voice", body: "Your agent should sound like you, not like everyone else's agent." },
      { title: "Teams with hard words", body: "Product names, place names and codes that generic voices mispronounce." },
      { title: "Regulated teams", body: "Synthesis has to run inside your own infrastructure." },
    ],
    faq: [
      {
        q: "Can you fix how specific words are pronounced?",
        a: "Yes. Names, terms and number formats are part of the fine-tuning, checked by your own listeners.",
      },
      {
        q: "Does it work on live calls?",
        a: "Yes. The voice is served as streaming synthesis for real-time conversations.",
      },
      {
        q: "Can the voice run on our servers?",
        a: "Yes, when your data rules require self-hosting.",
      },
    ],
    related: ["custom-stt", "custom-voice-agents", "on-premises"],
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
    process: [
      { title: "Collect examples", body: "Transcripts and policies that show the right decision for each kind of call." },
      { title: "Write the evaluations", body: "The decisions and actions the model has to get right, written as tests." },
      { title: "Fine-tune", body: "The model adapted to your calls, your rules and your tools." },
      { title: "Compare and choose", body: "Fine-tuned and base models scored on the same tests." },
      { title: "Deploy and monitor", body: "Served where your data is allowed to go, with the tests re-run on updates." },
    ],
    forWho: [
      { title: "Agents that follow policy", body: "Refunds, eligibility or verification rules the agent must apply correctly." },
      { title: "Agents that use tools", body: "Calls that need lookups and updates in your own systems." },
      { title: "Teams with private data", body: "Fine-tuning and hosting have to stay within your infrastructure." },
    ],
    faq: [
      {
        q: "Do we always need fine-tuning?",
        a: "No. We start with evaluations on your calls; if prompting and tools pass them, we don't fine-tune.",
      },
      {
        q: "What data do you need?",
        a: "Transcripts and policies that show the right decisions, used within your data rules.",
      },
      {
        q: "Where does the model run?",
        a: "In our cloud, your cloud account or on your own servers.",
      },
    ],
    related: ["custom-stt", "agent-testing", "custom-voice-agents"],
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
    process: [
      { title: "Listen to your calls", body: "Where your callers are: cars, streets, offices, speakerphones." },
      { title: "Tune voice detection", body: "When the agent should listen, wait or let the caller interrupt." },
      { title: "Fit noise removal", body: "Noise and echo suppression tuned on audio like yours." },
      { title: "Measure downstream", body: "Transcription and interruptions compared before and after." },
      { title: "Deploy in the media path", body: "Running live, before audio reaches speech-to-text." },
    ],
    forWho: [
      { title: "Callers on the move", body: "Mobile callers in cars, streets and shops." },
      { title: "Agents that interrupt wrongly", body: "Background sounds that make the agent stop talking or cut in." },
      { title: "Teams fixing accuracy", body: "Transcription errors that start with bad audio, not a bad model." },
    ],
    faq: [
      {
        q: "Where does noise cancellation run?",
        a: "In the media path, before audio reaches speech-to-text, so it works on live calls.",
      },
      {
        q: "What is voice activity detection for?",
        a: "It decides when someone is speaking, so the agent knows when to listen, wait or stop.",
      },
      {
        q: "Will it change our callers' voices?",
        a: "It's tuned to remove background sound while keeping speech clear for transcription.",
      },
    ],
    related: ["custom-stt", "webrtc", "media-servers"],
    seo: {
      title: "Noise cancellation and VAD for voice AI | LeapsDev",
      description: "Noise cancellation and voice activity detection that clean call audio before it reaches speech-to-text.",
    },
  },

  /* ------------------------------------------------------------------ Real-Time Engineering */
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
    process: [
      { title: "Map the endpoints", body: "Browsers, mobile apps and phone lines that need to reach your agent." },
      { title: "Design the media path", body: "Signaling, TURN, media servers and where audio is processed." },
      { title: "Build clients and servers", body: "WebRTC on both sides, tuned for voice rather than video." },
      { title: "Test bad networks", body: "Packet loss, jitter and switching networks, before users find them." },
      { title: "Scale and monitor", body: "Concurrent calls, regional routing and quality metrics in production." },
    ],
    forWho: [
      { title: "Apps adding voice", body: "Voice agents inside your web or mobile app, not only on the phone." },
      { title: "Teams fighting latency", body: "Conversations that feel slow because audio takes the long way round." },
      { title: "Teams with unreliable users' networks", body: "Callers on mobile data, corporate firewalls and hotel Wi-Fi." },
    ],
    faq: [
      {
        q: "Do we need WebRTC if our calls are phone calls?",
        a: "Not always. Phone calls use SIP; WebRTC matters when callers reach your agent from a browser or app.",
      },
      {
        q: "Can it work behind corporate firewalls?",
        a: "Yes. NAT traversal and TURN are part of the design.",
      },
      {
        q: "Can WebRTC and phone calls reach the same agent?",
        a: "Yes, with a media server bridging WebRTC and SIP.",
      },
    ],
    related: ["livekit", "media-servers", "noise-cancellation"],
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
    process: [
      { title: "Design rooms and agents", body: "How callers, agents and people meet in LiveKit rooms." },
      { title: "Choose where it runs", body: "LiveKit Cloud, or self-hosted in your cloud or data center." },
      { title: "Build the agent", body: "Speech, language and tools wired into a LiveKit agent." },
      { title: "Connect phone lines", body: "SIP so phone callers reach the same agents as app users." },
      { title: "Run in production", body: "Monitoring, scaling and upgrades once it's live." },
    ],
    forWho: [
      { title: "Teams already on LiveKit", body: "You chose LiveKit and need engineers who've built on it." },
      { title: "Teams that want open source", body: "An open-source real-time layer you can self-host." },
      { title: "Apps mixing voice and phone", body: "App users and phone callers talking to the same agent." },
    ],
    faq: [
      {
        q: "Self-hosted or LiveKit Cloud?",
        a: "Either. We'll recommend one based on your data rules and the team who'll run it.",
      },
      {
        q: "Can phone callers use it?",
        a: "Yes. Phone calls connect into LiveKit through SIP.",
      },
      {
        q: "Can you take over an existing LiveKit project?",
        a: "Yes. We review what's there, then extend or stabilize it.",
      },
    ],
    related: ["webrtc", "sip-trunking", "custom-voice-agents"],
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
    process: [
      { title: "Review the call paths", body: "Where audio comes in, where it has to go and what gets recorded." },
      { title: "Choose and design", body: "The media server and topology that fit your call volume and protocols." },
      { title: "Set up and tune", body: "Configured for low latency and clean audio to your agents." },
      { title: "Bridge and record", body: "WebRTC and SIP connected, recordings stored where you decide." },
      { title: "Scale and maintain", body: "Capacity, monitoring and upgrades without dropping calls." },
    ],
    forWho: [
      { title: "Teams connecting phones to agents", body: "Phone calls that need to reach AI agents and people." },
      { title: "Teams with recording requirements", body: "Calls that must be recorded and stored in specific places." },
      { title: "Teams with aging media servers", body: "Setups that need tuning, scaling or replacing." },
    ],
    faq: [
      {
        q: "Which media servers do you work with?",
        a: "We work across common open-source and commercial media servers, including Asterisk and FreeSWITCH.",
      },
      {
        q: "Can you upgrade without downtime?",
        a: "Yes. Upgrades and migrations are run side by side so calls keep flowing.",
      },
      {
        q: "Where are recordings stored?",
        a: "Wherever your rules require: our cloud, your cloud or your own servers.",
      },
    ],
    related: ["webrtc", "sip-trunking", "platform-migration"],
    seo: {
      title: "Media servers for voice AI | LeapsDev",
      description: "Media server setup, scaling, recording and WebRTC-to-SIP bridging for voice agents.",
    },
  },

  /* ------------------------------------------------------------------ Telephony & Integration */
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
    process: [
      { title: "Review your carrier setup", body: "Numbers, trunks and how calls reach you today." },
      { title: "Plan the routing", body: "Which numbers go to which agent, and where transfers land." },
      { title: "Connect the trunks", body: "SIP trunks wired to your agents and media servers." },
      { title: "Test calls end to end", body: "Inbound, outbound and transfers checked on real numbers." },
      { title: "Go live and monitor", body: "Numbers moved over, with call quality watched in production." },
    ],
    forWho: [
      { title: "Teams with existing numbers", body: "You want agents on the numbers customers already call." },
      { title: "Teams running outbound", body: "Reminders and follow-ups through your own carrier." },
      { title: "Teams mixing agents and people", body: "Calls that move between AI agents and advisors." },
    ],
    faq: [
      {
        q: "Can we keep our phone numbers?",
        a: "Yes. Your numbers and carrier stay yours; we connect them to the agents.",
      },
      {
        q: "Can calls transfer to a person?",
        a: "Yes. Transfers to human advisors are part of the routing we set up.",
      },
      {
        q: "Does it work with our carrier?",
        a: "We connect through standard SIP trunks, which most carriers provide.",
      },
    ],
    related: ["dialer-integration", "media-servers", "livekit"],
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
    process: [
      { title: "Review your campaigns", body: "Which campaigns, which lists and what counts as a good outcome." },
      { title: "Connect the dialer", body: "Agents added to your dialer as another kind of advisor." },
      { title: "Build the call flows", body: "What the agent says, checks and records on each campaign." },
      { title: "Write results back", body: "Dispositions and notes saved in the dialer like any other call." },
      { title: "Pilot and expand", body: "One campaign first, then more as each one works." },
    ],
    forWho: [
      { title: "Outbound call centers", body: "Campaigns that need more reach than your team has hours." },
      { title: "Collections and reminders", body: "Routine outbound calls that follow a script." },
      { title: "Teams with an existing dialer", body: "You want agents in your dialer, not a separate system." },
    ],
    faq: [
      {
        q: "Do we need a new dialer?",
        a: "No. The agents connect to the dialer you already use.",
      },
      {
        q: "Can agents and people work the same campaign?",
        a: "Yes. Campaigns can be handled by agents, people or both.",
      },
      {
        q: "Where do call outcomes go?",
        a: "Back into the dialer, in the same fields your team already uses.",
      },
    ],
    related: ["sip-trunking", "crm-integration", "ai-contact-center"],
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
    process: [
      { title: "Map your CRM", body: "Objects, fields and the records a call should create or update." },
      { title: "Design the lookups", body: "What the agent needs to know about the caller before it speaks." },
      { title: "Build the integration", body: "Connected through your CRM's API or your existing middleware." },
      { title: "Test with real records", body: "Calls run against a sandbox to check every write." },
      { title: "Launch and audit", body: "Live, with the first calls' records reviewed together." },
    ],
    forWho: [
      { title: "Sales and support teams", body: "Every call should leave a record your team can act on." },
      { title: "Teams re-keying call notes", body: "Advisors who type up calls after they end." },
      { title: "Teams with custom CRMs", body: "Your own objects and fields, not just the defaults." },
    ],
    faq: [
      {
        q: "Which CRMs do you integrate with?",
        a: "Any CRM with an API, either directly or through the middleware you already use.",
      },
      {
        q: "What gets written after a call?",
        a: "The outcome, a summary and next steps, plus any tickets, cases or follow-ups created during the call.",
      },
      {
        q: "Can the agent use CRM data during the call?",
        a: "Yes. Caller lookup happens before the agent speaks, so it can greet and verify the caller.",
      },
    ],
    related: ["custom-voice-agents", "dialer-integration", "sip-trunking"],
    seo: {
      title: "CRM integration for voice agents | LeapsDev",
      description: "Voice agents that look up callers and log outcomes, cases and follow-ups in your CRM during the call.",
    },
  },

  /* ------------------------------------------------------------------ Migration */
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
    process: [
      { title: "Inventory what exists", body: "Agents, flows, prompts, integrations and numbers on the current platform." },
      { title: "Rebuild on the new platform", body: "Each agent recreated and checked against the original's behavior." },
      { title: "Run side by side", body: "Both platforms live, with the new one taking test traffic first." },
      { title: "Move traffic in stages", body: "A share of calls at a time, with a way back at every step." },
      { title: "Switch off the old one", body: "Only after sign-off, once every call type runs on the new platform." },
    ],
    forWho: [
      { title: "Teams outgrowing a platform", body: "Pricing, limits or missing features push you to move." },
      { title: "Teams that can't pause calls", body: "Lines that have to stay answered through the switch." },
      { title: "Teams moving to their own stack", body: "From a hosted platform to your own cloud or servers." },
    ],
    faq: [
      {
        q: "Will calls drop during the move?",
        a: "The old and new platforms run side by side and traffic moves in stages, so calls keep flowing.",
      },
      {
        q: "Do we keep our phone numbers?",
        a: "Yes. Your numbers and providers stay yours.",
      },
      {
        q: "Can we move back if something breaks?",
        a: "Yes. Every stage has a way back until you sign off.",
      },
    ],
    related: ["contact-center-migration", "agent-testing", "private-cloud"],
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
    process: [
      { title: "Map the contact center", body: "Queues, routing rules, IVR flows, recordings and reports." },
      { title: "Build the new stack", body: "Everything recreated, with AI agents where they make sense." },
      { title: "Move data", body: "Recordings and call data moved with the platform." },
      { title: "Cut over in stages", body: "Queues and teams move one at a time, with a way back." },
      { title: "Sign off and decommission", body: "The old stack retired only once everything runs on the new one." },
    ],
    forWho: [
      { title: "Call centers and BPOs", body: "Moving platforms without disrupting clients' lines." },
      { title: "Teams adding AI agents", body: "A migration is the moment to put agents into the flows." },
      { title: "Teams moving on-premises", body: "From a hosted contact center to your own infrastructure." },
    ],
    faq: [
      {
        q: "What happens to our recordings?",
        a: "They're moved with the platform, to wherever your data rules require.",
      },
      {
        q: "Do all teams switch at once?",
        a: "No. Queues and teams cut over in stages, each with a rollback path.",
      },
      {
        q: "Can we add AI agents during the migration?",
        a: "Yes. Many teams use the move to put agents on first-line and overflow calls.",
      },
    ],
    related: ["platform-migration", "ai-contact-center", "on-premises"],
    seo: {
      title: "Contact center migration | LeapsDev",
      description: "Move your contact center to a new stack in stages, with recordings, routing and a rollback path.",
    },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const servicesInGroup = (groupId: string) => services.filter((s) => s.group === groupId);
export const groupById = (id: string) => serviceGroups.find((g) => g.id === id);
