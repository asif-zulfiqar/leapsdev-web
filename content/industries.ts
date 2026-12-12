import type { IndustriesCopy, Industry } from "./types";

/* Industries (BRIEF §2), each with its own page at /industries/[slug]. */

export const industriesCopy: IndustriesCopy = {
  useCasesTitle: "Where voice agents fit",
  deploymentTitle: "Where it runs",
  servicesTitle: "Services",
  productsTitle: "Products",
};

export const industries: Industry[] = [
  {
    slug: "call-centers",
    icon: "headset",
    image: { src: "/images/industries/call-centers", alt: "Contact center team working at their desks with headsets" },
    name: "Call centers & BPOs",
    line: "Overflow, after-hours and first-line calls, handed to advisors when it matters.",
    summary:
      "Voice agents that take the calls your advisors can't get to, and pass the rest on with the context already captured.",
    useCases: [
      { title: "Overflow and after-hours", body: "Calls answered when every advisor is busy or the floor is closed." },
      { title: "First-line triage", body: "The agent finds out why someone is calling and routes them to the right queue." },
      { title: "Outbound campaigns", body: "Reminders and follow-ups run by agents inside your dialer." },
    ],
    deployment:
      "Runs next to your current contact center platform, in our cloud, your private cloud or on your own servers.",
    services: ["ai-contact-center", "dialer-integration", "contact-center-migration"],
    products: ["on-prem", "observability"],
    seo: {
      title: "Voice AI for call centers and BPOs | LeapsDev",
      description: "Voice agents for overflow, after-hours and first-line calls, working next to your advisors.",
    },
  },
  {
    slug: "banking",
    icon: "bank",
    image: { src: "/images/industries/banking", alt: "Interior of a bank branch" },
    name: "Banking",
    line: "Card services, balance enquiries and payment reminders, with verification in the flow.",
    summary:
      "Voice agents for banking lines, with caller verification built into every flow and call data kept inside the bank.",
    useCases: [
      { title: "Card services", body: "Lost and stolen cards blocked, replacements ordered, all after verification." },
      { title: "Balance and transaction enquiries", body: "Answered on the call, once the caller is verified." },
      { title: "Payment reminders", body: "Outbound reminders that confirm the right person before they say anything." },
    ],
    deployment: "On-premises or in your private cloud, so audio and transcripts never leave the bank's infrastructure.",
    services: ["custom-voice-agents", "on-premises", "crm-integration"],
    products: ["on-prem", "observability"],
    seo: {
      title: "Voice AI for banking | LeapsDev",
      description: "Voice agents for card services, enquiries and reminders, deployed on-premises or in your private cloud.",
    },
  },
  {
    slug: "insurance",
    icon: "insurance",
    image: { src: "/images/industries/insurance", alt: "Colleagues reviewing documents in an office" },
    name: "Insurance",
    line: "Claims intake, policy questions and renewal reminders, handled on the phone.",
    summary: "Voice agents that open claims, answer policy questions and chase renewals, inside your own systems.",
    useCases: [
      { title: "First notice of loss", body: "The agent takes the details of a new claim and opens it in your system." },
      { title: "Policy questions", body: "Cover, documents and status answered from your policy data." },
      { title: "Renewals", body: "Outbound reminders before a policy lapses." },
    ],
    deployment: "In your private cloud or on-premises, with the LLM tuned on your own policies.",
    services: ["custom-voice-agents", "private-cloud", "llm-fine-tuning"],
    products: ["on-prem"],
    seo: {
      title: "Voice AI for insurance | LeapsDev",
      description: "Voice agents for claims intake, policy questions and renewals, in your private cloud or on-premises.",
    },
  },
  {
    slug: "healthcare",
    icon: "clinic",
    image: { src: "/images/industries/healthcare", alt: "Hospital corridor with staff" },
    name: "Healthcare",
    line: "Appointments, reminders and patient enquiries, with patient data kept in-house.",
    summary: "Voice agents for scheduling and patient calls, deployed where patient data is allowed to live.",
    useCases: [
      { title: "Appointment scheduling", body: "Bookings, changes and cancellations straight into your calendar system." },
      { title: "Reminders", body: "Outbound reminders before appointments." },
      { title: "Patient enquiries", body: "Opening hours, directions and routine questions answered on the first call." },
    ],
    deployment: "On-premises or in your private cloud, so patient audio and records stay in your infrastructure.",
    services: ["custom-voice-agents", "on-premises", "custom-stt"],
    products: ["on-prem", "observability"],
    seo: {
      title: "Voice AI for healthcare | LeapsDev",
      description: "Voice agents for scheduling, reminders and patient enquiries, deployed on-premises or in your private cloud.",
    },
  },
  {
    slug: "agencies",
    icon: "agency",
    image: { src: "/images/industries/agencies", alt: "Agency team working together around a table" },
    name: "Agencies",
    line: "Voice AI you sell to your clients under your own brand.",
    summary: "Build and sell voice agents to your clients under your own brand, on a stack you don't have to maintain.",
    useCases: [
      { title: "Agents for your clients", body: "Set up voice agents for each client without building the stack yourself." },
      { title: "Your brand", body: "Clients deal with your agency from first call to renewal." },
      { title: "More clients, same stack", body: "Add clients and agents as you sell them." },
    ],
    deployment: "On our cloud by default, or in a private cloud when a client needs it.",
    services: ["custom-voice-agents", "agent-testing", "platform-migration"],
    products: ["white-label", "opsode"],
    seo: {
      title: "Voice AI for agencies | LeapsDev",
      description: "Build and resell voice agents under your own brand on the LeapsDev stack.",
    },
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
