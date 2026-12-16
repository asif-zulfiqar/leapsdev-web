import { photos } from "./photos";
import { productName } from "./products";
import type { IndustriesCopy, Industry } from "./types";

/* Industries (BRIEF §2), each with its own page at /industries/[slug]. */

export const industriesCopy: IndustriesCopy = {
  breadcrumb: "Industries",
  labels: { sampleCall: "Sample call", useCases: "Use cases", deployment: "Where it runs", services: "Services", faq: "FAQ" },
  titles: {
    sampleCall: "A call on your line. Start to finish.",
    useCases: "Where voice agents fit. On the calls you take today.",
    services: "The services we'd use. One team, one stack.",
    faq: "Questions teams ask. Straight answers.",
  },
  sampleLede: "You can read what the agent says, checks and does, step by step.",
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
    sampleCall: {
      id: "call-centers",
      label: "Sample call",
      context: "Overflow line, after hours",
      lines: [
        { who: "agent", text: "Thanks for calling. The team is closed, but I can help. What's the call about?" },
        { who: "caller", text: "I was charged twice for my subscription this month." },
        { who: "agent", text: "Sorry about that. Can I take the email on your account?" },
        { who: "caller", text: "Sure. It's the address on my last bill." },
        { who: "action", text: "Account found and caller verified" },
        { who: "agent", text: "I can see both charges. I've flagged the duplicate for a refund." },
        { who: "action", text: "Refund request logged in your ticketing system" },
        { who: "caller", text: "Will someone confirm it?" },
        { who: "agent", text: "Yes. An advisor will email you tomorrow morning, with the case notes attached." },
        { who: "action", text: "Case queued for the morning shift, with a summary" },
      ],
    },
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
    sampleCall: {
      id: "banking",
      label: "Sample call",
      context: "Card services line",
      lines: [
        { who: "agent", text: "Welcome to card services. How can I help today?" },
        { who: "caller", text: "I think I've lost my debit card." },
        { who: "agent", text: "Let's protect your account first. Please confirm your date of birth and postcode." },
        { who: "caller", text: "The twelfth of May, and it's the postcode on my account." },
        { who: "action", text: "Caller verified with your security checks" },
        { who: "agent", text: "Thanks. I've frozen the card, so no new payments can go through." },
        { who: "action", text: "Card frozen in the card system" },
        { who: "caller", text: "Can you send me a new one?" },
        { who: "agent", text: "Yes. A replacement is on its way to your home address." },
        { who: "action", text: "Replacement card ordered" },
      ],
    },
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
    sampleCall: {
      id: "insurance",
      label: "Sample call",
      context: "Claims line, first notice of loss",
      lines: [
        { who: "caller", text: "Someone hit my car in a car park this morning." },
        { who: "agent", text: "I'm sorry to hear that. Is anyone hurt?" },
        { who: "caller", text: "No, it's just the rear bumper." },
        { who: "agent", text: "Good. Can I have the email on your policy?" },
        { who: "caller", text: "Yes, it's my personal email." },
        { who: "action", text: "Policy found and caller verified" },
        { who: "agent", text: "Thanks. Where and when did it happen?" },
        { who: "caller", text: "At the supermarket, around nine." },
        { who: "action", text: "Claim opened with the details captured" },
        { who: "agent", text: "Your claim is open. A handler will call you today, and you can send photos by text." },
      ],
    },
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
    sampleCall: {
      id: "healthcare",
      label: "Sample call",
      context: "Clinic appointment line",
      lines: [
        { who: "caller", text: "I need a follow-up appointment after my blood test." },
        { who: "agent", text: "I can help. Can I have your full name and date of birth?" },
        { who: "caller", text: "Alex Morgan, the second of July." },
        { who: "action", text: "Patient matched in your scheduling system" },
        { who: "agent", text: "Thanks, Alex. The clinic has Wednesday at ten or Thursday at three." },
        { who: "caller", text: "Thursday works." },
        { who: "action", text: "Appointment booked and reminder scheduled" },
        { who: "agent", text: "You're booked. We'll text you a reminder the day before." },
      ],
    },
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
    sampleCall: {
      id: "agencies",
      label: "Sample call",
      context: "A client's booking line, under the client's brand",
      lines: [
        { who: "agent", text: "Thanks for calling. I can book a visit or answer questions about our services." },
        { who: "caller", text: "My boiler stopped working. Can someone come out?" },
        { who: "agent", text: "Yes. What's the address for the visit?" },
        { who: "caller", text: "The flat above the bakery on Mill Street." },
        { who: "action", text: "Service area checked for the address" },
        { who: "agent", text: "We cover that area. The earliest slot is tomorrow morning. Shall I book it?" },
        { who: "caller", text: "Yes, please." },
        { who: "action", text: "Visit booked in the client's calendar" },
        { who: "agent", text: "Booked. You'll get a confirmation text in a moment." },
      ],
    },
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
