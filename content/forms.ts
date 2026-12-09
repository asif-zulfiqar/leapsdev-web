import { waHref } from "@/lib/links";
import { site } from "./site";
import type { Forms } from "./types";

/* Contact and waitlist forms. Web3Forms; the access key comes from NEXT_PUBLIC_WEB3FORMS_KEY, never from here. */

const errors = {
  required: "Fill in this field.",
  email: "Enter an email address like name@company.com.",
  phone: "Enter a phone number with digits, spaces or +.",
  summary: "Check the highlighted fields.",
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
        options: [
          "A demo of Opsode",
          "Custom voice agents",
          "On-premises or private cloud",
          "Speech and AI engineering",
          "Real-time engineering",
          "Telephony and integration",
          "Migration",
          "Something else",
        ],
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
    errors,
  },
};
