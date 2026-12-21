import type { OpsodePage } from "./types";

/* Opsode page (docs/PRODUCT-DESIGN.md, "platform"). Facts only from opsode.com: bring-your-own STT, LLM,
   TTS, storage and SIP; no-code builder or REST API; SIP trunk or Twilio number, inbound and outbound;
   call analytics; retries, uptime and delivery monitoring; multi-region failover; on-prem on Enterprise.
   Prices as listed on opsode.com. Every number, phone number and log line in the mockups is sample data
   (555 and drama-range numbers), and the page says so. */

export const opsodePage: OpsodePage = {
  hero: {
    reassurance: "Private beta. We onboard teams in stages.",
    workspace: {
      label: "Sample Opsode workspace: an agent's call flow, its providers set to your own accounts, and a live call.",
      address: "opsode.com",
      nav: [
        { label: "Agents", icon: "agents" },
        { label: "Numbers", icon: "sip" },
        { label: "Calls", icon: "telephony" },
        { label: "Analytics", icon: "observe" },
        { label: "Keys", icon: "key" },
      ],
      agent: { name: "Support line", status: "Draft saved", tabs: ["Flow", "Prompt", "Tools", "Test"], publish: "Publish" },
      nodes: [
        { title: "Greeting", kind: "Say", detail: "Thanks for calling. How can I help?" },
        { title: "Verify caller", kind: "Ask", detail: "Email on the order" },
        { title: "Look up order", kind: "Tool", detail: "orders.lookup" },
        { title: "Answer", kind: "Say", detail: "Status and delivery date" },
        { title: "Escalate", kind: "Route", detail: "Support team queue" },
      ],
      providers: {
        title: "Providers",
        rows: [
          { layer: "Speech-to-text", value: "Your account" },
          { layer: "LLM", value: "Your account" },
          { layer: "Text-to-speech", value: "Your account" },
          { layer: "SIP trunk", value: "Your account" },
        ],
        vault: "Keys stored in the vault",
      },
      live: { label: "Live", number: "+1 (415) 555-0142", direction: "Inbound", node: "Look up order", start: 84 },
    },
  },

  keys: {
    label: "Bring keys for",
    items: ["Speech-to-text", "LLM", "Text-to-speech", "Storage", "SIP trunk"],
  },

  hear: {
    eyebrow: "Sample calls",
    title: "Hear how an agent handles a real line.",
    lede: "Press play. The transcript follows the call, with every action the agent takes in your systems.",
    play: "Play",
    pause: "Pause",
    replay: "Replay",
    minutes: "min",
    calls: [
      {
        id: "support",
        label: "Customer support",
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
        label: "Appointment booking",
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

  bento: {
    eyebrow: "Platform",
    title: "One workspace for the whole agent.",
    lede: "You build the flow, connect numbers and watch every call without leaving Opsode.",
    note: "Screens show sample data.",
    flow: {
      title: "Workflow builder",
      from: "Greeting",
      node: "Verify caller",
      transitions: "Transitions",
      fields: [
        { label: "Asks", value: "Which email is the order under?" },
        { label: "Checks", value: "Email matches an order in the last 90 days" },
        { label: "Retries", value: "2, then escalate" },
      ],
      branches: [
        { when: "Verified", to: "Look up order" },
        { when: "Not verified", to: "Escalate" },
      ],
    },
    api: {
      title: "REST API",
      method: "POST",
      path: "/agents",
      body: ['"name": "support-line",', '"stt": "your-stt-key",', '"llm": "your-llm-key",', '"tts": "your-tts-key",', '"number": "sip-trunk-01"'],
      response: "201 Created",
    },
    numbers: {
      title: "Numbers",
      columns: ["Number", "Source", "Agent", "Calls"],
      add: "Add a SIP trunk or Twilio number",
      rows: [
        { number: "+1 (415) 555-0142", source: "SIP trunk", agent: "Support line", direction: "In + out" },
        { number: "+1 (212) 555-0187", source: "Twilio number", agent: "Lead qualification", direction: "Outbound" },
        { number: "+44 20 7946 0958", source: "SIP trunk", agent: "Bookings", direction: "Inbound" },
      ],
    },
    analytics: {
      title: "Call analytics",
      range: "Last 14 days",
      days: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"],
      calls: [412, 468, 455, 501, 380, 296, 512, 547, 530, 588, 604, 431, 352, 621],
      rate: { label: "Calls completed", value: "94.2%" },
      axis: "Calls per day",
    },
    reliability: {
      title: "Uptime and retries",
      regions: [
        { name: "us-east", x: 27, y: 40, status: "primary" },
        { name: "eu-west", x: 49, y: 31, status: "primary" },
        { name: "ap-south", x: 70, y: 52, status: "standby" },
      ],
      log: [
        { time: "14:02:11", text: "tts request timed out, retry 1 ok", ok: true },
        { time: "14:02:12", text: "call 8f2c delivered", ok: true },
        { time: "14:07:40", text: "us-east degraded, calls moved to eu-west", ok: false },
        { time: "14:07:41", text: "0 calls dropped", ok: true },
      ],
    },
  },

  steps: {
    title: "Four steps. Then it answers the phone.",
    lede: "You go from API keys to a live phone number in one workspace.",
    items: [
      { title: "Connect keys", body: "Add your STT, LLM, TTS, storage and SIP keys to the vault." },
      { title: "Build the agent", body: "Use the no-code builder or the REST API." },
      { title: "Assign a number", body: "Map a SIP trunk or Twilio number to the agent." },
      { title: "Go live", body: "Take inbound calls or start outbound ones." },
    ],
    cards: {
      vault: {
        title: "Key vault",
        rows: [
          { layer: "STT", key: "••••41f2", state: "Connected" },
          { layer: "LLM", key: "••••9c07", state: "Connected" },
          { layer: "TTS", key: "••••e3a8", state: "Connected" },
          { layer: "Storage", key: "••••12bd", state: "Connected" },
          { layer: "SIP", key: "••••7a50", state: "Connected" },
        ],
      },
      build: { modes: ["Builder", "API"], nodes: ["Greeting", "Verify", "Look up", "Answer"] },
      assign: { number: "+1 (415) 555-0142", source: "SIP trunk", agentLabel: "Agent", agent: "Support line", directions: ["Inbound", "Outbound"] },
      live: {
        status: "Live",
        rows: [
          { label: "Calls now", value: "3" },
          { label: "Today", value: "128" },
          { label: "Retries", value: "2" },
        ],
      },
    },
  },

  useCases: {
    title: "Built for teams that talk to customers.",
    lede: "Start with one line. Add the rest when it works.",
    items: [
      { title: "Sales outreach", scenario: "Calls new leads back and books the meeting in your calendar.", direction: "Outbound" },
      { title: "Scheduling", scenario: "Books, moves and confirms appointments, then texts the details.", direction: "Inbound" },
      { title: "Lead vetting", scenario: "Asks your qualifying questions before a person calls back.", direction: "Outbound" },
      { title: "Support", scenario: "Answers order and delivery questions, and escalates what needs a person.", direction: "Inbound" },
      { title: "Financial services", scenario: "Handles mortgage questions, claim updates and account changes.", direction: "In + out" },
      { title: "Admissions", scenario: "Calls prospective students back and helps them through enrolment.", direction: "Outbound" },
    ],
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Pay per minute. Keep your provider rates.",
    lede: "You pay Opsode for each minute. Your providers bill you directly, at your own rates.",
    plans: [
      {
        name: "Standard BYOC",
        price: "$0.04",
        rate: 0.04,
        unit: "per minute",
        body: "For teams running agents on their own provider accounts.",
        items: ["All bring-your-own providers", "Unlimited concurrent calls", "Standard support"],
        cta: { label: "Request early access", href: "#early-access", variant: "primary" },
      },
      {
        name: "Enterprise",
        price: "$0.02",
        rate: 0.02,
        unit: "per minute",
        body: "For teams that need their own servers or dedicated infrastructure.",
        items: ["Everything in Standard", "On-premises deployment", "Dedicated infrastructure", "Custom development"],
        cta: { label: "Talk to our team", href: "/contact", variant: "secondary" },
        featured: true,
      },
    ],
    calculator: {
      label: "Estimate your platform fee",
      minutes: "Call minutes per month",
      fee: "Opsode fee",
      perMonth: "/ month",
      min: 1000,
      max: 200000,
      step: 1000,
      initial: 25000,
    },
    note: "Prices as listed on opsode.com. STT, LLM, TTS and SIP usage is billed by your own providers.",
  },

  enterprise: {
    eyebrow: "Enterprise",
    title: "Your servers, if calls can't leave.",
    lede: "You decide where calls run and where call data is kept.",
    items: [
      { title: "On-premises deployment", body: "Run Opsode on your own servers when calls can't leave your network." },
      { title: "Dedicated infrastructure", body: "Your agents run on infrastructure no one else shares." },
      { title: "Your storage", body: "Logs and audio stay in your bucket, encrypted at rest and in transit." },
      { title: "Your provider contracts", body: "Your keys stay yours, and so do your terms with each provider." },
      { title: "Custom development", body: "Our engineers build what your call flows need." },
    ],
    cta: { label: "Talk to our team", href: "/contact", variant: "secondary" },
  },

  faq: {
    title: "What teams ask before their first call.",
    lede: "Still unsure? Ask an engineer on a free call.",
  },

  closing: {
    title: "Bring your keys. We'll run the calls.",
    lede: "Request early access, or try the live demo first.",
    form: { title: "Request early access", body: "We onboard teams in stages. Tell us what your agents will do." },
  },
};
