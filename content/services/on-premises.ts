import type { Service } from "../types";

/* On-Premises. No certifications or compliance badges: describe where data lives, not which standard it meets. */

export const onPremises: Service[] = [
  {
    slug: "on-premises",
    group: "on-premises",
    name: "On-premises deployment",
    line: "The full voice AI stack on your own servers.",
    summary:
      "The full voice AI stack on your own servers: transport, speech, language and telephony, with audio and data that never leave your network.",
    visual: "rack",
    intro: [
      "Some calls can't go to the cloud. On-premises deployment puts every layer of the voice agent inside your own data center: media, speech-to-text, the language model, text-to-speech and telephony.",
      "We size the hardware, deploy self-hosted models and services, connect your phone system, and hand over to your team or keep running it with them.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "Every layer in your data center", body: "Media, STT, LLM, TTS and telephony on your hardware, nothing calling out." },
      { title: "Self-hosted models", body: "Open models chosen and tuned for your calls." },
      { title: "Air-gapped when required", body: "No outside connection needed to run." },
      { title: "Your access rules", body: "Your identity, logging and network policies." },
      { title: "Operated with your team", body: "Runbooks, monitoring and support after launch." },
    ],
    flow: {
      title: "Every hop inside your walls.",
      body: "The path of a call through an on-premises deployment.",
      nodes: [
        { label: "Your PBX / SIP", detail: "Calls stay internal" },
        { label: "Media server", detail: "On your hardware" },
        { label: "STT + LLM + TTS", detail: "Self-hosted models" },
        { label: "Your systems", detail: "Internal APIs only" },
        { label: "Your storage", detail: "Audio and transcripts" },
      ],
    },
    process: [
      { title: "Assess", body: "Data rules, network, hardware and call volume." },
      { title: "Size and plan", body: "Servers and GPUs specified for your load." },
      { title: "Deploy", body: "Services and models installed in your environment." },
      { title: "Integrate and test", body: "Telephony and systems connected, then load tested." },
      { title: "Hand over or run", body: "Your team trained, or we operate it with you." },
    ],
    useCases: [
      { title: "Bank call centers", body: "Card and account calls handled inside the bank.", photo: "banking" },
      { title: "Insurers", body: "Claims calls with recordings kept in-house.", photo: "insurance" },
      { title: "Hospitals and clinics", body: "Patient calls where patient data is allowed to live.", photo: "healthcare" },
      { title: "BPOs with strict clients", body: "Client data kept on the BPO's own servers.", photo: "server-room" },
    ],
    faq: [
      { q: "What hardware do we need?", a: "It depends on call volume and the models you choose. We size it with you, including GPUs where needed." },
      { q: "Does anything call out to the internet?", a: "Not if you need it air-gapped. Every model and service can run without an outside connection." },
      { q: "Who runs it after launch?", a: "Your team, us, or both. We provide runbooks, monitoring and ongoing support." },
      { q: "Are the models as good as cloud ones?", a: "For many call types, tuned open models do very well. We test on your calls before you commit." },
      { q: "Can we start in the cloud and move later?", a: "Yes. The same agents can move from our cloud to your servers." },
      { q: "Can you help with your compliance requirements?", a: "We design to the data rules you give us and document where every piece of data lives. We don't claim certifications." },
    ],
    related: ["private-cloud", "llm-fine-tuning", "managed-operations"],
    seo: {
      title: "On-premises voice AI deployment | LeapsDev",
      description:
        "The full voice AI stack on your own servers: self-hosted speech and language models, your telephony, air-gapped when required.",
    },
  },
  {
    slug: "private-cloud",
    group: "on-premises",
    name: "Private cloud",
    line: "The stack inside your own cloud account.",
    summary:
      "The voice AI stack deployed inside your own cloud account, under your keys, network rules and billing.",
    visual: "rack",
    intro: [
      "Private cloud deployment puts the whole voice agent stack in your own cloud account. You keep the keys, the network rules and the bill; we build and run what's inside.",
      "It's the middle ground between our cloud and your data center: your data stays in your account, without buying hardware.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "Your account, your keys", body: "Everything runs under your cloud account and encryption keys." },
      { title: "Your network rules", body: "Private networking and your security policies." },
      { title: "Your providers or self-hosted", body: "Use provider APIs or host models in the account." },
      { title: "Infrastructure as code", body: "Repeatable deployments your team can read." },
      { title: "Scales with demand", body: "Capacity grows and shrinks with call volume." },
    ],
    flow: {
      title: "The whole stack inside your account.",
      body: "What runs where in a private cloud deployment.",
      nodes: [
        { label: "SIP / WebRTC", detail: "Into your account" },
        { label: "Private network", detail: "Your rules" },
        { label: "Agent services", detail: "Media, STT, LLM, TTS" },
        { label: "Your keys", detail: "Encryption you control" },
        { label: "Your storage", detail: "Recordings and logs" },
      ],
    },
    process: [
      { title: "Review your cloud", body: "Account structure, policies and regions." },
      { title: "Design", body: "Network, services and scaling plan." },
      { title: "Deploy as code", body: "Infrastructure defined and deployed repeatably." },
      { title: "Integrate and test", body: "Telephony and systems connected, then load tested." },
      { title: "Operate", body: "Monitoring and updates, with your team or for you." },
    ],
    useCases: [
      { title: "Data in your region", body: "Audio and transcripts stay in the region you choose.", photo: "server-room" },
      { title: "Insurers in the cloud", body: "Claims calls inside the insurer's own account.", photo: "insurance" },
      { title: "Agency client separation", body: "Client deployments in separate accounts.", photo: "agencies" },
      { title: "Banks moving to cloud", body: "Voice agents under the bank's cloud controls.", photo: "banking" },
    ],
    faq: [
      { q: "Which clouds do you support?", a: "The major public clouds. Tell us which one your account is on." },
      { q: "Who pays for the cloud resources?", a: "You do, directly on your own cloud bill." },
      { q: "Can we use provider APIs from inside our account?", a: "Yes, or host the models in your account if data can't leave it." },
      { q: "Do you need full access to our account?", a: "No. We work with scoped roles agreed with your security team." },
      { q: "Can it move on-premises later?", a: "Yes. The same services can be deployed to your own servers." },
      { q: "Who maintains it?", a: "Your team, us, or both. We document everything either way." },
    ],
    related: ["on-premises", "managed-operations", "platform-migration"],
    seo: {
      title: "Private cloud voice AI | LeapsDev",
      description:
        "The voice AI stack deployed in your own cloud account: your keys, network rules and billing, with provider APIs or self-hosted models.",
    },
  },
];
