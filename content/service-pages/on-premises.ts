import type { IconKey } from "@/lib/icons";
import type { Cta, PhotoKey } from "../types";

/* /services/on-premises. The page's summary, FAQ and SEO live on the service record (content/services/on-premises.ts).
   Every control listed here is one the site already states elsewhere; the source is noted beside each group.
   No certifications, latency figures or prices (BRIEF §1). */

export type OnPremisesPage = {
  hero: { title: string };
  /** The boundary drawing: what runs inside the network, in call order, and what stays outside it. */
  network: { label: string; name: string; badge: string; layers: { icon: IconKey; name: string; detail: string }[]; outside: { name: string; detail: string } };
  compare: { title: string; lede: string; dimension: string; cloud: string; ours: string; rows: { name: string; cloud: string; ours: string }[] };
  inside: { title: string; lede: string; layers: { icon: IconKey; title: string; body: string }[]; kept: string[] };
  regulated: { title: string; lede: string; link: string; teams: { icon: IconKey; name: string; photo: PhotoKey; controls: string[]; href?: string }[] };
  steps: { title: string; lede: string; items: { title: string; body: string }[] };
  faq: { title: string; lede: string };
  closing: { title: string; body: string; ctas: [Cta, Cta] };
};

export const onPremisesPage: OnPremisesPage = {
  hero: { title: "Your data center. Our whole stack inside it." },

  network: {
    label: "Diagram: a call inside your network",
    name: "Your network",
    badge: "No calls leave your network",
    layers: [
      { icon: "telephony", name: "Telephony", detail: "Your PBX, SIP trunks and dialers" },
      { icon: "stt", name: "Speech-to-text", detail: "On your GPUs" },
      { icon: "llm", name: "Language model", detail: "On your servers" },
      { icon: "tts", name: "Text-to-speech", detail: "Voice made in-house" },
      { icon: "crm", name: "Storage", detail: "Recordings and transcripts, local" },
    ],
    outside: { name: "Outside your network", detail: "Nothing sent" },
  },

  compare: {
    title: "Nothing leaves your network. Everything still works.",
    lede: "Audio, transcripts and keys stay on hardware you control. Air-gapped sites are supported.",
    dimension: "What to compare",
    cloud: "Cloud voice APIs",
    ours: "LeapsDev on-premises",
    // The cloud column describes the usual hosted set-up, never a named vendor.
    rows: [
      { name: "Network hops", cloud: "Out over the internet to each hosted provider, and back.", ours: "None outside. Every layer runs in your data center." },
      { name: "Audio and transcripts", cloud: "Sent to the vendor, and often on to its model providers.", ours: "Stay on servers you control." },
      { name: "Security review", cloud: "Every vendor that touches a call, one by one.", ours: "One setup, inside controls you already run." },
      { name: "Latency", cloud: "Includes an internet round trip to each provider.", ours: "No internet round trips. Hardware is sized to your call load." },
      { name: "Encryption keys", cloud: "Usually held by the vendor.", ours: "Held by you, on your own hardware." },
    ],
  },

  inside: {
    title: "What runs inside.",
    lede: "We install and run the whole voice stack inside your data center.",
    layers: [
      { icon: "telephony", title: "Telephony", body: "Connected to your PBX, SIP trunks and dialers, on your network." },
      { icon: "stt", title: "Speech-to-text", body: "Runs on your GPUs, and can be tuned on your own call audio." },
      { icon: "llm", title: "Language model", body: "A model you choose with us, hosted on your servers." },
      { icon: "tts", title: "Text-to-speech", body: "Every reply is voiced in-house, on your hardware." },
      { icon: "crm", title: "Storage", body: "All of it on servers you already secure." },
    ],
    kept: ["Recordings", "Transcripts", "Logs", "Encryption keys"],
  },

  regulated: {
    title: "For teams whose calls can't leave.",
    lede: "It runs inside your compliance controls, not ours.",
    link: "Voice AI for {name}",
    teams: [
      {
        // content/industries.ts, "banking". TODO confirm: PCI DSS scope, card-data redaction, call-recording retention rules.
        icon: "bank",
        name: "Banking",
        photo: "banking",
        controls: ["Your bank's own checks run before the agent shares anything", "Audio and transcripts stay in your infrastructure", "Core systems reached only with the access you approve"],
        href: "/industries/banking",
      },
      {
        // content/industries.ts, "healthcare", and the hipaa-ready-voice-ai service. TODO confirm: BAA terms.
        icon: "clinic",
        name: "Healthcare",
        photo: "healthcare",
        controls: ["Patient audio and records kept in-house", "Access set by role, and logged", "Sensitive details removed from transcripts and logs"],
        href: "/industries/healthcare",
      },
      {
        // General on-premises controls only: the site has no government page.
        // TODO confirm: public-sector customers, security clearances, procurement frameworks, any government standard.
        icon: "government",
        name: "Government",
        photo: "server-room",
        controls: ["Air-gapped sites, with no internet connection at all", "Every layer locked down to your policies", "Run by your own team after training, if you prefer"],
      },
      {
        // content/industries.ts, "telecom". TODO confirm: lawful-intercept and subscriber-data (CPNI) requirements.
        icon: "telecom",
        name: "Telecom",
        photo: "telecom",
        controls: ["Deployed on your own servers, inside your network", "Billing and plan changes only after verification", "Connected to your contact center over SIP"],
        href: "/industries/telecom",
      },
    ],
  },

  steps: {
    title: "From security review to live calls.",
    lede: "After launch your team takes over with training, or we keep operating it.",
    items: [
      { title: "Architecture review", body: "Hardware, network, security rules and call volume, written down. Models, GPUs and servers sized to match." },
      { title: "Deployment in your environment", body: "Every layer installed on your servers and locked down to your policies." },
      { title: "Telephony wiring and load test", body: "Your PBX, trunks and dialers connected, then real call scenarios at volume before the first live call." },
    ],
  },

  faq: {
    title: "What security teams ask us.",
    lede: "Something else on your list? Ask an engineer on a free call.",
  },

  closing: {
    title: "Keep every call inside your network.",
    body: "Tell us your call volume and where it has to run. It starts with a free discovery call.",
    ctas: [
      { label: "Talk to sales", href: "#talk-to-sales", variant: "primary" },
      { label: "Compare private cloud", href: "/services/private-cloud", variant: "secondary" },
    ],
  },
};
