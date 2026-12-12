import type { Service } from "../types";

/* Voice AI & Agents. Facts only from BRIEF §1: no numbers, clients, certifications or named vendors. */

export const voiceAiAgents: Service[] = [
  {
    slug: "custom-voice-agents",
    group: "voice-ai-agents",
    name: "Custom voice agents",
    line: "Agents built around your call flows, rules and systems.",
    summary:
      "Voice agents designed around how your calls actually go: who calls, what they need, what has to be checked and when a person takes over.",
    visual: "bubbles",
    intro: [
      "A custom voice agent answers or places calls, understands what the caller wants, does the work in your systems and hands off to a person when it should. It runs on your telephony, with the speech and language providers you choose.",
      "We design each flow with your team, connect the agent to the tools it needs, and test it on your real call types before a single customer hears it.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "Call flows from your real calls", body: "We listen to recordings and write each flow, check and hand-off from what actually happens." },
      { title: "Live actions", body: "Bookings, lookups and updates in your systems while the caller is still on the line." },
      { title: "Verification", body: "Identity checks built into the flow before anything sensitive is said." },
      { title: "Hand-off with context", body: "Transfers arrive with a summary, so callers never repeat themselves." },
      { title: "Your providers", body: "STT, TTS, LLM and SIP from the providers you already pay for." },
    ],
    flow: {
      title: "One call, from ring to resolution.",
      body: "The path a typical inbound call takes through the agent, and where a person steps in.",
      nodes: [
        { label: "Caller dials", detail: "Your number, your SIP trunk" },
        { label: "Agent greets", detail: "Asks why they're calling" },
        { label: "Verifies", detail: "Checks identity in your CRM" },
        { label: "Acts", detail: "Books, updates or answers" },
        { label: "Wraps up", detail: "Summary saved, or hand-off" },
      ],
    },
    process: [
      { title: "Map the calls", body: "We review recordings and your scripts and agree which calls the agent takes." },
      { title: "Design the flows", body: "Prompts, tools and rules for each flow, including what the agent must never do." },
      { title: "Connect your systems", body: "Telephony, CRM and internal tools wired in so the agent can act on the call." },
      { title: "Test on real scenarios", body: "Scripted calls cover your call types and edge cases until results hold." },
      { title: "Launch and tune", body: "A staged go-live, then weekly tuning from what live calls show." },
    ],
    useCases: [
      { title: "Inbound front line", body: "The agent answers, finds the reason for the call and resolves or routes it.", photo: "call-centers" },
      { title: "Card and account requests", body: "Blocks, balances and changes after the caller is verified.", photo: "banking" },
      { title: "Appointment lines", body: "Bookings, changes and reminders straight into your calendar system.", photo: "healthcare" },
      { title: "Agents for your clients", body: "Agencies hand over a tested agent per client, under their brand.", photo: "agencies" },
    ],
    faq: [
      { q: "Can the agent hand a call to a person?", a: "Yes. Hand-off rules are part of every flow we design, and the advisor receives a summary of the call with the transfer." },
      { q: "Does it work for inbound and outbound calls?", a: "Both. Inbound agents answer your lines; outbound agents run reminders, follow-ups and campaigns through your dialer or SIP trunk." },
      { q: "Which providers do you use?", a: "Yours. We work with the STT, TTS, LLM and SIP providers you already have, or help you choose if you don't have any yet." },
      { q: "Can it update our CRM during the call?", a: "Yes. The agent reads and writes to your CRM and internal tools through their APIs while the call is live." },
      { q: "Where does it run?", a: "In our cloud, your private cloud or on your own servers. The agent is the same; only the deployment changes." },
      { q: "How soon can we start?", a: "It starts with a free discovery call. Most projects start within 48 hours of it." },
    ],
    related: ["ai-contact-center", "agent-testing", "crm-integration"],
    seo: {
      title: "Custom voice agents | LeapsDev",
      description:
        "Custom voice agents built around your call flows: verification, live actions in your systems and hand-off with context, on your own providers.",
    },
  },
  {
    slug: "ai-contact-center",
    group: "voice-ai-agents",
    name: "AI contact center",
    line: "Agents that take first-line, overflow and after-hours calls.",
    summary:
      "Voice agents that work next to your advisors: they take the first line, overflow and after-hours calls, and pass the rest on with context.",
    visual: "bubbles",
    intro: [
      "An AI contact center puts voice agents in front of, or next to, your advisors. They answer when queues are full or the floor is closed, handle routine calls end to end, and route the rest to the right team.",
      "It runs alongside the contact center platform you already have, so your queues, reporting and advisors keep working the way they do today.",
    ],
    layers: ["audio", "stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "First-line triage", body: "The agent finds out why someone is calling and resolves or routes it to the right queue." },
      { title: "Overflow", body: "Calls answered when every advisor is busy." },
      { title: "After hours", body: "Routine calls handled when the floor is closed." },
      { title: "Warm transfers", body: "Advisors get the caller and a summary at the same time." },
      { title: "Works with your platform", body: "Connected to your existing queues and routing." },
    ],
    flow: {
      title: "Every call answered, the right ones handed over.",
      body: "How an incoming call moves between the agent, your queues and your advisors.",
      nodes: [
        { label: "Incoming call", detail: "Any of your numbers" },
        { label: "Agent answers", detail: "No hold queue" },
        { label: "Triage", detail: "Reason, urgency, account" },
        { label: "Resolve", detail: "Routine calls end here" },
        { label: "Queue + summary", detail: "The rest go to advisors" },
      ],
    },
    process: [
      { title: "Find the routine calls", body: "We sort your call reasons and pick the ones an agent can close end to end." },
      { title: "Plan the routing", body: "Which calls go to the agent, which to queues, and when a person takes over." },
      { title: "Connect your platform", body: "The agent joins your queues, IVR and reporting." },
      { title: "Test with your advisors", body: "Advisors check transfers and summaries before customers hear the agent." },
      { title: "Roll out by queue", body: "One queue at a time, with tuning after each." },
    ],
    useCases: [
      { title: "Overflow at peak hours", body: "Callers get an answer instead of a hold message.", photo: "call-centers" },
      { title: "After-hours lines", body: "Routine requests closed overnight; the rest booked for a callback.", photo: "agents" },
      { title: "Claims and policy queues", body: "First notice of loss and policy questions handled up front.", photo: "insurance" },
      { title: "Patient call lines", body: "Opening hours, directions and bookings on the first call.", photo: "healthcare" },
    ],
    faq: [
      { q: "Does this replace our advisors?", a: "No. The agent takes routine and overflow calls so advisors can spend their time on the calls that need a person." },
      { q: "Will it work with our current contact center platform?", a: "Usually, yes. We connect over SIP and the platform's APIs, so your queues and reporting stay in place." },
      { q: "What happens when the agent can't help?", a: "It transfers the caller to the right queue with a summary, or books a callback if no one is available." },
      { q: "Can we start with one queue?", a: "Yes, and we recommend it. We roll out queue by queue and tune between each step." },
      { q: "How do we see what the agent did?", a: "Every call gets a transcript and summary, written back to your CRM or reporting tools." },
      { q: "Can it run on-premises?", a: "Yes. The same agents can run in our cloud, your private cloud or on your own servers." },
    ],
    related: ["custom-voice-agents", "dialer-integration", "contact-center-migration"],
    seo: {
      title: "AI contact center | LeapsDev",
      description:
        "Voice agents for first-line, overflow and after-hours calls, working next to your advisors and your existing contact center platform.",
    },
  },
  {
    slug: "agent-testing",
    group: "voice-ai-agents",
    name: "Agent testing & QA",
    line: "Behavior and regression testing before and after launch.",
    summary:
      "Scripted test calls that check what your voice agent says and does, before launch and after every change.",
    visual: "audit",
    intro: [
      "Agent testing checks a voice agent's behavior the way a caller would: real phone calls, real audio, scripted scenarios. It finds the flows that break, the answers that drift and the hand-offs that fail.",
      "We build a test suite from your call types, run it before launch and again after every prompt, model or provider change, so a fix in one flow doesn't break another.",
    ],
    layers: ["stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "Scenario suites from your calls", body: "Test callers built from your real call types, including the awkward ones." },
      { title: "Regression runs", body: "The whole suite re-run after every change." },
      { title: "Behavior checks", body: "Did the agent verify, stay on script and avoid what it must never say?" },
      { title: "Hand-off checks", body: "Transfers tested end to end, summary included." },
      { title: "Readable reports", body: "Which calls failed, where, and why." },
    ],
    flow: {
      title: "A test suite that calls your agent like a customer.",
      body: "How a single test run goes, from scenario to report.",
      nodes: [
        { label: "Scenario", detail: "Caller goal and script" },
        { label: "Test caller", detail: "Places a real call" },
        { label: "Your agent", detail: "Answers as in production" },
        { label: "Checks", detail: "Rules, outcome, hand-off" },
        { label: "Report", detail: "Pass, fail and why" },
      ],
    },
    process: [
      { title: "Collect call types", body: "Recordings and scripts tell us what callers really ask." },
      { title: "Write scenarios", body: "Test callers with goals, personalities and edge cases." },
      { title: "Define pass rules", body: "What a good call looks like, agreed with your team." },
      { title: "Run the suite", body: "Real calls against your agent, with every result recorded." },
      { title: "Re-run on change", body: "The suite runs again after every prompt or provider change." },
    ],
    useCases: [
      { title: "Before go-live", body: "Find the broken flows before a customer does.", photo: "advisory" },
      { title: "After a prompt change", body: "Prove the fix worked and nothing else moved.", photo: "integrations" },
      { title: "Regulated scripts", body: "Check disclosures and verification on every run.", photo: "banking" },
      { title: "Client sign-off", body: "Agencies show clients test results before launch.", photo: "agencies" },
    ],
    faq: [
      { q: "Are the test calls real phone calls?", a: "Yes. Test callers dial your agent over the phone or WebRTC, so audio, latency and telephony are tested too." },
      { q: "How is this different from load testing?", a: "Agent testing checks what the agent says and does on each call. Load and quality testing checks how the system holds up with many calls at once." },
      { q: "Can you test an agent you didn't build?", a: "Yes. We test any voice agent we can call, whatever platform it runs on." },
      { q: "What do we get after a run?", a: "A report of every scenario: passed or failed, the transcript, and the point where it went wrong." },
      { q: "How often should we test?", a: "Before launch, and after any change to prompts, models, providers or integrations." },
      { q: "Can it check compliance wording?", a: "Yes. Required disclosures and forbidden phrases can be part of the pass rules." },
    ],
    related: ["load-quality-testing", "custom-voice-agents", "managed-operations"],
    seo: {
      title: "Voice agent testing & QA | LeapsDev",
      description:
        "Scripted test calls that check your voice agent's behavior, hand-offs and scripts before launch and after every change.",
    },
  },
  {
    slug: "multilingual-agents",
    group: "voice-ai-agents",
    name: "Multilingual voice agents",
    line: "Agents that speak your callers' languages, tested on real calls.",
    summary:
      "Voice agents that answer in the caller's language, with the speech and language providers that handle it best, tested before launch.",
    visual: "bubbles",
    intro: [
      "A multilingual agent detects or asks for the caller's language and carries the whole call in it: understanding, answers and the voice itself. Each language can use a different speech provider if one handles it better.",
      "We pick and test providers for each language on your own recordings, and only switch a language on when it passes on your real call types.",
    ],
    layers: ["stt", "llm", "tts"],
    capabilities: [
      { title: "Language per call", body: "Detected from the caller or chosen from a menu, then held for the whole call." },
      { title: "Providers per language", body: "Different STT and TTS for different languages, where it helps." },
      { title: "One set of flows", body: "The same rules and actions in every language." },
      { title: "Tested per language", body: "Each language passes its own test suite before launch." },
      { title: "Hand-off by language", body: "Transfers go to advisors who speak it." },
    ],
    flow: {
      title: "One agent, the caller's language.",
      body: "How the agent picks a language and keeps the rest of the call the same.",
      nodes: [
        { label: "Caller speaks", detail: "Any supported language" },
        { label: "Detect", detail: "Language identified" },
        { label: "Route", detail: "STT and TTS for it" },
        { label: "Same flow", detail: "Rules and actions unchanged" },
        { label: "Hand-off", detail: "Advisor who speaks it" },
      ],
    },
    process: [
      { title: "List your languages", body: "Which languages your callers use, and how often." },
      { title: "Test providers", body: "STT and TTS candidates scored on your recordings per language." },
      { title: "Build one flow", body: "Shared logic, with prompts and voices per language." },
      { title: "Test each language", body: "Scenario suites run separately for every language." },
      { title: "Launch language by language", body: "Each one goes live when it passes." },
    ],
    useCases: [
      { title: "Mixed-language call centers", body: "Callers served in their language without a separate queue.", photo: "call-centers" },
      { title: "Patient lines", body: "Bookings and reminders in the language patients prefer.", photo: "healthcare" },
      { title: "Banking customers", body: "Routine requests handled in the caller's language after verification.", photo: "banking" },
      { title: "Agencies with regional clients", body: "One agent design, deployed per client language.", photo: "agencies" },
    ],
    faq: [
      { q: "Which languages do you support?", a: "It depends on the speech and language providers you use. We test each language you need on your recordings before promising it." },
      { q: "Can a caller switch language mid-call?", a: "It can be designed in. Whether it's reliable depends on the providers, so we test it on your scenarios first." },
      { q: "Do we need separate flows per language?", a: "No. The logic is shared; prompts, voices and some wording are set per language." },
      { q: "How do you check quality in a language we don't speak?", a: "With native speakers on your side or ours reviewing test calls, plus automated checks on outcomes." },
      { q: "Can different languages use different providers?", a: "Yes. That is often the best result, and the agent handles it per call." },
      { q: "Can it run on-premises?", a: "Yes, with providers that can be self-hosted for the languages you need." },
    ],
    related: ["custom-voice-agents", "custom-stt", "tts-fine-tuning"],
    seo: {
      title: "Multilingual voice agents | LeapsDev",
      description:
        "Voice agents that carry the call in the caller's language, with speech providers chosen and tested per language on your own recordings.",
    },
  },
  {
    slug: "whatsapp-voice-agents",
    group: "voice-ai-agents",
    name: "WhatsApp voice agents",
    line: "Voice agents that answer WhatsApp calls from your business number.",
    summary:
      "Voice agents that answer calls to your WhatsApp business number, with the same flows and systems as your phone lines.",
    visual: "bubbles",
    intro: [
      "Many customers call businesses on WhatsApp rather than a phone number. A WhatsApp voice agent answers those calls with the same flows, checks and hand-offs as your phone agents.",
      "We connect the agent to your WhatsApp business calling setup and your systems, so a call on WhatsApp ends in the same CRM record as a call on the phone.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts"],
    capabilities: [
      { title: "Your business number", body: "Calls to your WhatsApp business number answered by the agent." },
      { title: "Same flows as phone", body: "One set of logic for WhatsApp and phone calls." },
      { title: "Same systems", body: "Bookings and updates land in the same CRM." },
      { title: "Hand-off to people", body: "Transfers to your team when a person is needed." },
      { title: "Call records", body: "Transcripts and summaries for every WhatsApp call." },
    ],
    flow: {
      title: "A WhatsApp call, handled like any other.",
      body: "How a call to your business number reaches the agent and your systems.",
      nodes: [
        { label: "WhatsApp call", detail: "To your business number" },
        { label: "Calling setup", detail: "Your business account" },
        { label: "Agent", detail: "Same flow as phone" },
        { label: "Your systems", detail: "CRM, bookings, tickets" },
        { label: "Summary", detail: "Saved to the record" },
      ],
    },
    process: [
      { title: "Check your setup", body: "We confirm your WhatsApp business account can take calls the way you need." },
      { title: "Reuse your flows", body: "Existing phone flows adapted for WhatsApp callers." },
      { title: "Connect the channel", body: "WhatsApp calls routed to the agent and your systems." },
      { title: "Test end to end", body: "Real WhatsApp calls across your scenarios." },
      { title: "Launch and tune", body: "Go live, then tune from real calls." },
    ],
    useCases: [
      { title: "Customer service lines", body: "Customers who prefer WhatsApp get answered right away.", photo: "call-centers" },
      { title: "Clinic bookings", body: "Patients book and change appointments over a WhatsApp call.", photo: "healthcare" },
      { title: "Agency clients", body: "Add WhatsApp calling to the agents you run for clients.", photo: "agencies" },
      { title: "Account questions", body: "Routine account requests after verification.", photo: "banking" },
    ],
    faq: [
      { q: "Do we need a WhatsApp business account?", a: "Yes. The agent answers calls to a WhatsApp business number that has calling enabled." },
      { q: "Is this the same agent as our phone agent?", a: "It can be. Most teams reuse the same flows and only change the channel." },
      { q: "Can calls be transferred to a person?", a: "Yes, to your team, following the same hand-off rules as phone calls." },
      { q: "Do WhatsApp calls show up in our CRM?", a: "Yes. Transcripts, summaries and actions are written to the same records as phone calls." },
      { q: "Is WhatsApp calling available everywhere?", a: "Availability depends on WhatsApp's own rules for your account and region. We check this first, on the discovery call." },
      { q: "What if the call drops?", a: "The flow can include a callback: the agent saves where the call got to and a person or the agent calls back." },
    ],
    related: ["custom-voice-agents", "crm-integration", "multilingual-agents"],
    seo: {
      title: "WhatsApp voice agents | LeapsDev",
      description:
        "Voice agents that answer calls to your WhatsApp business number, with the same flows, systems and hand-offs as your phone lines.",
    },
  },
];
