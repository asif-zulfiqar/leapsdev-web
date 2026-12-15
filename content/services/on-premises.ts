import type { Service } from "../types";

/* On-Premises. No certifications or compliance badges: describe where data lives, not which standard it meets. */

export const onPremises: Service[] = [
  {
    slug: "on-premises",
    group: "on-premises",
    name: "On-premises deployment",
    line: "The full voice AI stack on your own servers.",
    summary: "You get every layer of voice AI running on your servers, with nothing sent outside your network.",
    visual: "rack",
    intro: [
      "We install and run the whole voice stack inside your data center: transport, speech, language, voices and telephony.",
      "Audio, transcripts and keys stay on hardware you control. Air-gapped sites are supported.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "Every layer, in-house", body: "Speech-to-text, language model and text-to-speech all run on your hardware." },
      { title: "Air-gapped when required", body: "Setups that work with no internet connection at all." },
      { title: "Sized to your volume", body: "We plan GPUs, servers and redundancy around your call load." },
      { title: "Your telephony", body: "Connected to your PBX, SIP trunks and dialers on your network." },
      { title: "Run by us or by you", body: "We operate it for you, or hand over to your team with training." },
    ],
    flow: {
      title: "A call that never leaves the building. From first ring to CRM.",
      body: "You can follow a call through every layer, all inside your walls.",
      nodes: [
        { label: "Your PBX", detail: "Call enters your network" },
        { label: "Speech-to-text", detail: "On your GPUs" },
        { label: "Language model", detail: "On your servers" },
        { label: "Text-to-speech", detail: "Voice made in-house" },
        { label: "Your systems", detail: "CRM and storage, local" },
      ],
    },
    process: [
      { title: "Assess the site", body: "Hardware, network, security rules and call volume, written down." },
      { title: "Size the stack", body: "Models, GPUs and servers chosen for your calls and your budget." },
      { title: "Install and harden", body: "Every layer installed and locked down to your policies." },
      { title: "Test under load", body: "Real call scenarios at volume before the first live call." },
      { title: "Hand over or run it", body: "Your team takes over with training, or we keep operating it." },
    ],
    useCases: [
      { title: "Banks", body: "Card and account calls handled without audio leaving the bank." },
      { title: "Insurers", body: "Claims and policy calls on servers you already secure." },
      { title: "Healthcare", body: "Patient calls with audio and records kept in-house." },
      { title: "Call centers and BPOs", body: "Contact floors whose calls can't go to the cloud." },
    ],
    faq: [
      { q: "Can every layer run on-premises?", a: "Yes. Speech, language, voice and telephony all run on your hardware." },
      { q: "Does it need internet access?", a: "No. We support air-gapped setups with no outside connection." },
      { q: "Which models do you use?", a: "Models you choose with us, hosted on your servers. We don't sell models of our own." },
      { q: "What hardware do we need?", a: "It depends on your call volume. We size GPUs and servers with you during the assessment." },
      { q: "Who operates it after launch?", a: "Either us, as a managed service, or your own team after training." },
      { q: "How soon can we start?", a: "It starts with a free discovery call. Most projects start within 48 hours of it." },
    ],
    related: ["private-cloud", "llm-fine-tuning", "managed-operations"],
    titles: {
      intro: "Your data center. Our whole stack inside it.",
      capabilities: "Nothing leaves your network. Everything still works.",
      process: "From site survey to live calls. On your hardware.",
      useCases: "Built for calls that can't leave. Regulated by default.",
    },
    seo: {
      title: "On-premises voice AI deployment | LeapsDev",
      description:
        "The full voice AI stack installed on your own servers: speech, language, voice and telephony, air-gapped if required, run by us or by your team.",
    },
  },
  {
    slug: "private-cloud",
    group: "on-premises",
    name: "Private cloud",
    line: "The stack inside your own cloud account.",
    summary: "You get the voice AI stack inside your own cloud account, under your keys, network rules and billing.",
    visual: "rack",
    intro: [
      "Private cloud puts the whole voice agent stack in your own cloud account. You keep the keys, network rules and bill; we build and run what's inside.",
      "It's the middle ground between our cloud and your data center. Your data stays in your account, with no hardware to buy.",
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
      title: "The whole stack in your account. Your keys, your rules.",
      body: "You can see what runs where in a private cloud deployment.",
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
      { title: "Data in your region", body: "Audio and transcripts stay in the region you choose." },
      { title: "Insurers in the cloud", body: "Claims calls inside the insurer's own account." },
      { title: "Agency client separation", body: "Client deployments in separate accounts." },
      { title: "Banks moving to cloud", body: "Voice agents under the bank's cloud controls." },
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
