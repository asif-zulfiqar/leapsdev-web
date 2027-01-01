import type { Footer, Nav, Seo, Site, UiCopy } from "./types";

/* Site-wide facts (BRIEF §1, §4). Every phone number, address and hour on the site comes from here. */
export const site: Site = {
  name: "LeapsDev",
  legalName: "LeapsDev.com (Pvt) Ltd.",
  tagline: "Every layer of voice AI. One team.",
  url: "https://leapsdev.com",
  logo: {
    src: "/brand/leapsdev-logo.svg",
    alt: "LeapsDev",
    width: 390,
    height: 101,
  },
  logoLight: "/brand/leapsdev-logo-light.svg",
  email: "Contact@leapsdev.com",
  phones: [
    { label: "US", display: "+1 786 952 0251", e164: "+17869520251" },
    { label: "UK", display: "+44 7886 116711", e164: "+447886116711" },
  ],
  whatsapp: { label: "WhatsApp", display: "+92 327 1080439", digits: "923271080439" },
  hours: [
    { days: "Mon–Fri", time: "9:00 AM – 6:00 PM EST" },
    { days: "Sat", time: "10:00 AM – 4:00 PM EST" },
  ],
  offices: [
    { city: "Miami", region: "Florida, USA" },
    { city: "Kasur", region: "Pakistan" },
  ],
};

export const ui: UiCopy = {
  newTab: "(opens in a new tab)",
  breadcrumbLabel: "Breadcrumb",
};

/** Fallback title/description; every page sets its own. */
export const defaultSeo: Seo = {
  title: "LeapsDev | Voice AI you own. Every layer of it.",
  description:
    "LeapsDev builds the full voice AI stack, from real-time transport to speech and language, and runs it in the cloud, in your private cloud or on-premises.",
};

export const nav: Nav = {
  skip: "Skip to content",
  label: "Main",
  products: { label: "Products", featuredLabel: "Available now", moreLabel: "Coming soon" },
  services: { label: "Services", all: { label: "All services", href: "/services" } },
  industries: { label: "Industries" },
  useCases: { label: "Use cases", all: { label: "All use cases", href: "/use-cases" } },
  company: {
    label: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  cta: { label: "Book a demo", href: "/contact", variant: "primary" },
  menuLabel: "Open menu",
  menuTitle: "Menu",
};

export const footer: Footer = {
  navLabel: "Footer",
  blurb: "The full voice AI stack, built by one team and run where you decide.",
  columns: {
    products: "Products",
    services: "Services",
    useCases: "Use cases",
    industries: "Industries",
    company: "Company",
    contact: "Contact",
  },
  companyLinks: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Book a demo", href: "/contact" },
  ],
  hoursLabel: "Hours",
  officesLabel: "Offices",
  copyright: "© 2026 LeapsDev.com (Pvt) Ltd.",
  sampleNote: "Product screens show sample data.",
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

/** Breadcrumb structured data for the top-level pages, whose heroes show no trail. */
export const crumbs = {
  home: { label: "Home", href: "/" },
  services: { label: "Services", href: "/services" },
  useCases: { label: "Use cases", href: "/use-cases" },
  about: { label: "About", href: "/about" },
  contact: { label: "Contact", href: "/contact" },
  privacy: { label: "Privacy", href: "/privacy" },
  terms: { label: "Terms", href: "/terms" },
};

/** Company social profiles: footer icons and Organization "sameAs". Add more as they go live. */
export const socials = { linkedin: "https://www.linkedin.com/company/leapsdev" };

/** Social share image (1200x630) used by every page. */
export const ogImages = [{ url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "LeapsDev: Voice AI you own. Every layer of it." }];
