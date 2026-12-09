/* ===========================================================================
   Content shapes for the whole site (BRIEF v6). Copy lives in the sibling
   files; components only render it. An empty array hides its section.
   ======================================================================== */

import type { IconKey } from "@/lib/icons";

export type Link = { label: string; href: string; external?: boolean };
export type Cta = Link & { variant?: "primary" | "secondary" | "link" };

/* ---------------------------------------------------------------------------
   Site-wide (content/site.ts)
   ------------------------------------------------------------------------ */
export type Site = {
  name: string;
  legalName: string;
  tagline: string; // "The Frontier AI Company"
  url: string;
  logo: { src: string; alt: string; width: number; height: number };
  /** Light-text logo, same size, for the dark site. */
  logoLight: string;
  email: string;
  phones: { label: string; display: string; e164: string }[]; // tel: links
  whatsapp: { label: string; display: string; digits: string }; // wa.me link
  hours: { days: string; time: string }[];
  offices: { city: string; region: string }[];
};

export type Seo = { title: string; description: string };

/* ---------------------------------------------------------------------------
   Mockup data (sample UI only, never presented as clients)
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

/** Labels inside the call UI (the hero orb's live caption). */
export type CallUi = {
  connecting: string;
  live: string;
  ended: string;
  agent: string;
  calling: string;
  answering: string;
  recording: string;
  transcribing: string;
};

export type FlowVisual = { kind: "flow"; nodes: { label: string; icon: IconKey }[] };
export type ConnectVisual = { kind: "connect"; center: string; tools: { name: string; icon: IconKey }[] };
/** A dashed boundary (a network, a cloud) with the stack's parts inside it. */
export type BoundaryVisual = { kind: "boundary"; label: string; parts: string[]; badge?: string };

/** Mini visual in a services bento cell. */
export type ServiceVisual =
  | FlowVisual
  | ConnectVisual
  | BoundaryVisual
  | { kind: "calls"; rows: { label: string; direction: "in" | "out" | "test"; status: string }[] }
  | { kind: "models"; rows: { name: string; tag: string }[] }
  | { kind: "stream"; from: string; via: string; to: string; tags: string[] };

/** Visual inside each "How we work" step panel. */
export type HowVisual =
  | { kind: "brief"; title: string; slot: string; confirm: string }
  | FlowVisual
  | ConnectVisual
  | { kind: "monitor"; title: string; rows: { name: string; status: string }[]; trendLabel: string };

/** Mockup in each product bento cell: enterprise voice AI UI, sample data only. */
export type ProductMockup =
  | {
      kind: "builder"; // Opsode: agent builder with bring-your-own providers
      title: string;
      providers: { layer: string; value: string }[];
      modes: string[];
      deploy: string[];
    }
  | {
      kind: "dashboard"; // On-Prem: agents running inside the client's data center
      title: string;
      location: string;
      rows: { name: string; status: string }[];
    }
  | {
      kind: "qa"; // Observe: call QA scorecard
      title: string;
      call: string;
      checks: { label: string; pass: boolean }[];
      verdict: string;
    }
  | { kind: "brands"; title: string; brands: string[]; poweredBy: string } // White-label
  | ConnectVisual; // Inference: one API → the models

/** Small interface strings used by shared components. */
export type UiCopy = {
  newTab: string; // screen-reader suffix on external links
  breadcrumbLabel: string;
};

export type Nav = {
  skip: string; // "Skip to content"
  label: string; // aria-label of the <nav>
  products: { label: string; featuredLabel: string; moreLabel: string };
  services: { label: string; all: Link };
  industries: { label: string };
  company: { label: string; links: Link[] };
  cta: Cta;
  menuLabel: string; // mobile menu button
  menuTitle: string; // sheet title (screen readers)
};

export type Footer = {
  navLabel: string; // aria-label of the footer <nav>
  blurb: string;
  columns: { products: string; services: string; industries: string; company: string; contact: string };
  companyLinks: Link[];
  hoursLabel: string;
  officesLabel: string;
  copyright: string;
  legal: Link[];
};

/* ---------------------------------------------------------------------------
   Products (content/products.ts)
   ------------------------------------------------------------------------ */
export type ProductStatus = "private-beta" | "coming-soon";

export type Product = {
  slug: string;
  name: string;
  status: ProductStatus;
  /** One line for menus, the footer and the homepage. */
  line: string;
  /** Page hero sentence. */
  summary: string;
  /** "What it does" (private beta) / "What it will do" (coming soon). */
  capabilities: { title: string; body: string }[];
  audience: string[];
  /** Live / beta products link out; coming-soon products get the waitlist instead. */
  ctas: Cta[];
  /** Real product screenshot. Leave undefined to show an empty browser frame. */
  screenshot?: { src: string; alt: string; width: number; height: number };
  /** Text in the frame's address bar (only shown with a real screenshot). */
  frameLabel?: string;
  icon: IconKey;
  /** Shown in the bento cell when there is no real screenshot. */
  mockup: ProductMockup;
  seo: Seo;
};

