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
  plannedNote: "{name} is in development. This page describes what we plan to ship, and details may change.",
  sampleLabel: "Sample call",
  speakers: { caller: "Caller", agent: "Agent" },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered. Before you sign up.",
    lede: "You can also ask an engineer directly on a free call.",
  },
  comingSoonCtas: [
    { label: "Join the waitlist", href: "#waitlist", variant: "primary" },
    { label: "Talk to an engineer", href: "/contact", variant: "secondary" },
  ],
  waitlist: {
    eyebrow: "Waitlist",
    title: "Be first in. We'll email you when it opens.",
    lede: "Tell us what you'd use it for, and you'll hear from us before anyone else.",
  },
  earlyAccess: {
    title: "Request early access",
    body: "We onboard teams in stages. Tell us what your agents will do.",
  },
  betaClosing: {
    title: "Your providers, your numbers. Live on {name}.",
    body: "Request early access, or try the demo first.",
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
    sections: [
      {
        kind: "calls",
        head: {
          eyebrow: "Sample calls",
          title: "Real call flows. Not chatbot scripts.",
          lede: "You can read how an agent greets, checks, acts and escalates on three common lines.",
        },
        calls: [
          {
            id: "support",
            label: "Support",
            context: "Inbound support line",
            lines: [
              { who: "caller", text: "My order still hasn't arrived. Can you check it?" },
              { who: "agent", text: "Of course. Is the order under the email you're calling from?" },
              { who: "caller", text: "Yes, my work address." },
              { who: "action", text: "Looked up the order in your order system" },
              { who: "agent", text: "Found it. It left the warehouse yesterday and arrives on Thursday." },
              { who: "caller", text: "Can I change the delivery address?" },
              { who: "agent", text: "That needs a person. I'm passing you to the support team now." },
              { who: "action", text: "Escalated to a person, as the flow defines" },
            ],
          },
          {
            id: "leads",
            label: "Lead qualification",
            context: "Outbound call to a new web lead",
            lines: [
              { who: "agent", text: "Hi, I'm calling about the quote you requested on our site. Is now a good time?" },
              { who: "caller", text: "Yes, if it's quick." },
              { who: "agent", text: "Is this for your home or for a business?" },
              { who: "caller", text: "A business. We have two offices." },
              { who: "agent", text: "And when are you hoping to start?" },
              { who: "caller", text: "Next month, ideally." },
              { who: "action", text: "Lead details sent to your CRM" },
              { who: "agent", text: "Great. I've booked you a call with a specialist on Tuesday morning." },
              { who: "action", text: "Meeting booked in the sales calendar" },
            ],
          },
          {
            id: "booking",
            label: "Booking",
            context: "Inbound appointment line",
            lines: [
              { who: "caller", text: "I need to move my appointment on Friday." },
              { who: "agent", text: "No problem. Can I have your full name and date of birth?" },
              { who: "caller", text: "Sam Rivera, the fourth of March." },
              { who: "action", text: "Caller verified against your records" },
              { who: "agent", text: "Thanks, Sam. I have Monday morning or Tuesday afternoon." },
              { who: "caller", text: "Tuesday afternoon, please." },
              { who: "action", text: "Appointment moved in your calendar system" },
              { who: "agent", text: "Done. A text confirmation is on its way to you now." },
            ],
          },
        ],
      },
      {
        kind: "providers",
        head: {
          eyebrow: "Bring your own",
          title: "Your providers. Your contracts.",
          lede: "You plug in the speech, language, storage and phone accounts you already pay for.",
        },
        rows: [
          { icon: "stt", layer: "Speech-to-text", body: "The streaming STT you trust, set per agent." },
          { icon: "llm", layer: "LLM", body: "Your model, with your prompts and tools." },
          { icon: "tts", layer: "Text-to-speech", body: "The voice you choose, from the provider you choose." },
          { icon: "crm", layer: "Storage", body: "Logs and audio in your own bucket, encrypted at rest and in transit." },
          { icon: "sip", layer: "SIP", body: "Any SIP trunk, or a Twilio number." },
        ],
      },
      {
        kind: "steps",
        head: {
          eyebrow: "How it works",
          title: "Four steps. Then it answers the phone.",
          lede: "You go from API keys to a live phone number in one workspace.",
        },
        steps: [
          { title: "Connect keys", body: "Add your STT, LLM, TTS, storage and SIP keys to the vault." },
          { title: "Build the agent", body: "Use the no-code builder or the REST API." },
          { title: "Assign a number", body: "Map a SIP trunk or Twilio number to the agent." },
          { title: "Go live", body: "Take inbound calls or start outbound ones." },
        ],
      },
      {
        kind: "pillars",
        head: {
          eyebrow: "Platform",
          title: "One platform for the whole agent. From first prompt to live calls.",
          lede: "You build, deploy and watch every agent in one place.",
        },
        items: [
          { title: "Build", body: "No-code builder or REST API.", points: ["Workflow builder with live preview", "Prompts, tools and escalation paths", "Agents created from your code"] },
          { title: "Deploy", body: "Cloud or your own servers.", points: ["Inbound and outbound calls", "SIP trunk or Twilio number", "Multi-region failover"] },
          { title: "Monitor", body: "Every call, tracked.", points: ["Call analytics per step", "Retries and uptime", "Delivery status and alerts"] },
        ],
      },
      {
        kind: "features",
        head: {
          eyebrow: "Architecture and uptime",
          title: "Your keys. Our orchestration.",
          lede: "You never run call infrastructure. We keep every call up, around the clock.",
        },
        items: [
          { icon: "workflow", title: "Orchestration", body: "We run the call loop and its WebSocket connections. So your team ships agents, not infrastructure." },
          { icon: "network", title: "Multi-region failover", body: "Calls move to a healthy region if one fails." },
          { icon: "observe", title: "Retries and alerts", body: "Failed provider requests are retried, and you get an alert." },
          { icon: "checklist", title: "Call analytics", body: "See every step and transition an agent took on a call." },
          { icon: "telephony", title: "Calls at scale", body: "From one line to thousands of calls at once." },
        ],
      },
      {
        kind: "use-cases",
        head: {
          eyebrow: "Use cases",
          title: "Built for teams that talk to customers. Inbound and outbound.",
          lede: "You can start with one line and add the rest when it works.",
        },
        items: [
          { icon: "outbound", title: "Sales outreach", body: "Cold calls and lead qualification, with meetings booked in your calendar." },
          { icon: "calendar", title: "Scheduling", body: "Bookings, follow-ups and reminders, handled by phone." },
          { icon: "verify", title: "Lead vetting", body: "New enquiries checked and qualified before a person calls back." },
          { icon: "support", title: "Support", body: "Order issues and delivery questions, resolved on the call." },
          { icon: "bank", title: "Financial services", body: "Mortgage questions, insurance claims and account updates." },
          { icon: "book", title: "Admissions", body: "Outreach to prospective students and help with enrolment." },
        ],
      },
      {
        kind: "pricing",
        head: {
          eyebrow: "Pricing",
          title: "Pay per minute. Keep your provider rates.",
          lede: "You pay Opsode per minute, and your providers bill you directly.",
        },
        plans: [
          {
            name: "Standard BYOC",
            price: "$0.04",
            unit: "per minute",
            body: "For teams running agents on their own provider accounts.",
            items: ["All bring-your-own providers", "Unlimited concurrent calls", "Standard support"],
            cta: { label: "Request early access", href: "#early-access" },
          },
          {
            name: "Enterprise",
            price: "$0.02",
            unit: "per minute",
            body: "For teams that need their own servers or dedicated infrastructure.",
            items: ["Everything in Standard", "On-premises deployment", "Dedicated infrastructure", "Custom development"],
            cta: { label: "Talk to our team", href: "/contact" },
            featured: true,
          },
        ],
        note: "Prices as listed on opsode.com. STT, LLM, TTS and SIP usage is billed by your own providers.",
      },
      {
        kind: "checklist",
        head: {
          eyebrow: "Enterprise",
          title: "Your data, your rules. On your servers if you need it.",
          lede: "You decide where calls run and where call data is kept.",
        },
        items: [
          { title: "On-premises deployment", body: "Run Opsode on your own servers when calls can't leave your network." },
          { title: "Dedicated infrastructure", body: "Your agents run on infrastructure no one else shares." },
          { title: "Your storage", body: "Logs and audio stay in your bucket, encrypted at rest and in transit." },
          { title: "Your provider contracts", body: "Your keys stay yours, and so do your terms with each provider." },
          { title: "Custom development", body: "Our engineers build what your call flows need." },
        ],
      },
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
    visual: "rack",
    sections: [
      {
        kind: "diagram",
        diagram: "stack",
        head: {
          eyebrow: "The stack you bring",
          title: "Your hardware. Our stack on top.",
          lede: "You bring the servers and the phone system, and we plan to supply every layer in between.",
        },
        labels: ["Your data center", "Dashboard", "Text-to-speech", "Language model", "Speech-to-text", "Voice detection", "Your PBX and SIP", "Your storage"],
        caption: "Planned layout. Everything inside the line runs on your servers.",
      },
      {
        kind: "checklist",
        head: {
          eyebrow: "Data",
          title: "Data never leaves your servers. Audio, transcripts or logs.",
          lede: "You'll keep every recording and transcript inside your own network.",
        },
        items: [
          { title: "No calls out", body: "Designed to run without sending data to outside services." },
          { title: "Air-gapped option", body: "For sites with no internet connection at all." },
          { title: "Your storage", body: "Recordings and transcripts land in storage you already manage." },
          { title: "Your access rules", body: "Sign-in and permissions follow your own policies." },
        ],
      },
      {
        kind: "features",
        head: {
          eyebrow: "Self-hosted models",
          title: "Models on your GPUs. No keys leaving the building.",
          lede: "You'll run the speech and language models you choose on your own hardware.",
        },
        items: [
          { icon: "stt", title: "Speech-to-text", body: "Transcription tuned to your call audio and vocabulary." },
          { icon: "llm", title: "Language model", body: "The model you choose, with your prompts and tools." },
          { icon: "tts", title: "Text-to-speech", body: "Voices generated on your own servers." },
          { icon: "noise", title: "Voice detection and noise", body: "Clean speech before any model hears it." },
          { icon: "server", title: "Your hardware", body: "Sized to your call volume with our engineers." },
        ],
      },
      {
        kind: "options",
        head: {
          eyebrow: "Deployment",
          title: "Three ways to run it. One stack underneath.",
          lede: "You choose who runs the hardware, and the agents work the same way.",
        },
        labels: { where: "Where it runs", who: "Who operates it" },
        options: [
          { icon: "server", name: "On-premises", where: "Your data center", who: "Your team or ours", body: "Every layer on your hardware, air-gapped if needed." },
          { icon: "network", name: "Private cloud", where: "Your cloud account", who: "Your team or ours", body: "Your account, your keys, your region." },
          { icon: "support", name: "Managed", where: "Your servers or cloud", who: "LeapsDev", body: "We run, update and watch it for you." },
        ],
      },
      {
        kind: "industries",
        head: {
          eyebrow: "Who it's for",
          title: "Made for regulated call floors. From BPOs to banks.",
          lede: "You get voice AI that fits the rules your industry already follows.",
        },
        slugs: ["call-centers", "banking", "insurance", "agencies"],
      },
    ],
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
    visual: "pulse",
    sections: [
      {
        kind: "diagram",
        diagram: "simulate",
        head: {
          eyebrow: "Simulate",
          title: "Break it before launch. Not after.",
          lede: "You'll run scripted callers against your agent at volume, before a customer dials in.",
        },
        labels: ["Impatient caller", "Noisy line", "Wrong account number", "Asks for a person", "Your agent", "Pass or fail, per call"],
      },
      {
        kind: "scored-call",
        head: {
          eyebrow: "Monitor and score",
          title: "Every live call, scored. Against your own rules.",
          lede: "You'll see each call checked against your script and your compliance rules.",
        },
        scorecardTitle: "Checks on this call",
        call: {
          id: "scored",
          label: "Scored call",
          context: "Live call, insurance line",
          lines: [
            { who: "agent", text: "Thanks for calling. This call is recorded.", check: { ok: true, label: "Recording disclosure given" } },
            { who: "caller", text: "I want to cancel my policy." },
            { who: "agent", text: "I can help. Can you confirm your date of birth?", check: { ok: true, label: "Identity checked first" } },
            { who: "caller", text: "Yes, the twelfth of May." },
            { who: "agent", text: "Thanks. Your policy will end at the close of this month.", check: { ok: false, label: "Retention offer skipped" } },
            { who: "agent", text: "Is there anything else I can help with?", check: { ok: true, label: "Closing question asked" } },
          ],
        },
      },
      {
        kind: "diagram",
        diagram: "trace",
        head: {
          eyebrow: "Root cause",
          title: "Find the layer that broke. Not just the call.",
          lede: "You'll trace a failed call through every layer to the exact point it went wrong.",
        },
        labels: ["Transport", "Audio", "!Speech-to-text", "Language model", "Text-to-speech", "Telephony", "Account number misheard"],
      },
      {
        kind: "diagram",
        diagram: "loop",
        head: {
          eyebrow: "Regression tests",
          title: "Every failed call becomes a test. So the same fault gets caught next time.",
          lede: "You'll turn a bad call into a test case and run it before every change.",
        },
        labels: ["Failed call", "Saved as a test", "Runs before each change", "Fix confirmed"],
      },
      {
        kind: "integrations",
        head: {
          eyebrow: "Works with",
          title: "Works with your agents. Whatever they're built on.",
          lede: "You'll test agents built on Opsode, LiveKit, Pipecat or your own code.",
        },
        items: [
          { name: "Opsode", body: "Built in, from the same team." },
          { name: "LiveKit", body: "Agents built on LiveKit." },
          { name: "Pipecat", body: "Pipelines built with Pipecat." },
          { name: "Custom", body: "Your own stack, over SIP or WebRTC." },
        ],
      },
    ],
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
    visual: "layers",
    sections: [
      {
        kind: "checklist",
        head: {
          eyebrow: "Your brand",
          title: "Your name on everything. Your prices on every invoice.",
          lede: "You'll show clients your brand, your domain and your own pricing.",
        },
        items: [
          { title: "Your brand and domain", body: "Clients sign in on your domain and see your logo, not ours." },
          { title: "Your prices", body: "Set your own price for each client and each plan." },
          { title: "Your billing", body: "Bill each client directly, on your own terms." },
          { title: "Your support line", body: "Clients come to you; LeapsDev stays behind the scenes." },
        ],
      },
      {
        kind: "diagram",
        diagram: "workspaces",
        head: {
          eyebrow: "Agency console",
          title: "One console. A workspace for every client.",
          lede: "You'll manage every client from one place, with their data kept apart.",
        },
        labels: ["Your agency console", "Client A", "Client B", "Client C", "Agents, numbers and call data, kept apart"],
      },
      {
        kind: "audience",
        head: {
          eyebrow: "Who it's for",
          title: "Made for the people who sell voice. Not just the ones who build it.",
          lede: "You add voice agents to what you already sell, without building a platform.",
        },
        items: [
          { icon: "agency", title: "Agencies", body: "Sell voice agents to clients as your own product." },
          { icon: "api", title: "SaaS and CRM companies", body: "Add voice agents inside the product your customers already use." },
          { icon: "telephony", title: "PBX and VoIP providers", body: "Offer voice agents on the lines you already run." },
        ],
      },
      {
        kind: "steps",
        head: {
          eyebrow: "Getting started",
          title: "Four steps to your first paying client. No platform to build.",
          lede: "You'll go from sign-up to a billed client without writing telephony code.",
        },
        steps: [
          { title: "Add your brand", body: "Logo, colours and your own domain." },
          { title: "Set your prices", body: "Plans and prices for your clients." },
          { title: "Create a client", body: "A workspace with its own agents and numbers." },
          { title: "Go live and bill", body: "The agent takes calls; you send the invoice." },
        ],
      },
    ],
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
    visual: "pipeline",
    sections: [
      {
        kind: "diagram",
        diagram: "one-api",
        head: {
          eyebrow: "One API",
          title: "One API. Every layer of a voice turn.",
          lede: "You'll send audio in and get speech back, with every layer handled in between.",
        },
        labels: ["Your app", "One API", "WebRTC", "Voice detection", "Noise cancellation", "Speech-to-text", "LLM", "Text-to-speech"],
      },
      {
        kind: "catalog",
        head: {
          eyebrow: "Model catalog",
          title: "Pick a model per layer. Switch without rewriting.",
          lede: "You'll choose what runs at each layer, then change it with a setting.",
        },
        labels: { layer: "Layer", options: "What you'll choose from" },
        rows: [
          { layer: "Speech-to-text", options: ["Streaming models", "Batch models", "Models tuned to your audio"] },
          { layer: "LLM", options: ["Hosted models", "Open-weight models"] },
          { layer: "Text-to-speech", options: ["Stock voices", "Custom voices"] },
          { layer: "Voice detection", options: ["Turn detection", "Barge-in"] },
          { layer: "Noise cancellation", options: ["Background noise", "Echo"] },
          { layer: "WebRTC", options: ["Rooms", "SIP bridge"] },
        ],
      },
      {
        kind: "diagram",
        diagram: "routing",
        head: {
          eyebrow: "Routing and failover",
          title: "A provider goes down. Your calls don't.",
          lede: "You'll set a primary and a backup per layer, and traffic moves when one fails.",
        },
        labels: ["Request", "Router", "Primary", "Backup", "Primary down: rerouted"],
      },
      {
        kind: "checklist",
        head: {
          eyebrow: "SDKs",
          title: "Connect from wherever you build. Server, browser or phone line.",
          lede: "You'll reach the same API from your backend, a web page or a SIP trunk.",
        },
        items: [
          { title: "REST API", body: "Set up models, keys and routing." },
          { title: "Streaming over WebSocket", body: "Audio in and speech out, in real time." },
          { title: "Browser SDK", body: "WebRTC calls from a web page." },
          { title: "SIP", body: "Phone calls straight into the pipeline." },
        ],
      },
    ],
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
