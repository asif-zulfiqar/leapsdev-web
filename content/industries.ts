import { photos } from "./photos";
import { productName } from "./products";
import type { IndustriesCopy, Industry } from "./types";

/* Industries (BRIEF §2), each with its own page at /industries/[slug]. */

export const industriesCopy: IndustriesCopy = {
  breadcrumb: "Industries",
  labels: { useCases: "Use cases", deployment: "Where it runs", services: "Services", faq: "FAQ" },
  titles: {
    useCases: "Where voice agents fit. On the calls you take today.",
    services: "The services we'd use. One team, one stack.",
    faq: "Questions teams ask. Straight answers.",
  },
  deploymentLink: { label: "See deployment options", href: "/services/on-premises", variant: "secondary" },
  productsTitle: "Products",
  heroCtas: [
    { label: "Book a demo", href: "/contact", variant: "primary" },
    { label: "Explore services", href: "/services", variant: "secondary" },
  ],
};

export const industries: Industry[] = [
  {
    slug: "call-centers",
    icon: "headset",
    image: photos["call-centers"],
    name: "Call centers & BPOs",
    line: "Overflow, after-hours and first-line calls, handed to advisors when it matters.",
    summary:
      "You get agents that take the calls your advisors can't reach, and pass the rest on with context.",
    useCases: [
      { title: "Overflow and after-hours", body: "Calls answered when every advisor is busy or the floor is closed." },
      { title: "First-line triage", body: "The agent finds out why someone is calling and routes them to the right queue." },
      { title: "Outbound campaigns", body: "Reminders and follow-ups run by agents inside your dialer." },
    ],
    deployment:
      "Runs next to your current contact center platform, in our cloud, your private cloud or on your own servers.",
    faq: [
      { q: "Do voice agents replace our advisors?", a: "No. They take overflow, after-hours and first-line calls, and hand callers to an advisor with the context already captured." },
      { q: "Will it work with our current contact center platform?", a: "Yes. Agents run next to the platform and dialer you already have. We connect them over SIP and your platform's APIs." },
      { q: "Can we run it on our own servers?", a: "Yes. It runs in our cloud, your private cloud or on-premises." },
      { q: "How do we start?", a: "Book a free discovery call. We look at your call types and send a written plan within 48 hours." },
    ],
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
    image: photos["banking"],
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
    faq: [
      { q: "How are callers verified?", a: "Verification is a step in every flow. The agent runs your bank's own checks before it shares anything." },
      { q: "Does call data leave the bank?", a: "Not if you don't want it to. We deploy on-premises or in your private cloud, so audio and transcripts stay in your infrastructure." },
      { q: "Can it connect to our core systems?", a: "Yes. Agents read and write through the APIs and middleware you already run, with the access your teams approve." },
      { q: "How do we start?", a: "Book a free discovery call. We look at your call types and send a written plan within 48 hours." },
    ],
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
    image: photos["insurance"],
    name: "Insurance",
    line: "Claims intake, policy questions and renewal reminders, handled on the phone.",
    summary: "Voice agents that open claims, answer policy questions and chase renewals, inside your own systems.",
    useCases: [
      { title: "First notice of loss", body: "The agent takes the details of a new claim and opens it in your system." },
      { title: "Policy questions", body: "Cover, documents and status answered from your policy data." },
      { title: "Renewals", body: "Outbound reminders before a policy lapses." },
    ],
    deployment: "In your private cloud or on-premises, with the LLM tuned on your own policies.",
    faq: [
      { q: "Can the agent open a claim?", a: "Yes. It takes the details of a new claim on the call and opens it in your claims system." },
      { q: "Will it answer from our own policies?", a: "Yes. The agent answers from your policy data, and the LLM can be tuned on your own documents." },
      { q: "Where does it run?", a: "In your private cloud or on-premises, so policy and claim data stay with you." },
      { q: "How do we start?", a: "Book a free discovery call. We look at your call types and send a written plan within 48 hours." },
    ],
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
    image: photos["healthcare"],
    name: "Healthcare",
    line: "Appointments, reminders and patient enquiries, with patient data kept in-house.",
    summary: "Voice agents for scheduling and patient calls, deployed where patient data is allowed to live.",
    useCases: [
      { title: "Appointment scheduling", body: "Bookings, changes and cancellations straight into your calendar system." },
      { title: "Reminders", body: "Outbound reminders before appointments." },
      { title: "Patient enquiries", body: "Opening hours, directions and routine questions answered on the first call." },
    ],
    deployment: "On-premises or in your private cloud, so patient audio and records stay in your infrastructure.",
    faq: [
      { q: "Can it book into our scheduling system?", a: "Yes. Bookings, changes and cancellations go straight into your calendar or scheduling system through its API." },
      { q: "Where is patient data kept?", a: "Where you decide. We deploy on-premises or in your private cloud, so patient audio and records stay in your infrastructure." },
      { q: "Does it give medical advice?", a: "No. Agents handle scheduling, reminders and routine questions, and pass anything clinical to your staff." },
      { q: "How do we start?", a: "Book a free discovery call. We look at your call types and send a written plan within 48 hours." },
    ],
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
    image: photos["agencies"],
    name: "Agencies",
    line: "Voice AI you sell to your clients under your own brand.",
    summary: "You sell voice agents to clients under your own brand, on a stack you don't maintain.",
    useCases: [
      { title: "Agents for your clients", body: "Set up voice agents for each client without building the stack yourself." },
      { title: "Your brand", body: "Clients deal with your agency from first call to renewal." },
      { title: "More clients, same stack", body: "Add clients and agents as you sell them." },
    ],
    deployment: "On our cloud by default, or in a private cloud when a client needs it.",
    faq: [
      { q: "Can we sell it under our own brand?", a: `That's the plan for ${productName("white-label")}, which is coming soon. Today we build and run client agents for agencies as a service.` },
      { q: "Do we need engineers on our side?", a: "No. We handle the stack; your team owns the client relationship." },
      { q: "Can a client get a private deployment?", a: "Yes. When a client needs it, their agents can run in a private cloud." },
      { q: "How do we start?", a: "Book a free discovery call. We look at what your clients need and send a written plan within 48 hours." },
    ],
    services: ["custom-voice-agents", "agent-testing", "platform-migration"],
    products: ["white-label", "opsode"],
    seo: {
      title: "Voice AI for agencies | LeapsDev",
      description: "Build and resell voice agents under your own brand on the LeapsDev stack.",
    },
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
