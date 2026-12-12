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

/* Services: 9 groups, 29 pages at /services/[slug]. The copy for each group lives in content/services/.
   Facts only from BRIEF §1: no numbers, clients, certifications, prices or named competitors. */

export const servicesCopy: ServicesCopy = {
  seo: {
    title: "Voice AI engineering services | LeapsDev",
    description:
      "Voice agents, speech and model engineering, platform integrations, real-time and telephony engineering, migration, on-premises, audits and operations, from one team.",
  },
  eyebrow: "Services",
  title: "Voice AI engineering, layer by layer.",
  lede: "Nine disciplines, one team. Hire us for a single layer or hand over the whole call.",
  breadcrumb: "Services",
  heroCtas: [
    { label: "Book a demo", href: "/contact", variant: "primary" },
    { label: "Talk to an engineer", href: "#quote", variant: "secondary" },
  ],
  quote: {
    title: "Get a quote",
    body: "Tell us about your calls. An engineer reads every request and replies to set up a discovery call.",
  },
  introTitle: "What it is",
  layersLabel: "Where it sits in the voice stack",
  capabilitiesTitle: "What we build",
  processTitle: "How we deliver it",
  processCta: { label: "Book a demo", href: "/contact", variant: "primary" },
  useCasesTitle: "Where teams use it",
  relatedTitle: "Related services",
  productsTitle: "Related products",
  faqTitle: "Questions teams ask",
  closing: {
    title: "Tell us where your calls run today.",
    body: "We'll map the layer you need, or the whole call, on a free discovery call. Most projects start within 48 hours of it.",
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
    image: { src: "/images/services/agents", alt: "Open-plan contact center floor with people at their desks" },
    visual: "bubbles",
    products: ["opsode", "observability"],
  },
  {
    id: "speech-ai",
    name: "Speech & Model Engineering",
    line: "Speech and language models tuned to your callers and domain.",
    icon: "models",
    image: { src: "/images/services/speech", alt: "Studio microphone in a recording room" },
    visual: "waveform",
    products: ["inference"],
  },
  {
    id: "integrations",
    name: "Voice Platform Integrations",
    line: "Agent frameworks and hosted platforms, wired into your stack.",
    icon: "workflow",
    image: { src: "/images/services/integrations", alt: "Developer working at a screen in a dark room" },
    visual: "pipeline",
    products: ["opsode", "inference"],
  },
  {
    id: "real-time",
    name: "Real-Time Engineering",
    line: "Low-latency audio for browsers, apps and phone lines.",
    icon: "realtime",
    image: { src: "/images/services/real-time", alt: "Streaks of light from fiber optic strands" },
    visual: "packets",
    products: ["inference", "opsode"],
  },
  {
    id: "telephony",
    name: "Telephony & Integration",
    line: "Agents wired into your phone lines, dialers and CRM.",
    icon: "telephony",
    image: { src: "/images/services/telephony", alt: "Old telephone switchboard with patch cables" },
    visual: "callflow",
    products: ["opsode"],
  },
  {
    id: "migration",
    name: "Migration",
    line: "Change platforms without dropping calls.",
    icon: "migration",
    image: { src: "/images/services/migration", alt: "Server room aisle between rows of equipment racks" },
    visual: "migration",
    products: ["opsode", "observability"],
  },
  {
    id: "on-premises",
    name: "On-Premises",
    line: "The full stack on your servers or in your cloud account.",
    icon: "server",
    image: { src: "/images/services/on-premises", alt: "Server rack with rows of drives and green status lights" },
    visual: "rack",
    products: ["on-prem"],
  },
  {
    id: "advisory",
    name: "Advisory & Audits",
    line: "Know what to build, and what's breaking, before you spend.",
    icon: "checklist",
    image: { src: "/images/services/advisory", alt: "Two people planning at a whiteboard" },
    visual: "audit",
    products: ["observability"],
  },
  {
    id: "operate",
    name: "Operate & Scale",
    line: "We run, watch and tune your voice agents after launch.",
    icon: "support",
    image: { src: "/images/services/operate", alt: "Engineer working at a desk with several monitors" },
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
