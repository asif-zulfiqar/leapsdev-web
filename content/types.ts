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

export type Product = {
  /** Function-based and permanent: names are working names, a rename never changes the URL. */
  slug: string;
  name: string;
  status: ProductStatus;
  /** One line for menus, the footer and the homepage. */
  line: string;
  /** Page hero sentence. */
  summary: string;
  /** "What it does" (private beta) / "What it will do" (coming soon). */
  capabilities: { title: string; body: string }[];
  /** "How it works": a flow of 4–6 nodes (drawn like the service flows). */
  flow: { title: string; body: string; nodes: { label: string; detail: string }[] };
  /** Who it's for: three audiences, each with a photo from content/photos.ts. */
  audience: { title: string; body: string; photo: PhotoKey }[];
  /** How it relates to our services: one sentence, then the service slugs. */
  servicesNote: string;
  services: string[];
  faq: { q: string; a: string }[];
  /** Live / beta products link out; coming-soon products get the waitlist instead. */
  ctas: Cta[];
  /** Hero visual for products without a real screenshot or builder mockup. */
  visual?: ServiceVisualKey;
  /** Real product screenshot. Leave undefined to show the builder mockup (Opsode) or the visual. */
  screenshot?: { src: string; alt: string; width: number; height: number };
  /** Text in the frame's address bar (only shown with a real screenshot). */
  frameLabel?: string;
  icon: IconKey;
  /** Shown in the product frame until a real screenshot exists. */
  mockup?: BuilderMockup;
  seo: Seo;
};

export type ProductsCopy = {
  statusLabel: Record<ProductStatus, string>;
  capabilitiesTitle: Record<ProductStatus, string>;
  audienceTitle: string;
  waitlistTitle: string;
  viewLabel: string; // link text to a product page
  breadcrumb: string; // "Products"
  /** Coming soon: says plainly that the page describes a plan. {name} is replaced. */
  plannedNote: string;
  servicesTitle: string;
  faqTitle: string;
  /** Coming soon: hero buttons (waitlist anchor + talk to us). */
  comingSoonCtas: [Cta, Cta];
  waitlist: { title: string; body: string };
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
  | "agents"
  | "on-premises"
  | "speech"
  | "real-time"
  | "telephony"
  | "migration"
  | "integrations"
  | "advisory"
  | "operate"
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
  image: Photo;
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
  /** Four use cases (photo cards). */
  useCases: { title: string; body: string; photo: PhotoKey }[];
  /** Six questions (accordion + FAQPage JSON-LD). */
  faq: { q: string; a: string }[];
  /** Related service slugs. */
  related: string[];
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
  introTitle: string;
  layersLabel: string;
  capabilitiesTitle: string;
  processTitle: string;
  processCta: Cta;
  useCasesTitle: string;
  relatedTitle: string;
  productsTitle: string;
  faqTitle: string;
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
  useCasesTitle: string;
  deploymentTitle: string;
  deploymentLink: Cta;
  servicesTitle: string;
  productsTitle: string;
  faqTitle: string;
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
    image: Photo;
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
  /** Optional secondary link under the button: "{prompt} {label}". */
  alt?: Link & { prompt: string };
  errors: { required: string; email: string; phone: string; summary: string };
};

export type Forms = { endpoint: string; contact: FormCopy; waitlist: FormCopy; quote: FormCopy };
