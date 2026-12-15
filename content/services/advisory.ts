import { productName } from "../products";
import type { Service } from "../types";

/* Advisory & Audits. No prices or fixed durations; the discovery call is free (BRIEF §1). */

export const advisory: Service[] = [
  {
    slug: "ai-discovery-roadmap",
    group: "advisory",
    name: "Voice AI discovery & roadmap",
    line: "Which calls to automate, on which stack, in which order.",
    summary: "You get a clear plan: which calls to automate first, on which stack, and where it runs.",
    visual: "audit",
    intro: [
      "Before building an agent, you need to know which calls to automate and what it must connect to. Discovery answers that with your own data.",
      "We review your call reasons, systems and constraints with your team. You get a roadmap you can act on, with us or without us.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "Call analysis", body: "Your call reasons ranked by volume and how automatable they are." },
      { title: "Systems review", body: "What the agent must read and write, and how." },
      { title: "Deployment choice", body: "Cloud, private cloud or on-premises, with the reasons." },
      { title: "Stack recommendation", body: "Platform, providers and framework for your case." },
      { title: "A phased roadmap", body: "What to build first, next and later." },
    ],
    flow: {
      title: "From call recordings to a plan. One you can act on.",
      body: "You can see what goes into discovery, and what comes out.",
      nodes: [
        { label: "Your calls", detail: "Reasons and recordings" },
        { label: "Your systems", detail: "CRM, telephony, data" },
        { label: "Your rules", detail: "Where data can live" },
        { label: "Options", detail: "Stacks and deployments" },
        { label: "Roadmap", detail: "Phased and prioritized" },
      ],
    },
    process: [
      { title: "Kick-off", body: "Goals, constraints and who needs to be involved." },
      { title: "Review calls", body: "Call reasons, volumes and sample recordings." },
      { title: "Review systems", body: "Telephony, CRM and data rules." },
      { title: "Compare options", body: "Stacks and deployments weighed for your case." },
      { title: "Deliver the roadmap", body: "A written plan, walked through with your team." },
    ],
    useCases: [
      { title: "First voice AI project", body: "Know where to start before spending on a build." },
      { title: "Regulated teams", body: "Deployment options checked against your data rules." },
      { title: "Contact center leaders", body: "Call reasons ranked for automation." },
      { title: "Agencies scoping clients", body: "A plan to take to a client before quoting." },
    ],
    faq: [
      { q: "Is this the same as the free discovery call?", a: "No. The discovery call is a free first conversation. This is a deeper review with a written roadmap." },
      { q: "Do we have to build with you afterwards?", a: "No. The roadmap is yours to act on with any team." },
      { q: "What do you need from us?", a: "Call reasons or reports, sample recordings if possible, and time with the people who run your calls and systems." },
      { q: `Will you recommend ${productName("opsode")}?`, a: "Only if it fits. The recommendation follows your requirements." },
      { q: "Can it cover on-premises options?", a: "Yes. Deployment is one of the main questions discovery answers." },
      { q: "How long does it take?", a: "It depends on how many call types and systems are involved. We agree the scope on the first call." },
    ],
    related: ["webrtc-sip-audit", "custom-voice-agents", "on-premises"],
    seo: {
      title: "Voice AI discovery & roadmap | LeapsDev",
      description:
        "A structured review of your calls, systems and data rules, ending in a phased roadmap: which calls to automate, on which stack, where it runs.",
    },
  },
  {
    slug: "webrtc-sip-audit",
    group: "advisory",
    name: "WebRTC & SIP audit",
    line: "Find why calls drop, lag or sound bad, and how to fix it.",
    summary: "You find out why calls drop, lag or sound bad, and get a prioritised list of fixes.",
    visual: "audit",
    intro: [
      "Dropped calls, one-way audio, delay and broken-up voices come from a handful of causes. Network setup, codecs, servers and carrier routing are the usual ones.",
      "We review your configuration and analyse real call traffic. You get a prioritised fix list, and we can make the fixes too.",
    ],
    layers: ["transport", "audio", "telephony"],
    capabilities: [
      { title: "Configuration review", body: "SIP, media servers, TURN and firewall settings." },
      { title: "Traffic analysis", body: "Real calls captured and examined packet by packet." },
      { title: "Audio quality checks", body: "Loss, jitter, delay and codec problems found." },
      { title: "Security review", body: "Exposed services and weak signaling flagged." },
      { title: "Prioritized fixes", body: "What to fix first, and why." },
    ],
    flow: {
      title: "Every hop of a call, checked. Every fault, ranked.",
      body: "You can see where an audit looks for problems along the call path.",
      nodes: [
        { label: "Client / phone", detail: "Devices and networks" },
        { label: "Signaling", detail: "SIP and WebRTC setup" },
        { label: "NAT / TURN", detail: "Firewall traversal" },
        { label: "Media servers", detail: "Codecs and routing" },
        { label: "Carrier", detail: "Trunks and routes" },
      ],
    },
    process: [
      { title: "Collect symptoms", body: "Which calls fail, when, and for whom." },
      { title: "Review configuration", body: "Servers, network and carrier settings." },
      { title: "Capture traffic", body: "Real calls recorded at the network level." },
      { title: "Analyze", body: "Causes traced for each symptom." },
      { title: "Report", body: "Findings and a prioritized fix list, walked through with your team." },
    ],
    useCases: [
      { title: "Dropped agent calls", body: "Find why voice agent calls cut off." },
      { title: "One-way audio", body: "Trace the firewall or NAT issue behind it." },
      { title: "Delay on calls", body: "Find where latency is added along the path." },
      { title: "Before scaling up", body: "Check the setup before volume grows." },
    ],
    faq: [
      { q: "What access do you need?", a: "Read access to configurations and a way to capture traffic, agreed with your security team." },
      { q: "Can you audit a setup someone else built?", a: "Yes. Most audits are of systems we didn't build." },
      { q: "Do you fix the problems too?", a: "If you want. The report stands on its own, and we can carry out the fixes as a follow-up." },
      { q: "Does the audit touch live calls?", a: "Only to observe and capture traffic. We don't change production during the audit." },
      { q: "What do we get at the end?", a: "A written report with each finding, its cause, its impact and the fix, in priority order." },
      { q: "Does it cover security?", a: "Yes, at the level of exposed services, signaling and media encryption." },
    ],
    related: ["load-quality-testing", "webrtc", "sip-trunking"],
    seo: {
      title: "WebRTC & SIP audit | LeapsDev",
      description:
        "An audit of your WebRTC and SIP setup: configuration review and call traffic analysis that find why calls drop, lag or sound bad, with fixes.",
    },
  },
  {
    slug: "load-quality-testing",
    group: "advisory",
    name: "Load & quality testing",
    line: "Many calls at once, with audio quality measured.",
    summary: "You see how your voice stack holds up under many calls, before real traffic finds the limits.",
    visual: "audit",
    intro: [
      "An agent that works on one call can fail on many: slow replies, choppy audio, calls that never connect. Load testing finds those limits first.",
      "We place realistic concurrent calls against your stack and measure every layer. You see where it breaks and what to change.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "Concurrent calls", body: "Realistic calls placed together, ramped up step by step." },
      { title: "Latency per layer", body: "Where reply time grows under load." },
      { title: "Audio quality", body: "Loss, jitter and choppy audio measured." },
      { title: "Failure points", body: "What breaks first, and at what load." },
      { title: "Capacity plan", body: "What to change before you scale." },
    ],
    flow: {
      title: "Ramp up, measure, find the limit. Before your callers do.",
      body: "You can follow a load test as it runs against your voice stack.",
      nodes: [
        { label: "Test plan", detail: "Call mix and ramp" },
        { label: "Call generators", detail: "Concurrent calls" },
        { label: "Your stack", detail: "Agents and telephony" },
        { label: "Measurements", detail: "Latency, audio, errors" },
        { label: "Findings", detail: "Limits and fixes" },
      ],
    },
    process: [
      { title: "Agree targets", body: "Expected peaks and acceptable reply times." },
      { title: "Build the call mix", body: "Scenarios that look like your real traffic." },
      { title: "Ramp the load", body: "Concurrency increased in steps." },
      { title: "Measure each layer", body: "Transport, speech, language and telephony." },
      { title: "Report and retest", body: "Fixes recommended, then the test run again." },
    ],
    useCases: [
      { title: "Before launch", body: "Know your limits before customers call." },
      { title: "Seasonal peaks", body: "Check the stack before your busiest weeks." },
      { title: "After a provider change", body: "Confirm a new provider holds up under load." },
      { title: "On-premises sizing", body: "Prove the hardware handles your volume." },
    ],
    faq: [
      { q: "How is this different from agent testing?", a: "Agent testing checks behaviour on each call. Load testing checks how the whole system copes with many calls." },
      { q: "Will it affect our live service?", a: "We test against a staging setup or in agreed windows, so live callers aren't affected." },
      { q: "Do the test calls go through our real telephony?", a: "They can. Testing the full path, carrier included, gives the truest result." },
      { q: "Will our providers charge for test calls?", a: "Usually, yes, at your normal rates. We plan the test to keep that cost known upfront." },
      { q: "What do we get?", a: "A report showing where latency, quality and errors change with load, and what to fix." },
      { q: "Can you test a stack you didn't build?", a: "Yes." },
    ],
    related: ["agent-testing", "webrtc-sip-audit", "managed-operations"],
    seo: {
      title: "Voice AI load & quality testing | LeapsDev",
      description:
        "Load tests with concurrent calls against your voice stack: latency per layer, audio quality and failure points, with a capacity plan.",
    },
  },
];
