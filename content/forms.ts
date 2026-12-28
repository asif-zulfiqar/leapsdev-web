import { waHref } from "@/lib/links";
import { productName } from "./products";
import { serviceGroups, servicesInGroup } from "./services";
import { site } from "./site";
import type { Forms } from "./types";

/* Contact and waitlist forms. Web3Forms; the access key comes from NEXT_PUBLIC_WEB3FORMS_KEY, never from here. */

const errors = {
  required: "Fill in this field.",
  email: "Enter an email address like name@company.com.",
  phone: "Enter a phone number with digits, spaces or +.",
  summary: "Check the highlighted fields.",
};
/** Small print under every form: where the data goes. */
const legal = {
  before: "By sending this form you agree to our ",
  link: { label: "privacy policy", href: "/privacy" },
  after: ". Web3Forms delivers it to our inbox.",
};
const whatsapp = { label: "Message us on WhatsApp", href: waHref(site.whatsapp.digits), external: true };

export const forms: Forms = {
  endpoint: "https://api.web3forms.com/submit",

  contact: {
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
      { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization" },
      { name: "phone", label: "Phone", type: "tel", required: false, autoComplete: "tel" },
      {
        name: "interest",
        label: "What are you looking at?",
        type: "select",
        required: true,
        wide: true,
        options: [`A demo of ${productName("opsode")}`, ...serviceGroups.map((g) => g.name), "Something else"],
      },
      {
        name: "details",
        label: "About your calls",
        type: "textarea",
        required: true,
        wide: true,
        placeholder: "Call volume, current stack, and where it has to run.",
      },
    ],
    selectPlaceholder: "Choose one",
    requiredHint: "Required",
    subject: "Website enquiry from {name}",
    submitLabel: "Send",
    sendingLabel: "Sending…",
    successMessage: "Thanks, {name}. We'll be in touch to set up a discovery call.",
    errorMessage: "Your message didn't send. Check your connection and try again, or reach us on WhatsApp.",
    notConfiguredMessage: "This form isn't connected yet, so nothing was sent. Reach us on WhatsApp instead.",
    fallback: whatsapp,
    alt: { prompt: "Prefer WhatsApp?", label: "Message us", href: waHref(site.whatsapp.digits), external: true },
    legal,
    errors,
  },

  waitlist: {
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
      { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization", wide: true },
      {
        name: "details",
        label: "What would you use it for?",
        type: "textarea",
        required: false,
        wide: true,
      },
    ],
    selectPlaceholder: "Choose one",
    requiredHint: "Required",
    subject: "Waitlist: {product} ({name})",
    submitLabel: "Join the waitlist",
    sendingLabel: "Sending…",
    successMessage: "You're on the {product} waitlist, {name}. We'll email you when it opens.",
    errorMessage: "That didn't go through. Check your connection and try again.",
    notConfiguredMessage: "This form isn't connected yet, so you weren't added. Email us instead.",
    fallback: { label: site.email, href: `mailto:${site.email}` },
    legal,
    errors,
  },
  /** Opsode early access (hero form on the product page). */
  earlyAccess: {
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
      { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization" },
      { name: "phone", label: "Phone", type: "tel", required: false, autoComplete: "tel" },
      {
        name: "details",
        label: "What will your agents do?",
        type: "textarea",
        required: false,
        wide: true,
        placeholder: "Inbound support, outbound reminders, bookings…",
      },
    ],
    selectPlaceholder: "Choose one",
    requiredHint: "Required",
    subject: "Early access: {product} ({name})",
    submitLabel: "Request early access",
    sendingLabel: "Sending…",
    successMessage: "Thanks, {name}. We'll email you about early access to {product}.",
    errorMessage: "Your request didn't send. Check your connection and try again, or reach us on WhatsApp.",
    notConfiguredMessage: "This form isn't connected yet, so nothing was sent. Reach us on WhatsApp instead.",
    fallback: whatsapp,
    legal,
    errors,
  },

  /** Sales form in the hero of /services/on-premises: three fields, so it fits beside the diagram. */
  sales: {
    fields: [
      { name: "name", label: "Name", type: "text", required: true, autoComplete: "name" },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
      {
        name: "volume",
        label: "Call volume",
        type: "select",
        required: true,
        wide: true,
        options: ["Under 1,000 calls a month", "1,000 to 10,000 calls a month", "10,000 to 100,000 calls a month", "Over 100,000 calls a month", "Not sure yet"],
      },
    ],
    selectPlaceholder: "Choose a range",
    requiredHint: "Required",
    subject: "Sales enquiry: {product} ({name})",
    submitLabel: "Talk to sales",
    sendingLabel: "Sending…",
    successMessage: "Thanks, {name}. We'll be in touch to set up a discovery call.",
    errorMessage: "Your message didn't send. Check your connection and try again, or reach us on WhatsApp.",
    notConfiguredMessage: "This form isn't connected yet, so nothing was sent. Reach us on WhatsApp instead.",
    fallback: whatsapp,
    legal,
    errors,
  },

  /** Quote form on every service page; "service" is preselected to the page's service. */
  quote: {
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
      { name: "phone", label: "Phone", type: "tel", required: false, autoComplete: "tel" },
      { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization" },
      {
        name: "service",
        label: "Service required",
        type: "select",
        required: true,
        wide: true,
        groups: serviceGroups.map((g) => ({ label: g.name, options: servicesInGroup(g.id).map((s) => s.name) })),
      },
      {
        name: "details",
        label: "Message",
        type: "textarea",
        required: false,
        wide: true,
        placeholder: "Your calls, your current stack, and where it has to run.",
      },
    ],
    selectPlaceholder: "Choose a service",
    requiredHint: "Required",
    subject: "Quote request: {service} ({name})",
    submitLabel: "Get a quote",
    sendingLabel: "Sending…",
    successMessage: "Thanks, {name}. An engineer will reply to set up a discovery call.",
    errorMessage: "Your request didn't send. Check your connection and try again, or reach us on WhatsApp.",
    notConfiguredMessage: "This form isn't connected yet, so nothing was sent. Reach us on WhatsApp instead.",
    fallback: whatsapp,
    legal,
    errors,
  },
};
