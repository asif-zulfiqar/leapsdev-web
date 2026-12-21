import { advisory } from "./services/advisory";
import { integrations } from "./services/integrations";
import { migration } from "./services/migration";
import { onPremises } from "./services/on-premises";
import { operate } from "./services/operate";
import { realTime } from "./services/real-time";
import { speechAi } from "./services/speech-ai";
import { telephony } from "./services/telephony";
import { voiceAiAgents } from "./services/voice-ai-agents";
import type { Service, ServiceGroup, ServicesCopy } from "./types";

/* Services: 9 groups, 47 pages at /services/[slug]. The copy for each group lives in content/services/.
   Facts only from BRIEF §1: no numbers, clients, certifications or prices. Hosted platforms are named only
   on their integration pages. */

export const servicesCopy: ServicesCopy = {
  seo: {
    title: "Voice AI engineering services | LeapsDev",
    description:
      "Voice agents, speech and model engineering, platform integrations, real-time and telephony engineering, migration, on-premises, audits and operations, from one team.",
  },
  eyebrow: "Services",
  title: "Voice AI engineering, layer by layer. One team for the whole call.",
  lede: "You can hire us for a single layer or hand over the whole call.",
  breadcrumb: "Services",
  heroCtas: [
    { label: "Book a demo", href: "/contact", variant: "primary" },
    { label: "Talk to an engineer", href: "#quote", variant: "secondary" },
  ],
  quote: {
    title: "Get a quote",
    body: "An engineer reads every request and replies to set up a free discovery call.",
  },
  labels: {
    intro: "What it is",
    capabilities: "What we build",
    flow: "How a call runs",
    process: "How we deliver",
    useCases: "Where it's used",
    related: "Related",
    faq: "FAQ",
  },
  titles: {
    intro: "Built around your calls. Not a template.",
    capabilities: "What we build. And what you keep.",
    process: "Five steps to production. You see it work first.",
    useCases: "Where teams use it. On real call lines.",
    related: "Related services. Same team, same stack.",
    faq: "Questions teams ask. Straight answers.",
  },
  layersLabel: "Where it sits in the voice stack",
  processCta: { label: "Book a demo", href: "/contact", variant: "secondary" },
  productsTitle: "Related products",
  closing: {
    title: "Tell us where your calls run today. We'll map the rest.",
    body: "You get a free discovery call, and most projects start within 48 hours of it.",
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
    name: "Voice AI & Agents",
    line: "Inbound and outbound agents, built and tested on your calls.",
    icon: "agents",
    visual: "bubbles",
    products: ["opsode", "observability"],
  },
  {
    id: "speech-ai",
    name: "Speech & Model Engineering",
    line: "Speech and language models tuned to your callers and domain.",
    icon: "models",
    visual: "waveform",
    products: ["inference"],
  },
  {
    id: "integrations",
    name: "Voice Platform Integrations",
    line: "Agent frameworks and hosted platforms, wired into your stack.",
    icon: "workflow",
    visual: "pipeline",
    products: ["opsode", "inference"],
  },
  {
    id: "real-time",
    name: "Real-Time Engineering",
    line: "Low-latency audio for browsers, apps and phone lines.",
    icon: "realtime",
    visual: "packets",
    products: ["inference", "opsode"],
  },
  {
    id: "telephony",
    name: "Telephony & Integration",
    line: "Agents wired into your phone lines, dialers and CRM.",
    icon: "telephony",
    visual: "callflow",
    products: ["opsode"],
  },
  {
    id: "migration",
    name: "Migration",
    line: "Change platforms without dropping calls.",
    icon: "migration",
    visual: "migration",
    products: ["opsode", "observability"],
  },
  {
    id: "on-premises",
    name: "On-Premises",
    line: "The full stack on your servers or in your cloud account.",
    icon: "server",
    visual: "rack",
    products: ["on-prem"],
  },
  {
    id: "advisory",
    name: "Advisory & Audits",
    line: "Know what to build, and what's breaking, before you spend.",
    icon: "checklist",
    visual: "audit",
    products: ["observability"],
  },
  {
    id: "operate",
    name: "Operate & Scale",
    line: "We run, tune and staff your voice AI, during and after launch.",
    icon: "support",
    visual: "pulse",
    products: ["observability", "opsode"],
  },
];

/** Every service, in menu order (group by group). */
export const services: Service[] = [
  ...voiceAiAgents,
  ...speechAi,
  ...integrations,
  ...realTime,
  ...telephony,
  ...migration,
  ...onPremises,
  ...advisory,
  ...operate,
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const servicesInGroup = (groupId: string) => services.filter((s) => s.group === groupId);
export const groupById = (id: string) => serviceGroups.find((g) => g.id === id);
