import type { Cta, Link } from "./types";

/*
 * Copy for the site chrome added in the redesign (DESIGN-BRIEF §7.1, §7.2): the announcement bar,
 * the Developers menu and the "Start building" button. Facts only from content/products.ts and
 * content/product-pages/opsode.ts. There is no public docs site yet: every developer link goes to
 * Opsode's REST API section or its early-access form. Swap the hrefs here when docs go live.
 */

export type Announcement = {
  /** Read by screen readers before the text. */
  label: string;
  text: string;
  link: Link;
};

export type DevelopersMenu = {
  label: string;
  /** One line under the menu title, in the desktop panel. */
  intro: string;
  links: (Link & { line: string })[];
};

export const announcement: Announcement = {
  label: "Announcement",
  text: "Opsode is live in private beta at $0.04 per minute.",
  link: { label: "See the API", href: "/products/opsode#opsode-platform" },
};

export const startBuilding: Cta = { label: "Start building", href: "/products/opsode#early-access", variant: "secondary" };

export const developers: DevelopersMenu = {
  label: "Developers",
  intro: "Every product starts as an API. Bring your own STT, LLM, TTS and SIP keys.",
  links: [
    { label: "REST API", href: "/products/opsode#opsode-platform", line: "Create agents, numbers and calls in code." },
    { label: "How it works", href: "/products/opsode#opsode-steps", line: "From API keys to a live phone number." },
    { label: "Pricing", href: "/products/opsode#opsode-pricing", line: "$0.04 per minute. Providers bill you directly." },
    { label: "Request API access", href: "/products/opsode#early-access", line: "We onboard teams in stages." },
  ],
};

/** Footer: column title for the developer links. */
export const footerDevelopers = { title: "Developers" };
