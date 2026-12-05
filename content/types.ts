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
   Mockup data. Sample data only, clearly fictional, never presented as clients.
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

export type ChatMessage = { from: "customer" | "agent"; text: string; time: string };
export type FlowNode = { id: string; label: string; tool: string; icon: IconKey };
export type DocSource = { title: string; locator: string };

export type ProductMockup =
  | { kind: "call"; script: CallScript; caption: string }
  | {
      kind: "chat";
      channel: string;
      header: { title: string; subtitle: string };
      messages: ChatMessage[];
      capture: { label: string; fields: { label: string; value: string }[] };
    }
  | { kind: "flow"; trigger: string; nodes: FlowNode[]; status: string }
  | {
      kind: "docs";
      header: { title: string; subtitle: string };
      question: string;
      answer: string;
      sources: DocSource[];
    };

/* ---------------------------------------------------------------------------
   Sections (BRIEF §4 order)
   ------------------------------------------------------------------------ */
/** Labels inside the call mockup UI (shared by hero, product tab and voice demo). */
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

/** Labels inside the chat, flow and copilot mockups. */
export type MockupUi = {
  messagePlaceholder: string; // chat input
  askPlaceholder: string; // copilot input
  sourcesLabel: string;
  agentLabel: string; // sender name on copilot answers
  stepDone: string; // flow node status
};

export type Nav = {
  skip: string; // "Skip to content" link for keyboard users
  label: string; // aria-label of the <nav>
  productsLabel: string; // mega menu reads products.items
  productsAll: Link; // footer link inside the mega menu
  links: Link[];
  whatsappLabel: string; // aria-label for the icon button
  whatsappCta: string; // full-width button in the mobile menu
  cta: Cta;
  menuLabel: string; // mobile menu button
  menuTitle: string; // sheet title (screen readers)
};

export type Hero = {
  /** Shiny pill above the H1. */
  announcement: Link;
  /** The page's only H1: a fixed first line + a second line that cycles through complete phrases.
   *  "sr" is the full sentence for screen readers (the animated lines are aria-hidden). */
  title: { lead: string; rotate: string[]; sr: string };
  lede: string;
  ctas: [Cta, Cta];
  proof: { label: string; tools: string[] }; // mega-menu strip
  /** Script that drives the hero voice orb and the live-call showcase. */
  call: CallScript;
  /** Screen-reader description of the animated call mockup. */
  callCaption: string;
  /** Status chips orbiting the voice orb. */
  chips: { label: string; icon: IconKey }[];
};

/** The live-call mockup in a 3D frame that straightens on scroll. */
export type Showcase = SectionMeta;

export type ChannelIcon = "phone" | "whatsapp" | "chat" | "instagram";

/** Animated-beam diagram: channels → LeapsDev agent → tools. */
export type WorksWith = SectionMeta & {
  center: string;
  channelsLabel: string;
  toolsLabel: string;
  channels: { name: string; icon: ChannelIcon }[];
  tools: { name: string; kind: string; icon: IconKey }[];
};

export type Integrations = {
  label: string; // visually hidden heading
  items: { name: string; kind: "crm" | "automation" | "channel" }[];
};

export type ProductId = "voice" | "chat" | "automation" | "custom-ai";

export type Product = {
  id: ProductId;
  icon: IconKey;
  name: string;
  value: string;
  bullets: [string, string, string];
  cta: Cta;
  mockup: ProductMockup;
};
export type Products = SectionMeta & { items: Product[] };

export type VoiceDemo = SectionMeta & {
  scenariosLabel: string;
  replayLabel: string;
  /** caption: screen-reader summary of the scripted call. */
  scenarios: { id: string; label: string; script: CallScript; caption: string }[];
};

/** Small animated visual inside each "How we work" step panel. Sample data only. */
export type HowVisual =
  | { kind: "booking"; title: string; slot: string; confirm: string }
  | { kind: "flow"; nodes: string[] }
  | { kind: "connect"; center: string; tools: { name: string; icon: "crm" | "whatsapp" | "calendar" }[] }
  | { kind: "monitor"; title: string; rows: { name: string; status: string }[]; trendLabel: string };

export type HowWeWork = SectionMeta & {
  steps: { title: string; body: string; visual: HowVisual }[]; // rendered as 01..04
  note: string;
};

/** Mini visual in each "Why LeapsDev" bento cell. No numbers anywhere. */
export type WhyVisual =
  | { kind: "team"; center: string; roles: { label: string; icon: IconKey }[] }
  | { kind: "tools"; tools: string[] }
  | { kind: "roi"; bars: string[] }
  | { kind: "support"; rows: { label: string; status: string }[] }
  | { kind: "ownership"; tree: { name: string; depth: number }[]; badge: string };

export type WhyLeapsDev = SectionMeta & {
  items: { icon: IconKey; title: string; body: string; visual: WhyVisual }[];
};

export type Service = {
  icon: IconKey;
  name: string;
  line: string;
  items: [string, string, string];
};
export type EngagementModel = { name: string; body: string; points: string[]; cta: Cta };
export type BuildTeam = SectionMeta & {
  services: Service[];
  engagement: { title: string; lede?: string; models: EngagementModel[] };
};

export type Industries = SectionMeta & {
  items: { icon: IconKey; name: string; useCase: string }[];
};

/** Initials are derived from the name; no photos. */
export type Testimonials = SectionMeta & {
  items: { quote: string; name: string; role?: string }[];
};

export type Faq = SectionMeta & {
  items: { question: string; answer: string }[];
  /** Side panel next to the accordion. */
  help: { title: string; body: string; cta: Cta };
};

export type FinalCta = { title: string; lede?: string; primary: Cta; whatsapp: Cta };

export type FormFieldName = "name" | "email" | "phone" | "company" | "projectType" | "details";
export type FormField = {
  name: FormFieldName;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required: boolean;
  placeholder?: string;
  autoComplete?: string;
};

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
  ui: { call: CallUi; mockups: MockupUi };
  nav: Nav;
  hero: Hero;
  showcase: Showcase;
  worksWith: WorksWith;
  integrations: Integrations;
  products: Products;
  voiceDemo: VoiceDemo;
  howWeWork: HowWeWork;
  why: WhyLeapsDev;
  buildTeam: BuildTeam;
  industries: Industries;
  testimonials: Testimonials;
  faq: Faq;
  finalCta: FinalCta;
  contact: Contact;
  footer: Footer;
};
