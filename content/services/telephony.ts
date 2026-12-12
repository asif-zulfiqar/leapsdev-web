import type { Service } from "../types";

/* Telephony & Integration. Vendors are not named, except open-source dialers the brief already lists. */

export const telephony: Service[] = [
  {
    slug: "sip-trunking",
    group: "telephony",
    name: "SIP trunking",
    line: "Phone lines connected to your voice agents.",
    summary:
      "Your phone numbers and SIP trunks connected to voice agents, with routing, failover and call quality set up for production.",
    visual: "callflow",
    intro: [
      "SIP trunks connect your phone numbers to the internet. For a voice agent, they're the front door: every inbound call arrives and every outbound call leaves through them.",
      "We connect your trunks to your agents and media servers, set up routing and failover, and make sure calls sound clear end to end.",
    ],
    layers: ["telephony", "transport"],
    capabilities: [
      { title: "Your carrier, your numbers", body: "Existing trunks and numbers connected, or new ones set up." },
      { title: "Inbound routing", body: "Numbers routed to the right agent or queue." },
      { title: "Outbound calling", body: "Caller ID and dialing rules set for campaigns." },
      { title: "Failover", body: "Backup routes when a trunk or server is down." },
      { title: "Call quality", body: "Codecs and network settings tuned for clear audio." },
    ],
    flow: {
      title: "Every call in and out, through your trunks.",
      body: "How a phone call reaches your voice agent and leaves again.",
      nodes: [
        { label: "Phone network", detail: "Caller dials your number" },
        { label: "Your carrier", detail: "SIP trunk" },
        { label: "SBC / proxy", detail: "Security and routing" },
        { label: "Voice agent", detail: "Answers the call" },
        { label: "Transfer", detail: "Back out if needed" },
      ],
    },
    process: [
      { title: "Review your telephony", body: "Carriers, numbers and current routing." },
      { title: "Design routing", body: "Which numbers go where, plus backups." },
      { title: "Connect trunks", body: "Trunks, firewalls and session border controllers configured." },
      { title: "Test calls", body: "Inbound, outbound and failover tested." },
      { title: "Go live", body: "Numbers switched over with a rollback plan." },
    ],
    useCases: [
      { title: "Agents on existing numbers", body: "Keep your numbers, add an agent behind them.", photo: "telephony" },
      { title: "Outbound campaigns", body: "Caller ID and dialing set up for reminders.", photo: "call-centers" },
      { title: "Multi-site contact centers", body: "Calls routed across sites and agents.", photo: "agents" },
      { title: "On-premises telephony", body: "Trunks terminated inside your network.", photo: "server-room" },
    ],
    faq: [
      { q: "Can we keep our current carrier?", a: "Usually, yes. We connect your existing SIP trunks; we can also help set up new ones." },
      { q: "Can we keep our phone numbers?", a: "Yes. Numbers stay with your carrier or are ported, depending on your setup." },
      { q: "What happens if a trunk goes down?", a: "Calls fail over to a backup route. We test that before launch." },
      { q: "Do you handle outbound caller ID?", a: "Yes, within your carrier's rules for the numbers you own." },
      { q: "Can calls transfer from the agent to our team?", a: "Yes, over SIP to your PBX, contact center platform or a phone number." },
      { q: "Is call audio secured?", a: "We set up encrypted signaling and media wherever your carrier supports it." },
    ],
    related: ["dialer-integration", "media-servers", "webrtc-sip-audit"],
    seo: {
      title: "SIP trunking for voice agents | LeapsDev",
      description:
        "Your phone numbers and SIP trunks connected to voice agents, with inbound routing, outbound caller ID, failover and tuned call quality.",
    },
  },
  {
    slug: "dialer-integration",
    group: "telephony",
    name: "Dialer & VICIdial integration",
    line: "Voice agents working inside your dialer campaigns.",
    summary:
      "Voice agents connected to your dialer, including VICIdial, so they take part in outbound and blended campaigns next to your advisors.",
    visual: "callflow",
    intro: [
      "Your dialer already decides who to call and when. Dialer integration puts voice agents inside those campaigns: the dialer connects the call, the agent talks, and the result goes back to the dialer.",
      "We connect agents to VICIdial and other dialers your team runs, keep your campaign logic in place, and pass live calls to advisors when they're needed.",
    ],
    layers: ["telephony", "llm"],
    capabilities: [
      { title: "Agents in campaigns", body: "The dialer hands answered calls to the voice agent." },
      { title: "Dispositions back", body: "Outcomes written to the dialer like an advisor's." },
      { title: "Live transfer", body: "Interested callers passed to an available advisor." },
      { title: "Answering machine handling", body: "Machines detected so agents talk to people." },
      { title: "Campaign rules kept", body: "Calling hours, lists and pacing stay in the dialer." },
    ],
    flow: {
      title: "The dialer dials, the agent talks.",
      body: "How an outbound campaign call moves between dialer, agent and advisor.",
      nodes: [
        { label: "Campaign list", detail: "In your dialer" },
        { label: "Dialer", detail: "Places the call" },
        { label: "Voice agent", detail: "Talks to the person" },
        { label: "Disposition", detail: "Result back to dialer" },
        { label: "Advisor", detail: "Live transfer if needed" },
      ],
    },
    process: [
      { title: "Review campaigns", body: "Lists, scripts and the dispositions you track." },
      { title: "Design the agent", body: "Scripts and transfer rules per campaign." },
      { title: "Connect the dialer", body: "Call hand-over and dispositions wired in." },
      { title: "Test a campaign", body: "A small list run end to end." },
      { title: "Scale up", body: "More lists and campaigns once results hold." },
    ],
    useCases: [
      { title: "Payment reminders", body: "Outbound reminders with verification first.", photo: "banking" },
      { title: "Appointment confirmations", body: "Confirm, cancel or rebook on the call.", photo: "healthcare" },
      { title: "Lead qualification", body: "Qualified callers passed live to advisors.", photo: "call-centers" },
      { title: "Renewal campaigns", body: "Renewal calls before a policy lapses.", photo: "insurance" },
    ],
    faq: [
      { q: "Do you work with VICIdial?", a: "Yes. VICIdial is one of the dialers we connect voice agents to." },
      { q: "What about other dialers?", a: "Most dialers with SIP and an API can be connected. Tell us which one you run." },
      { q: "Do we lose our campaign setup?", a: "No. Lists, calling hours and pacing stay in your dialer." },
      { q: "Can the agent transfer to a person?", a: "Yes, live, to an available advisor in the campaign." },
      { q: "How are answering machines handled?", a: "With answering machine detection before the agent speaks. See our AMD service." },
      { q: "Can we try it on one campaign?", a: "Yes. We start with one campaign and a small list." },
    ],
    related: ["ai-answering-machine-detection", "sip-trunking", "crm-integration"],
    seo: {
      title: "Dialer & VICIdial integration | LeapsDev",
      description:
        "Voice agents inside your dialer campaigns, including VICIdial: dispositions back to the dialer, live transfers to advisors, campaign rules kept.",
    },
  },
  {
    slug: "crm-integration",
    group: "telephony",
    name: "CRM integration",
    line: "Every call read from and written to your CRM.",
    summary:
      "Voice agents connected to your CRM: they look callers up, act on their records and write back a summary of every call.",
    visual: "callflow",
    intro: [
      "A voice agent is only as useful as what it can see and change. CRM integration lets it recognize callers, read their history and update records while the call is live.",
      "We connect agents to your CRM and internal tools through their APIs, with access limited to what each flow needs.",
    ],
    layers: ["llm", "telephony"],
    capabilities: [
      { title: "Caller lookup", body: "Callers recognized from their number or details." },
      { title: "Live updates", body: "Records, tickets and bookings changed during the call." },
      { title: "Call summaries", body: "A transcript and summary on every record." },
      { title: "Scoped access", body: "The agent only touches what its flow needs." },
      { title: "Internal tools too", body: "Booking, billing and ticketing systems connected." },
    ],
    flow: {
      title: "From caller ID to an updated record.",
      body: "How the agent reads and writes your CRM during one call.",
      nodes: [
        { label: "Call arrives", detail: "Number captured" },
        { label: "Lookup", detail: "Record found in CRM" },
        { label: "Conversation", detail: "Agent uses history" },
        { label: "Update", detail: "Fields, tickets, bookings" },
        { label: "Summary", detail: "Logged on the record" },
      ],
    },
    process: [
      { title: "Map the data", body: "Which fields and objects each flow reads and writes." },
      { title: "Set permissions", body: "A scoped account for the agent." },
      { title: "Build connectors", body: "API calls, webhooks and error handling." },
      { title: "Test with real records", body: "In a sandbox, then on a small live set." },
      { title: "Monitor", body: "Failed writes flagged and retried." },
    ],
    useCases: [
      { title: "Personal greetings", body: "Callers recognized and greeted by name.", photo: "call-centers" },
      { title: "Claims opened on the call", body: "New claims created with the caller's details.", photo: "insurance" },
      { title: "Bookings in your calendar", body: "Appointments written straight into your system.", photo: "healthcare" },
      { title: "Client CRMs for agencies", body: "Each client's agent wired to its own CRM.", photo: "agencies" },
    ],
    faq: [
      { q: "Which CRMs do you integrate with?", a: "Any CRM or internal tool with an API. Tell us what you use on the discovery call." },
      { q: "Can the agent see everything in our CRM?", a: "No. It gets a scoped account that can only read and write what its flows need." },
      { q: "What if the CRM is down during a call?", a: "The agent carries on, and the update is queued and retried once the CRM is back." },
      { q: "Do summaries go on the customer record?", a: "Yes, with the transcript and the outcome of the call." },
      { q: "Can it connect to in-house systems?", a: "Yes, if they have an API, or we can build a small one with your team." },
      { q: "Is our data stored anywhere else?", a: "Only where you agree. On-premises deployments keep everything in your network." },
    ],
    related: ["custom-voice-agents", "dialer-integration", "call-analytics-data"],
    seo: {
      title: "CRM integration for voice agents | LeapsDev",
      description:
        "Voice agents connected to your CRM and internal tools: caller lookup, live record updates and a summary of every call, with scoped access.",
    },
  },
  {
    slug: "ai-answering-machine-detection",
    group: "telephony",
    name: "Answering machine detection",
    line: "Tell people from voicemail before the agent speaks.",
    summary:
      "AI answering machine detection for outbound calls: the agent knows whether a person or a voicemail picked up, and acts on it.",
    visual: "callflow",
    intro: [
      "On outbound campaigns, many calls are answered by voicemail. Answering machine detection decides, in the first seconds, whether a person or a machine picked up, so the agent talks to people and leaves the right message for machines.",
      "We add detection to your dialer or agent, tune it on your own call audio, and measure how often it gets it right.",
    ],
    layers: ["audio", "telephony"],
    capabilities: [
      { title: "Person or machine", body: "Decided in the first seconds of the call." },
      { title: "Voicemail messages", body: "A set message left after the beep, when you want one." },
      { title: "Tuned on your calls", body: "Thresholds set from your own recordings." },
      { title: "Fewer silent calls", body: "People hear the agent right away." },
      { title: "Results logged", body: "Every decision recorded for review." },
    ],
    flow: {
      title: "The first seconds decide the call.",
      body: "What happens between pickup and the agent's first word.",
      nodes: [
        { label: "Outbound call", detail: "From dialer or agent" },
        { label: "Pickup", detail: "Audio starts" },
        { label: "Detect", detail: "Person or machine" },
        { label: "Person", detail: "Agent starts talking" },
        { label: "Machine", detail: "Message or hang up" },
      ],
    },
    process: [
      { title: "Collect samples", body: "Recordings of people and voicemails from your campaigns." },
      { title: "Set targets", body: "Which mistake costs more for you, agreed upfront." },
      { title: "Integrate", body: "Detection added to your dialer or agent." },
      { title: "Tune", body: "Thresholds adjusted on your audio." },
      { title: "Review", body: "Logged decisions checked after launch." },
    ],
    useCases: [
      { title: "Reminder campaigns", body: "Messages left on voicemail, people spoken to.", photo: "banking" },
      { title: "Appointment confirmations", body: "Patients reached; voicemails get a short message.", photo: "healthcare" },
      { title: "Sales follow-ups", body: "Advisors only get calls with a person on the line.", photo: "call-centers" },
      { title: "Renewal outreach", body: "Policyholders reached before renewal dates.", photo: "insurance" },
    ],
    faq: [
      { q: "How accurate is it?", a: "It depends on your calls and carriers. We measure it on your own recordings and report the result, rather than quoting a number." },
      { q: "Does it work with our dialer?", a: "It can run in the dialer, the media server or the agent, depending on your setup." },
      { q: "Can the agent leave a voicemail?", a: "Yes, a set message after the beep, if your campaign allows it." },
      { q: "What about callers who pause before speaking?", a: "Thresholds are tuned on your calls to avoid hanging up on slow responders." },
      { q: "Can we review decisions?", a: "Yes. Each call is logged with the decision for review." },
      { q: "Is it only for outbound calls?", a: "Yes, it's designed for outbound campaigns." },
    ],
    related: ["dialer-integration", "sip-trunking", "custom-voice-agents"],
    seo: {
      title: "AI answering machine detection | LeapsDev",
      description:
        "Answering machine detection for outbound voice agents: person or voicemail decided in the first seconds, tuned and measured on your calls.",
    },
  },
];