export type ProductsCopy = {
  statusLabel: Record<ProductStatus, string>;
  capabilitiesTitle: Record<ProductStatus, string>;
  audienceTitle: string;
  waitlistTitle: string;
  viewLabel: string; // link text to a product page
};

/* ---------------------------------------------------------------------------
   Services (content/services.ts)
   ------------------------------------------------------------------------ */
export type ServiceGroup = { id: string; name: string; line: string; icon: IconKey; visual: ServiceVisual };

export type Service = {
  slug: string;
  group: string; // ServiceGroup.id
  name: string;
  /** One line for menus and lists. */
  line: string;
  /** Page hero sentence. */
  summary: string;
  points: string[];
  seo: Seo;
};

export type ServicesCopy = {
  seo: Seo;
  title: string;
  lede: string;
  pointsTitle: string;
  processTitle: string;
  relatedTitle: string;
  productsTitle: string;
};

/* ---------------------------------------------------------------------------
   Industries (content/industries.ts)
   ------------------------------------------------------------------------ */
export type Industry = {
  slug: string;
  name: string;
  icon: IconKey;
  /** One line for the homepage list and menus. */
  line: string;
  summary: string;
  useCases: { title: string; body: string }[];
  deployment: string;
  services: string[]; // Service slugs
  products: string[]; // Product slugs
  seo: Seo;
};

export type IndustriesCopy = {
  useCasesTitle: string;
  deploymentTitle: string;
  servicesTitle: string;
  productsTitle: string;
};

/* ---------------------------------------------------------------------------
   Homepage (content/home.ts)
   ------------------------------------------------------------------------ */
export type SectionCopy = { id: string; eyebrow: string; title: string; lede?: string };

export type StackLayer = {
  id: string;
  icon: IconKey;
  name: string;
  /** Short token for the hero strip (mono). */
  token: string;
  body: string;
  tech: string[];
};

export type Step = { title: string; body: string; visual: HowVisual };

export type HomeContent = {
  seo: Seo;
  ui: { call: CallUi };
  hero: {
    /** Shiny pill above the H1. */
    eyebrow: Link;
    title: [string, string]; // two lines of the H1
    lede: string;
    ctas: [Cta, Cta];
    stripLabel: string; // aria-label of the stack strip
    /** Script that drives the voice orb and its live caption. */
    call: CallScript;
    /** Chips orbiting the orb: the layers of the stack. */
    chips: { label: string; icon: IconKey }[];
  };
  stack: SectionCopy & {
    inLabel: string;
    outLabel: string;
    /** Label on the bracket that spans every layer. */
    bracket: string;
    columns: { layer: string; build: string; tech: string };
    layers: StackLayer[];
  };
  products: SectionCopy & { comingSoonTitle: string };
  services: SectionCopy & { all: Cta };
  onPrem: SectionCopy & {
    points: { title: string; body: string; icon: IconKey }[];
    /** Deployment options: each drawn as the stack inside its boundary, with the comparison facts. */
    options: {
      id: string;
      icon: IconKey;
      name: string;
      boundary: string;
      yours: boolean;
      facts: { label: string; value: string }[];
    }[];
    /** Components drawn inside every boundary. */
    parts: string[];
    cta: Cta;
  };
  industries: SectionCopy & { viewLabel: string };
  how: SectionCopy & { steps: Step[]; note: string };
  faq: SectionCopy & {
    items: { question: string; answer: string }[];
    /** Side panel next to the accordion. */
    help: { title: string; body: string; cta: Cta };
  };
  contact: SectionCopy & {
    detailsTitle: string;
    emailLabel: string;
    hoursLabel: string;
    officesLabel: string;
  };
};

/* ---------------------------------------------------------------------------
   Pages (content/pages.ts)
   ------------------------------------------------------------------------ */
export type SimplePage = {
  seo: Seo;
  title: string;
  lede: string;
  blocks: { title: string; body: string[] }[];
};

/* ---------------------------------------------------------------------------
   Forms (content/forms.ts). Web3Forms; the key comes from NEXT_PUBLIC_WEB3FORMS_KEY.
   ------------------------------------------------------------------------ */
export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required: boolean;
  placeholder?: string;
  autoComplete?: string;
  options?: string[]; // select only
  /** Spans both columns on wide screens. */
  wide?: boolean;
};

export type FormCopy = {
  fields: FormField[];
  selectPlaceholder: string;
  requiredHint: string;
  /** Email subject; {name} and {product} are replaced. */
  subject: string;
  submitLabel: string;
  sendingLabel: string;
  /** Replaces the form after a successful send; {name} and {product} are replaced. */
  successMessage: string;
  errorMessage: string;
  notConfiguredMessage: string;
  /** Fallback link shown with an error. */
  fallback: Link;
  /** Optional secondary link under the button: "{prompt} {label}". */
  alt?: Link & { prompt: string };
  errors: { required: string; email: string; phone: string; summary: string };
};

export type Forms = { endpoint: string; contact: FormCopy; waitlist: FormCopy };
