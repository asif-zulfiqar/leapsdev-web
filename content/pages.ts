import { productName } from "./products";
import { site } from "./site";
import type { SimplePage } from "./types";

/* Simple pages (BRIEF §4). Facts only from BRIEF §1. */

export const about: SimplePage = {
  seo: {
    title: "About LeapsDev | Every layer of voice AI, one team",
    description:
      "LeapsDev builds the full voice AI stack and runs it in the cloud, in private clouds and on-premises, from offices in Miami and Kasur.",
  },
  title: "We build voice AI from the wire up. Every layer, one team.",
  lede: "LeapsDev is an engineering company for voice AI. We build every layer of the stack and run it where you need it.",
  blocks: [
    {
      title: "What we do",
      body: [
        "We build every part of a voice agent ourselves: transport, audio, speech-to-text, language, text-to-speech and telephony.",
        `We sell it two ways: as engineering services, and as products on the same stack, starting with ${productName("opsode")}.`,
      ],
    },
    {
      title: "How we work",
      body: [
        "Every project starts with a discovery call and a proof of concept on the client's own scenarios. After launch we stay on to monitor live calls and keep tuning.",
      ],
    },
    {
      title: "Where we are",
      body: ["Offices in Miami, Florida and Kasur, Pakistan."],
    },
  ],
};

export const contactPage: SimplePage = {
  seo: {
    title: "Contact LeapsDev | Book a demo",
    description: "Book a demo or a discovery call with LeapsDev. Phone, WhatsApp, email and offices in Miami and Kasur.",
  },
  title: "Book a demo. Start with a free call.",
  lede: "Book a free discovery call, or reach the team directly by phone, WhatsApp or email.",
  blocks: [],
};

/* Privacy and terms: plain and honest, written for this site as it is (no analytics, no tracking cookies,
   forms delivered by Web3Forms). Have them reviewed before relying on them legally. */

export const privacy: SimplePage = {
  seo: {
    title: "Privacy policy | LeapsDev",
    description: "What LeapsDev collects through this website, why, who processes it and how to reach us about it.",
  },
  title: "Privacy policy. Short and plain.",
  lede: "You can read what we collect, why we collect it and who handles it. Last updated 16 December 2026.",
  blocks: [
    {
      title: "Who we are",
      body: [
        `This website is run by ${site.legalName}, with offices in Miami, Florida and Kasur, Pakistan.`,
        `For anything about your data, email ${site.email}.`,
      ],
    },
    {
      title: "What we collect",
      body: [
        "Only what you type into our forms: your name, work email, company, phone number and message.",
        "Some forms also send the service or product you picked.",
        "We don't use analytics, advertising cookies or tracking pixels on this site.",
      ],
    },
    {
      title: "Why we collect it",
      body: [
        "To answer your enquiry, set up a call, or email you when a product you asked about opens.",
        "We don't sell your details, and we don't add you to a marketing list you didn't ask for.",
      ],
    },
    {
      title: "Who processes it",
      body: [
        "Our forms are delivered by Web3Forms, a form service that passes your submission to our inbox.",
        "Web3Forms handles that data under its own privacy policy, published at web3forms.com.",
        "If you message us on WhatsApp or by email, those services handle the message under their own terms.",
      ],
    },
    {
      title: "How long we keep it",
      body: [
        "We keep enquiries as long as we need them to work with you. We also keep normal business records.",
      ],
    },
    {
      title: "Your choices",
      body: [
        `You can ask us to show, correct or delete what we hold about you. Email ${site.email} and we'll reply.`,
        "If this policy changes, we'll update this page and its date.",
      ],
    },
  ],
};

export const terms: SimplePage = {
  seo: {
    title: "Terms of use | LeapsDev",
    description: "The terms for using the LeapsDev website.",
  },
  title: "Terms of use. The basics.",
  lede: "You can use this site freely; here is what it is and isn't. Last updated 16 December 2026.",
  blocks: [
    {
      title: "About this site",
      body: [
        `${site.legalName} runs this website, which describes our services and products.`,
        "It's general information, not an offer or a contract. Any work we do together is agreed in writing.",
      ],
    },
    {
      title: "Products in development",
      body: [
        "Pages marked “Coming soon” describe products we plan to ship.",
        "Plans change, so features, names and timing may differ at launch.",
      ],
    },
    {
      title: "Your use of the site",
      body: [
        "Please don't misuse the site, its forms or its content, or try to break or overload it.",
        "Send only information you have the right to share.",
      ],
    },
    {
      title: "Our content",
      body: [
        "The text, design and logos on this site belong to LeapsDev or are used with permission.",
        "Photos are from Unsplash and are used under the Unsplash License.",
      ],
    },
    {
      title: "Links and liability",
      body: [
        "Links to other sites, such as opsode.com or WhatsApp, are governed by those sites' own terms.",
        "We work to keep this site accurate, but it's provided as is.",
        "To the extent the law allows, we aren't liable for losses from using it.",
      ],
    },
    {
      title: "Contact",
      body: [`Questions about these terms? Email ${site.email}.`],
    },
  ],
};
