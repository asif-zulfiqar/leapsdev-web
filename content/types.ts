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
  tagline: string;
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

/** Small interface strings used by shared components. */
export type UiCopy = {
  newTab: string; // screen-reader suffix on external links
  breadcrumbLabel: string;
};

/* ---------------------------------------------------------------------------
   Media
   ------------------------------------------------------------------------ */
/**
 * A photo in public/images. `src` is the path without the width suffix: the files are
 * `${src}-800.webp` and `${src}-1600.webp` (see scripts/fetch-images.mjs and docs/IMAGES.md).
 */
export type Photo = { src: string; alt: string };

/** The one product-UI mockup on the homepage: Opsode's agent builder (sample UI). */
export type BuilderMockup = {
  title: string;
  providers: { layer: string; value: string }[];
  modes: string[];
  deploy: string[];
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

/** Heading of a template section. The template numbers the eyebrow ("01 …") from the section's position. */
export type SectionHead = {
  eyebrow: string;
  /** Two-part headline: "Claim. Payoff." */
  title: string;
  /** One benefit line, written to "you". */
  lede: string;
};

/** A sample call, shown as a transcript. `action` lines are what the agent did in your systems. */
export type SampleCall = {
  id: string;
  label: string; // tab label
  context: string; // "Inbound support line"
  lines: {
    who: "caller" | "agent" | "action";
    text: string;
    /** Observe: a check against the script or a rule, shown beside the line. */
    check?: { ok: boolean; label: string };
  }[];
};

/**
 * One section of a product page. Each kind has its own visual device, so a page never repeats one.
 * The template alternates light and dark backgrounds and numbers the eyebrows.
 */
export type ProductSection =
  /** Tabbed sample calls (transcripts with the actions taken). */
  | { kind: "calls"; head: SectionHead; calls: SampleCall[] }
  /** One transcript checked line by line, with a scorecard beside it. */
  | { kind: "scored-call"; head: SectionHead; call: SampleCall; scorecardTitle: string }
  /** Provider rows plugged into the product, beside the product frame. */
  | { kind: "providers"; head: SectionHead; rows: { icon: IconKey; layer: string; body: string }[] }
  /** Numbered steps on a line (a real sequence). */
  | { kind: "steps"; head: SectionHead; steps: { title: string; body: string }[] }
  /** Three giant words, each with a short list. */
  | { kind: "pillars"; head: SectionHead; items: { title: string; body: string; points: string[] }[] }
  /** Bento of features with icons. */
  | { kind: "features"; head: SectionHead; items: { icon: IconKey; title: string; body: string }[] }
  /** A ruled checklist beside the headline. */
  | { kind: "checklist"; head: SectionHead; items: { title: string; body: string }[] }
  /** Comparison columns: where it runs and who operates it. */
  | { kind: "options"; head: SectionHead; labels: { where: string; who: string }; options: { icon: IconKey; name: string; where: string; who: string; body: string }[] }
  /** Industry pages it's made for (links). */
  | { kind: "industries"; head: SectionHead; slugs: string[] }
  /** Big-type rows of audiences. */
  | { kind: "audience"; head: SectionHead; items: { icon: IconKey; title: string; body: string }[] }
  /** Wordmark tiles of what it works with (names set as text, never as logos). */
  | { kind: "integrations"; head: SectionHead; items: { name: string; body: string }[] }
  /** A table of what you can pick per layer. */
  | { kind: "catalog"; head: SectionHead; labels: { layer: string; options: string }; rows: { layer: string; options: string[] }[] }
  /** A diagram drawn for the product. Labels come from content; the drawing is chosen by `diagram`. */
  | { kind: "diagram"; head: SectionHead; diagram: ProductDiagram; labels: string[]; caption?: string }
  /** A grid of use cases, one icon each. */
  | { kind: "use-cases"; head: SectionHead; items: { icon: IconKey; title: string; body: string }[] }
  /** Price plans side by side. The featured plan is set dark. Prices are only ever ones the product states. */
  | { kind: "pricing"; head: SectionHead; plans: PricePlan[]; note: string };

export type PricePlan = {
  name: string;
  price: string;
  unit: string;
  body: string;
  items: string[];
  cta: Link;
  featured?: boolean;
};

/**
 * Product diagrams (components/products/diagrams.tsx) and the labels each expects, in order:
 * - stack: [boundary, ...layers inside (top first), ...the last two are "yours" (phone system, storage)]
 * - simulate: [...simulated callers, agent, report]
 * - trace: [...layers, the failure note]
 * - loop: [four steps of the loop]
 * - one-api: [your app, the API, ...six layers]
 * - routing: [request, router, primary, backup, failure note]
 * - workspaces: [console, ...client workspaces, what each holds]
 */
export type ProductDiagram = "stack" | "simulate" | "trace" | "loop" | "one-api" | "routing" | "workspaces";

export type Product = {
  /** Function-based and permanent: names are working names, a rename never changes the URL. */
  slug: string;
  name: string;
  status: ProductStatus;
  /** One line for menus, the footer and the homepage. */
  line: string;
  /** H1: a two-part headline ("Claim. Payoff."). The product name sits above it. */
  headline: string;
  /** Hero benefit line, written to "you". */
  summary: string;
  /** Homepage highlights (Opsode only). */
  capabilities?: { title: string; body: string }[];
  /** The page body, in order (FAQ and the closing form or band are added by the template). */
  sections: ProductSection[];
  faq: { q: string; a: string }[];
  /** Live / beta products link out; coming-soon products get the waitlist instead. */
  ctas: Cta[];
  /** Hero visual for products without a real screenshot or builder mockup. */
  visual?: ServiceVisualKey;
  /** Real product screenshot. Leave undefined to show the builder mockup (Opsode) or the visual. */
  screenshot?: { src: string; alt: string; width: number; height: number };
  /** Text in the frame's address bar. */
  frameLabel?: string;
  icon: IconKey;
  /** Shown in the product frame until a real screenshot exists. */
  mockup?: BuilderMockup;
  seo: Seo;
};

export type ProductsCopy = {
  statusLabel: Record<ProductStatus, string>;
  waitlistTitle: string;
  viewLabel: string; // link text to a product page
  breadcrumb: string; // "Products"
  /** Coming soon: says plainly that the page describes a plan. {name} is replaced. */
  plannedNote: string;
  /** Label on sample transcripts, so nobody mistakes them for recordings. */
  sampleLabel: string;
  speakers: { caller: string; agent: string };
  faq: SectionHead;
  /** Coming soon: hero buttons (waitlist anchor + talk to us). */
  comingSoonCtas: [Cta, Cta];
  waitlist: SectionHead;
  /** Private beta: the hero form. */
  earlyAccess: { title: string; body: string };
  /** Private beta: the closing band. {name} is replaced. */
  betaClosing: { title: string; body: string };
};

/* ---------------------------------------------------------------------------
   Services (content/services.ts)
   ------------------------------------------------------------------------ */
/** The animated hero visual of a service (components/services/service-visual.tsx). */
export type ServiceVisualKey =
  | "bubbles" // conversation between caller and agent
  | "waveform" // audio turning into text
  | "pipeline" // providers plugged into one pipeline
  | "packets" // packets routed between peers and a media server
  | "callflow" // calls flowing through the phone network
  | "migration" // blocks moving from A to B
  | "rack" // isometric server rack
  | "audit" // a trace being scanned and checked
  | "pulse" // live calls watched over time
  | "layers"; // your brand on top of our stack (white-label)

/** The six layers of the voice stack (same ids as the homepage stack). */
export type StackLayerId = "transport" | "audio" | "stt" | "llm" | "tts" | "telephony";

/** A photo from the library in content/photos.ts (files listed in docs/IMAGES.md). */
export type PhotoKey =
  | "server-room"
  | "call-centers"
  | "banking"
  | "insurance"
  | "healthcare"
  | "agencies";

export type ServiceGroup = {
  id: string;
  name: string;
  line: string;
  icon: IconKey;
  visual: ServiceVisualKey;
  /** Product slugs shown as "related products" on every service page in the group. */
  products: string[];
};

export type Service = {
  slug: string;
  group: string; // ServiceGroup.id
  name: string;
  /** One line for menus and lists. */
  line: string;
  /** Page hero sentence. */
  summary: string;
  visual: ServiceVisualKey;
  /** "What it is": two short paragraphs. */
  intro: [string, string];
  /** Layers of the voice stack this service works on (highlighted in the "what it is" diagram). */
  layers: StackLayerId[];
  /** Five capabilities (bento grid; the first one is the large card). */
  capabilities: { title: string; body: string }[];
  /** The service-specific diagram: a flow of 4–6 nodes, drawn in SVG. */
  flow: { title: string; body: string; nodes: { label: string; detail: string }[] };
  /** Five steps (sticky timeline). */
  process: { title: string; body: string }[];
  /** Four use cases. */
  useCases: { title: string; body: string }[];
  /** Six questions (accordion + FAQPage JSON-LD). */
  faq: { q: string; a: string }[];
  /** Related service slugs. */
  related: string[];
  /** Two-part headlines for this service, in place of the template defaults. */
  titles?: Partial<Record<"intro" | "capabilities" | "process" | "useCases" | "faq", string>>;
  seo: Seo;
};

export type ServicesCopy = {
  seo: Seo;
  eyebrow: string;
  title: string;
  lede: string;
  breadcrumb: string; // "Services"
  heroCtas: [Cta, Cta];
  quote: { title: string; body: string };
  /** Eyebrow labels of the template's sections (numbered by the template). */
  labels: Record<"intro" | "capabilities" | "flow" | "process" | "useCases" | "related" | "faq", string>;
  /** Default two-part headlines; a service can override them with `titles`. */
  titles: Record<"intro" | "capabilities" | "process" | "useCases" | "related" | "faq", string>;
  layersLabel: string;
  processCta: Cta;
  productsTitle: string;
  closing: { title: string; body: string; ctas: [Cta, Cta] };
  viewLabel: string;
};

/* ---------------------------------------------------------------------------
   Industries (content/industries.ts)
   ------------------------------------------------------------------------ */
export type Industry = {
  slug: string;
  name: string;
  icon: IconKey;
  image: Photo;
  /** One line for the homepage list and menus. */
  line: string;
  summary: string;
  /** A fictional call on this industry's line, shown as a transcript labelled "Sample call". */
  sampleCall: SampleCall;
  useCases: { title: string; body: string }[];
  deployment: string;
  /** Three to four questions (accordion + FAQPage JSON-LD). */
  faq: { q: string; a: string }[];
  services: string[]; // Service slugs
  products: string[]; // Product slugs
  seo: Seo;
};

export type IndustriesCopy = {
  breadcrumb: string; // "Industries"
  /** Eyebrow labels (numbered by the template). */
  labels: Record<"sampleCall" | "useCases" | "deployment" | "services" | "faq", string>;
  /** Two-part headlines. */
  titles: Record<"sampleCall" | "useCases" | "services" | "faq", string>;
  sampleLede: string;
  deploymentLink: Cta;
  productsTitle: string;
  heroCtas: [Cta, Cta];
};

/* ---------------------------------------------------------------------------
   Homepage (content/home.ts)
   ------------------------------------------------------------------------ */
export type SectionCopy = { id: string; eyebrow: string; title: string; lede?: string };

export type StackLayer = {
  id: string;
  icon: IconKey;
  name: string;
  /** Label on the plate in the isometric stack. */
  plate: string;
  /** Short token (mono). */
  token: string;
  body: string;
  tech: string[];
};

export type Step = { title: string; body: string };

export type HomeContent = {
  seo: Seo;
  hero: {
    /** Shiny pill above the H1. */
    eyebrow: Link;
    title: [string, string]; // two lines of the H1
    lede: string;
    ctas: [Cta, Cta];
    /** Static render of the 3D sphere: phones, reduced motion, and before the 3D chunk loads. */
    sphereFallback: { src: string; alt: string; width: number; height: number };
  };
  techStrip: {
    label: string;
    /** icon: a simple-icons export name (monochrome logo); without it the name is set as a mono wordmark. */
    items: { name: string; icon?: "siWebrtc" | "siLivekit" | "siAsterisk" }[];
  };
  stack: SectionCopy & {
    inLabel: string;
    outLabel: string;
    /** Label on the bracket that spans every layer. */
    bracket: string;
    columns: { layer: string; build: string; tech: string };
    layers: StackLayer[];
  };
  products: SectionCopy & { capabilitiesLabel: string };
  comingSoon: SectionCopy;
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
  statement: { text: string };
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
  /** Select only: options grouped under labels (rendered as <optgroup>). */
  groups?: { label: string; options: string[] }[];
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
  /** Small print under the button: "{before}{link}{after}" (the privacy policy and the form processor). */
  legal?: { before: string; link: Link; after: string };
  /** Optional secondary link under the button: "{prompt} {label}". */
  alt?: Link & { prompt: string };
  errors: { required: string; email: string; phone: string; summary: string };
};

export type Forms = { endpoint: string; contact: FormCopy; waitlist: FormCopy; quote: FormCopy; earlyAccess: FormCopy };
