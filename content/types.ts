import type { IconKey } from "@/lib/icons";

/* ---------------------------------------------------------------------------
   Shared
   ------------------------------------------------------------------------ */
export type Link = { label: string; href: string; external?: boolean };
export type Cta = Link & { variant?: "primary" | "secondary" };

/** Every content section that renders an eyebrow + H2. */
export type SectionMeta = { id: string; eyebrow: string; title: string; lede?: string };

/** Site-wide facts reused by nav, contact and footer (single source). */
export type Site = {
  name: string;
  legalName: string;
  url: string;
  /** Dark-text logo for light sections. */
  logo: { src: string; alt: string; width: number; height: number };
  /** Light-text logo (same size) for dark sections and the footer. */
  logoLight: string;
  email: string;
  phones: { label: string; display: string; e164: string }[]; // tel: links
  whatsapp: { label: string; display: string; digits: string }; // wa.me link
  hours: { days: string; time: string }[];
  offices: { city: string; region: string }[];
};

/* ---------------------------------------------------------------------------
   Call scripts. Sample data only, clearly fictional, never presented as clients.
   ------------------------------------------------------------------------ */
export type CallLine = {
  speaker: "agent" | "caller";
  text: string;
  /** Extra pause before this line, on top of the default typing rhythm. */
  pauseMs?: number;
  /** Checklist item ids completed once this line has played. */
  ticks?: string[];
};

export type CallScript = {
  id: string;
  direction: "inbound" | "outbound";
  /** phone: use the fictional 555-01xx range. */
  contact: { name: string; phone: string; context: string };
  checklistTitle: string;
  checklist: { id: string; label: string }[];
  lines: CallLine[];
  outcome: { label: string; detail: string };
};

/** Labels inside the call mockup UI (shared by the hero orb and the voice demo). */
export type CallUi = {
  connecting: string;
  live: string;
  ended: string;
  agent: string; // speaker label for the AI side
  calling: string; // agent status on outbound calls
  answering: string; // agent status on inbound calls
  recording: string;
  transcribing: string;
};

/* ---------------------------------------------------------------------------
   Navigation
   ------------------------------------------------------------------------ */
export type Nav = {
  skip: string; // "Skip to content" link for keyboard users
  label: string; // aria-label of the <nav>
  servicesLabel: string; // mega menu reads services.items
  servicesAll: Link;
  productsLabel: string; // dropdown reads products.items
  companyLabel: string;
  company: Link[];
  links: Link[];
  cta: Cta;
  menuLabel: string; // mobile menu button
  menuTitle: string; // sheet title (screen readers)
};

/* ---------------------------------------------------------------------------
   Sections (BRIEF §4 order)
   ------------------------------------------------------------------------ */
export type Hero = {
  /** Pill above the H1. */
  eyebrow: Link;
  /** The page's only H1: a fixed first line + a second line that cycles through complete phrases.
   *  "sr" is the full sentence for screen readers (the animated lines are aria-hidden). */
  title: { lead: string; rotate: string[]; sr: string };
  lede: string;
  ctas: [Cta, Cta];
  /** Script that drives the hero voice orb (and its live caption). */
  call: CallScript;
  /** Chips orbiting the voice orb: the layers of the stack. */
  chips: { label: string; icon: IconKey }[];
};

/** Layered diagram: audio in at the top, actions in enterprise systems at the bottom. */
export type VoiceStack = SectionMeta & {
  inLabel: string;
  outLabel: string;
  /** Label on the bracket that spans every layer. */
  bracket: string;
  layers: { id: string; icon: IconKey; name: string; tags: string[]; body: string }[];
};

/** Mini visual inside a bento cell or step panel. Sample data only, no numbers. */
export type FlowVisual = { kind: "flow"; nodes: { label: string; icon: IconKey }[] };
export type ConnectVisual = { kind: "connect"; center: string; tools: { name: string; icon: IconKey }[] };
export type OwnershipVisual = { kind: "ownership"; tree: { name: string; depth: number }[]; badge: string };
export type StatusRowsVisual = { kind: "status"; rows: { label: string; status: string }[] };

/** A dashed boundary (a network, a cloud) with the stack's parts inside it. */
export type BoundaryVisual = { kind: "boundary"; label: string; parts: string[]; badge?: string };

export type ServiceVisual =
  | FlowVisual
  | ConnectVisual
  | BoundaryVisual
  | { kind: "calls"; rows: { label: string; direction: "in" | "out" | "test"; status: string }[] }
  | { kind: "models"; rows: { name: string; tag: string }[] }
  | { kind: "stream"; from: string; via: string; to: string; tags: string[] };

export type Service = {
  id: string;
  icon: IconKey;
  name: string;
  line: string;
  items: string[];
  visual: ServiceVisual;
};
export type Services = SectionMeta & { items: Service[] };

