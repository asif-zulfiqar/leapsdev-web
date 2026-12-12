import { productName } from "../products";
import type { Service } from "../types";

/* Migration. No named source platforms: "hosted platforms", "legacy IVR", "your current platform". */

export const migration: Service[] = [
  {
    slug: "platform-migration",
    group: "migration",
    name: "Voice platform migration",
    line: "Move voice agents to a new platform without dropping calls.",
    summary:
      "Move your voice agents from one platform to another, or onto your own stack, with flows rebuilt, tested side by side and switched over without downtime.",
    visual: "migration",
    intro: [
      "Teams move voice agents for cost, control or data reasons: off a hosted platform, onto their own stack, or into a private cloud. The risk is breaking flows that work today.",
      "We rebuild each flow on the new platform, run both side by side on the same test calls, and move traffic over in stages with a way back at every step.",
    ],
    layers: ["transport", "stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "Flow-by-flow rebuild", body: "Every prompt, tool and rule moved and checked." },
      { title: "Side-by-side testing", body: "Old and new agents run the same scenarios." },
      { title: "Staged cutover", body: "Traffic moved number by number." },
      { title: "Rollback plan", body: "A way back at every stage." },
      { title: "Data carried over", body: "Call history and records kept where you need them." },
    ],
    flow: {
      title: "From the old platform to the new, one stage at a time.",
      body: "How traffic moves during a migration.",
      nodes: [
        { label: "Current platform", detail: "Live calls today" },
        { label: "Rebuild", detail: "Flows on the new stack" },
        { label: "Side by side", detail: "Same tests on both" },
        { label: "Staged cutover", detail: "Numbers move in groups" },
        { label: "New platform", detail: "Old one retired" },
      ],
    },
    process: [
      { title: "Inventory", body: "Every flow, number, integration and report on the current platform." },
      { title: "Plan the target", body: "New platform, deployment and cutover order." },
      { title: "Rebuild", body: "Flows and integrations rebuilt on the new stack." },
      { title: "Compare", body: "Both platforms tested on identical scenarios." },
      { title: "Cut over", body: "Traffic moved in stages, then the old platform retired." },
    ],
    useCases: [
      { title: "Off a hosted platform", body: "Agents moved onto a stack you control.", photo: "migration" },
      { title: "Into a private cloud", body: "Agents moved inside your own cloud account.", photo: "server-room" },
      { title: "Cost at volume", body: "Calls moved to providers that fit your volume.", photo: "call-centers" },
      { title: "Agency consolidation", body: "Client agents moved onto one platform.", photo: "agencies" },
    ],
    faq: [
      { q: "Will calls drop during the migration?", a: "No. Traffic moves in stages, and every stage has a rollback." },
      { q: "Which platforms can you migrate from?", a: "Most hosted voice agent platforms and in-house stacks. We'll review yours on the discovery call." },
      { q: "Do our phone numbers change?", a: "No. Numbers stay the same; only where they route to changes." },
      { q: "How do you know the new agent is as good?", a: "Both agents run the same scenario tests, and we compare results before any traffic moves." },
      { q: "What happens to call history?", a: "We export what the old platform allows and store it where you choose." },
      { q: `Can we migrate onto ${productName("opsode")}?`, a: "Yes, if it fits your needs. We'll also tell you when another target fits better." },
    ],
    related: ["contact-center-migration", "hosted-platform-integration", "agent-testing"],
    seo: {
      title: "Voice platform migration | LeapsDev",
      description:
        "Move voice agents to a new platform or your own stack: flows rebuilt, tested side by side and cut over in stages without dropping calls.",
    },
  },
  {
    slug: "contact-center-migration",
    group: "migration",
    name: "Contact center migration",
    line: "A new contact center stack, without dropped calls.",
    summary:
      "Move your contact center to a new stack, legacy IVR and all, with voice agents added and every queue tested before the switch.",
    visual: "migration",
    intro: [
      "Contact center migrations touch everything: numbers, IVR menus, queues, recording, reporting and the advisors' desktops. Voice agents are often the reason to move, and the easiest part to get wrong.",
      "We plan the move with your operations team, rebuild call flows with agents where they help, and switch over queue by queue outside your busiest hours.",
    ],
    layers: ["telephony", "transport", "llm"],
    capabilities: [
      { title: "IVR to voice agents", body: "Menu trees replaced by agents where it helps callers." },
      { title: "Queues and routing", body: "Every queue and rule rebuilt and checked." },
      { title: "Recording and reporting", body: "Kept running through the move." },
      { title: "Advisor readiness", body: "Transfers and summaries tested with your team." },
      { title: "Out-of-hours cutover", body: "Switches planned around your traffic." },
    ],
    flow: {
      title: "A contact center moved queue by queue.",
      body: "How calls move from the old stack to the new one.",
      nodes: [
        { label: "Old IVR", detail: "Menus and queues today" },
        { label: "Map", detail: "Every route documented" },
        { label: "New stack", detail: "Agents and queues" },
        { label: "Pilot queue", detail: "One queue moves first" },
        { label: "Full cutover", detail: "Remaining queues follow" },
      ],
    },
    process: [
      { title: "Document today", body: "Numbers, menus, queues, recordings and reports." },
      { title: "Design the new flows", body: "Where agents replace menus, and where people stay." },
      { title: "Build and connect", body: "Telephony, CRM, recording and reporting." },
      { title: "Pilot", body: "One queue moved and watched closely." },
      { title: "Complete the move", body: "Remaining queues moved in planned windows." },
    ],
    useCases: [
      { title: "Legacy IVR replacement", body: "Callers speak instead of pressing buttons.", photo: "telephony" },
      { title: "BPO platform changes", body: "Client lines moved without service gaps.", photo: "call-centers" },
      { title: "Bank contact centers", body: "Moves planned around verification and recording rules.", photo: "banking" },
      { title: "Clinic call lines", body: "Booking lines moved outside clinic hours.", photo: "healthcare" },
    ],
    faq: [
      { q: "Do we have to add voice agents?", a: "No, but most teams use a migration to replace IVR menus where agents serve callers better." },
      { q: "Will reporting break?", a: "We rebuild the reports you rely on and run them on both stacks during the pilot." },
      { q: "How long does a migration take?", a: "It depends on the number of queues and integrations. You get a plan with dates after discovery." },
      { q: "Can advisors keep their current tools?", a: "Where possible, yes. Where tools change, we test transfers and summaries with your team first." },
      { q: "When does the switch happen?", a: "Queue by queue, in windows planned around your traffic." },
      { q: "Can the new stack run on-premises?", a: "Yes, in our cloud, your private cloud or on your own servers." },
    ],
    related: ["platform-migration", "ai-contact-center", "sip-trunking"],
    seo: {
      title: "Contact center migration | LeapsDev",
      description:
        "Move your contact center to a new stack, replace legacy IVR with voice agents, and switch over queue by queue without dropped calls.",
    },
  },
];
