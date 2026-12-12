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
};

/* ---------------------------------------------------------------------------
   Services (content/services.ts)
   ------------------------------------------------------------------------ */
export type ServiceGroup = {
  id: string;
  name: string;
  line: string;
  icon: IconKey;
  image: Photo;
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
  points: string[];
  /** 4–6 steps, shown as a numbered strip. */
  process: { title: string; body: string }[];
  /** 3–4 audiences. */
  forWho: { title: string; body: string }[];
  /** 3–4 questions. */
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
  pointsTitle: string;
  processTitle: string;
  forWhoTitle: string;
  relatedTitle: string;
  productsTitle: string;
  faqTitle: string;
  heroCtas: [Cta, Cta];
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