export type ProductMockup =
  | {
      kind: "opsode";
      title: string;
      /** "Bring your own" provider slots. */
      providers: { layer: string; value: string }[];
      modes: string[]; // e.g. no-code builder / REST API
      deploy: string[]; // e.g. cloud / on-prem
    }
  | { kind: "inference"; endpoint: string; models: { name: string; icon: IconKey }[] }
  | { kind: "models"; models: { name: string; tag: string }[] };

export type Product = {
  id: "opsode" | "inference" | "models";
  icon: IconKey;
  name: string;
  status: string;
  value: string;
  ctas: Cta[];
  mockup: ProductMockup;
};
export type Products = SectionMeta & { items: Product[] };

export type Enterprise = SectionMeta & {
  options: {
    id: string;
    icon: IconKey;
    name: string;
    body: string;
    /** Label on the boundary drawn around the stack in the card's diagram. */
    boundary: string;
    /** The boundary is the client's own (private cloud, on-prem). */
    yours: boolean;
  }[];
  /** Components drawn inside every boundary. */
  parts: string[];
  points: { icon: IconKey; title: string; body: string }[];
};

export type VoiceDemo = SectionMeta & {
  scenariosLabel: string;
  replayLabel: string;
  /** caption: screen-reader summary of the scripted call. */
  scenarios: { id: string; label: string; script: CallScript; caption: string }[];
};

export type Industries = SectionMeta & {
  items: { icon: IconKey; name: string; useCase: string }[];
};

/** Small animated visual inside each "How we work" step panel. Sample data only. */
export type HowVisual =
  | { kind: "brief"; title: string; slot: string; confirm: string }
  | FlowVisual
  | ConnectVisual
  | { kind: "monitor"; title: string; rows: { name: string; status: string }[]; trendLabel: string };

export type HowWeWork = SectionMeta & {
  steps: { title: string; body: string; visual: HowVisual }[]; // rendered as 01..04
  note: string;
};

/** Mini visual in each "Why LeapsDev" bento cell. No numbers anywhere. */
export type WhyVisual =
  | { kind: "team"; center: string; roles: { label: string; icon: IconKey }[] }
  | { kind: "tools"; tools: string[] }
  | { kind: "migration"; from: string; to: string; status: string }
  | StatusRowsVisual
  | OwnershipVisual;

export type WhyLeapsDev = SectionMeta & {
  items: { icon: IconKey; title: string; body: string; visual: WhyVisual }[];
};

/** Initials are derived from the name; no photos. Hidden while empty. */
export type Testimonials = SectionMeta & {
  items: { quote: string; name: string; role?: string }[];
};

export type Faq = SectionMeta & {
  items: { question: string; answer: string }[];
  /** Side panel next to the accordion. */
  help: { title: string; body: string; cta: Cta };
};

export type FormFieldName = "name" | "email" | "phone" | "company" | "projectType" | "details";
export type FormField = {
  name: FormFieldName;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required: boolean;
  placeholder?: string;
  autoComplete?: string;
};

/** Final CTA + contact: the closing headline sits above the form. */
export type Contact = SectionMeta & {
  channelsTitle: string;
  hoursTitle: string;
  officesTitle: string;
  /** Labels for the channel rows (numbers and email come from site). */
  emailLabel: string;
  form: {
    fields: FormField[];
    projectTypes: string[];
    selectPlaceholder: string;
    requiredHint: string;
    /** Web3Forms endpoint; the access key comes from NEXT_PUBLIC_WEB3FORMS_KEY (never in content). */
    endpoint: string;
    /** Email subject; {name} is replaced with the sender's name. */
    subject: string;
    submitLabel: string;
    sendingLabel: string;
    /** Replaces the form after a successful send; {name} is replaced. */
    successMessage: string;
    /** Send failed (network or Web3Forms error). */
    errorMessage: string;
    /** NEXT_PUBLIC_WEB3FORMS_KEY is not set in this build. */
    notConfiguredMessage: string;
    /** WhatsApp link shown with an error. */
    whatsappFallback: Link;
    /** Small secondary link under the button: "{prompt} {label}". */
    whatsappAlt: Link & { prompt: string };
    errors: { required: string; email: string; phone: string; summary: string };
  };
};

export type SocialIcon = "whatsapp" | "email" | "linkedin" | "instagram" | "facebook" | "x";

export type Footer = {
  blurb: string;
  socialsLabel: string;
  /** Only real profiles. Add LinkedIn / Instagram / Facebook / X URLs here when available. */
  socials: (Link & { icon: SocialIcon })[];
  columns: { title: string; links: Link[] }[];
  copyright: string;
  legal: Link[];
};

export type Seo = { title: string; description: string; ogImage: string };

export type HomeContent = {
  site: Site;
  seo: Seo;
  ui: { call: CallUi };
  nav: Nav;
  hero: Hero;
  stack: VoiceStack;
  services: Services;
  products: Products;
  enterprise: Enterprise;
  voiceDemo: VoiceDemo;
  industries: Industries;
  howWeWork: HowWeWork;
  why: WhyLeapsDev;
  testimonials: Testimonials;
  faq: Faq;
  contact: Contact;
  footer: Footer;
};
