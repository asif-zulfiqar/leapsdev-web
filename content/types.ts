/* ===========================================================================
   Content shapes for the whole site (BRIEF v6). Copy lives in the sibling
   files; components only render it. An empty array hides its section.
   ======================================================================== */

import type { IconKey } from "@/lib/icons";

export type Link = { label: string; href: string; external?: boolean };
export type Cta = Link & { variant?: "primary" | "secondary" | "ghost" | "link" };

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
  useCases: { label: string; all: Link };
  company: { label: string; links: Link[] };
  cta: Cta;
  menuLabel: string; // mobile menu button
  menuTitle: string; // sheet title (screen readers)
};

export type Footer = {
  navLabel: string; // aria-label of the footer <nav>
  blurb: string;
  columns: { products: string; services: string; useCases: string; industries: string; company: string; contact: string };
  companyLinks: Link[];
  hoursLabel: string;
  officesLabel: string;
  copyright: string;
  /** The one honesty line for every product screen on the site (REDESIGN-V2 §4). */
  sampleNote: string;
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
  faq: { q: string; a: string }[];
  /** Live / beta products link out; coming-soon products get the waitlist instead. */
  ctas: Cta[];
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
  /** Label on sample transcripts, so nobody mistakes them for recordings. */
  sampleLabel: string;
  speakers: { caller: string; agent: string };
  /** Coming soon: hero buttons (waitlist anchor + talk to us). */
  comingSoonCtas: [Cta, Cta];
  /** Private beta: the hero form. */
  earlyAccess: { title: string; body: string };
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
  | "agencies"
  | "debt-collection"
  | "logistics"
  | "education"
  | "travel-hospitality"
  | "retail"
  | "telecom";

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
  /** Six to nine questions (accordion + FAQPage JSON-LD). */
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
export type DeploymentId = "cloud" | "private-cloud" | "on-prem";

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
  /** Three cards; `href` where a page covers that kind of call in full. */
  useCases: { icon: IconKey; title: string; body: string; href?: string }[];
  deployment: string;
  /** The deployment options (content/home.ts, onPrem.options) that `deployment` names. */
  runsOn: DeploymentId[];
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
   Use cases (content/use-cases.ts): one page per kind of call, at /use-cases/[slug]
   ------------------------------------------------------------------------ */
export type UseCase = {
  slug: string;
  name: string;
  icon: IconKey;
  /** The photo on its card and in its hero: people who take these calls. */
  image: Photo;
  /** One line for menus and lists. */
  line: string;
  /** Hero sentence, written to "you". */
  summary: string;
  /** A fictional call, played through the steps of `flow`. */
  sampleCall: SampleCall;
  /** How the call runs: five steps on a timeline. `lines` is how many lines of the sample call each step covers. */
  flow: { title: string; body: string; nodes: { label: string; detail: string; lines: number }[] };
  /** What the agent does on these calls. */
  tasks: { title: string; body: string }[];
  /** The systems it needs to reach, named generically (never a vendor). */
  integrations: { name: string; body: string }[];
  industries: string[]; // Industry slugs
  services: string[]; // Service slugs
  products: string[]; // Product slugs
  /** Four questions (accordion + FAQPage JSON-LD). */
  faq: { q: string; a: string }[];
  seo: Seo;
};

export type UseCasesCopy = {
  breadcrumb: string; // "Use cases"
  /** The /use-cases index page. */
  index: { seo: Seo; eyebrow: string; title: string; lede: string };
  /** Eyebrow labels (numbered by the template). */
  labels: Record<"sampleCall" | "flow" | "tasks" | "integrations" | "industries" | "related" | "faq", string>;
  /** Two-part headlines. */
  titles: Record<"sampleCall" | "tasks" | "integrations" | "industries" | "related" | "faq", string>;
  sampleLede: string;
  integrationsColumns: { system: string; role: string };
  productsTitle: string;
  heroCtas: [Cta, Cta];
  viewLabel: string;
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
  /** Tiles for the featured industries; every other industry is listed as a link under them. */
  industries: SectionCopy & { viewLabel: string; featured: string[]; moreLabel: string };
  how: SectionCopy & { steps: Step[]; note: string };
  statement: { text: string };
  faq: SectionCopy & {
    items: { question: string; answer: string }[];
    /** Side panel next to the accordion. */
    help: { title: string; body: string; cta: Cta };
  };
};

/* ---------------------------------------------------------------------------
   Pages (content/pages.ts)
   ------------------------------------------------------------------------ */
type PageIntro = { seo: Seo; title: string; lede: string };
type PageSteps = { title: string; steps: { title: string; body: string }[] };

export type AboutPage = PageIntro & {
  what: { title: string; statement: string };
  how: PageSteps;
  where: { title: string };
};

export type ContactPage = PageIntro & {
  next: PageSteps;
  formTitle: string;
  labels: { email: string; phone: string; whatsapp: string; hours: string; offices: string };
};

/** /privacy and /terms: titled sections of paragraphs. */
export type LegalPage = PageIntro & { updated: string; blocks: { title: string; body: string[] }[] };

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

export type Forms = { endpoint: string; contact: FormCopy; waitlist: FormCopy; quote: FormCopy; earlyAccess: FormCopy; sales: FormCopy };
