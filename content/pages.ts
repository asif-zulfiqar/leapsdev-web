import { productName } from "./products";
import type { SimplePage } from "./types";

/* Simple pages (BRIEF §4). Facts only from BRIEF §1. */

export const about: SimplePage = {
  seo: {
    title: "About LeapsDev | The Frontier AI Company",
    description:
      "LeapsDev builds the full voice AI stack and runs it in the cloud, in private clouds and on-premises, from offices in Miami and Kasur.",
  },
  title: "We build voice AI from the wire up.",
  lede: "LeapsDev is an engineering company for voice AI. We build every layer of the stack, from real-time transport to speech and language, and run it where our clients need it.",
  blocks: [
    {
      title: "What we do",
      body: [
        "We build every part of a voice agent ourselves: transport, audio, speech-to-text, language, text-to-speech and telephony.",
        `We sell that work two ways: as engineering services for teams with their own requirements, and as products built on the same stack, starting with ${productName("opsode")}.`,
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
  title: "Book a demo.",
  lede: "Book a free discovery call, or reach the team directly by phone, WhatsApp or email.",
  blocks: [],
};
