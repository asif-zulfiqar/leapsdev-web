import type { OnPremPage } from "./types";

/* LeapsDev On-Prem page (docs/PRODUCT-DESIGN.md, "editorial / technical"). Coming soon: every line
   describes what we plan to ship, in the future tense. No dates, customers, metrics or certifications. */

export const onPremPage: OnPremPage = {
  hero: {
    label:
      "Drawing: your data center, with the voice stack inside it as stacked layers: telephony, noise cancellation, speech-to-text, language model, text-to-speech and the dashboard. A dashed line marks the building's edge. A path to outside services stops at that line.",
    boundary: "Your data center",
    perimeter: "Nothing crosses this line",
    layers: ["Dashboard", "Text-to-speech", "Language model", "Speech-to-text", "Noise cancellation", "Telephony"],
    outside: "Outside services",
  },

  stack: {
    eyebrow: "The stack you bring",
    title: "Pick what runs at each layer.",
    lede: "You'll choose a model or engine per layer. Swap one later without touching the rest.",
    pick: "Options for this layer",
    layers: [
      {
        name: "Dashboard",
        options: [
          { name: "Our dashboard", body: "Agents, calls and recordings in one place, on your servers." },
          { name: "Your sign-in", body: "Connects to the identity system you already use." },
        ],
      },
      {
        name: "Text-to-speech",
        options: [
          { name: "Stock voices", body: "Ready-made voices, generated on your hardware." },
          { name: "A custom voice", body: "A voice built for your brand, kept on your servers." },
          { name: "Your existing engine", body: "Keep the speech engine you already run." },
        ],
      },
      {
        name: "Language model",
        options: [
          { name: "Open-weight model", body: "A model you host, with your prompts and tools." },
          { name: "Your fine-tuned model", body: "Trained on your scripts and call outcomes." },
          { name: "Your private endpoint", body: "A model you already serve inside your network." },
        ],
      },
      {
        name: "Speech-to-text",
        options: [
          { name: "Our tuned model", body: "Trained on your call audio, accents and vocabulary." },
          { name: "Open-weight model", body: "A standard model, hosted by you." },
          { name: "Your existing engine", body: "Keep the transcription you already trust." },
        ],
      },
      {
        name: "Noise cancellation",
        options: [
          { name: "Our noise model", body: "Removes background noise and echo before any model hears it." },
          { name: "Your audio chain", body: "Use the processing your phone system already applies." },
        ],
      },
      {
        name: "Telephony",
        options: [
          { name: "Your PBX over SIP", body: "Calls arrive from the phone system you run today." },
          { name: "Your dialer", body: "Outbound campaigns from the dialer your floor already uses." },
          { name: "A new SIP trunk", body: "We set one up if you don't have one." },
        ],
      },
    ],
  },

  chapters: [
    {
      n: "01",
      title: "Data never leaves.",
      body: ["Audio, transcripts and logs stay on your servers.", "The stack is being built to run with no calls to outside services."],
      drawing: "perimeter",
      labels: ["Your PBX", "Your servers", "Recordings", "Outside services", "Blocked"],
    },
    {
      n: "02",
      title: "Models on your GPUs.",
      body: ["Speech and language models run on hardware you own.", "An air-gapped option is planned for sites with no internet at all."],
      drawing: "rack",
      labels: ["Speech-to-text", "Language model", "Language model", "Text-to-speech", "Noise cancellation", "Dashboard and storage", "Air-gapped option"],
    },
    {
      n: "03",
      title: "Works with your contact center.",
      body: ["Calls come in from your PBX and dialer over SIP.", "Results land in the CRM your agents already use."],
      drawing: "contact-center",
      labels: ["Your PBX", "Your dialer", "Voice agent", "Your CRM", "SIP", "VICIdial and others", "On your servers", "Notes and outcomes"],
    },
    {
      n: "04",
      title: "Three ways to run it.",
      body: ["The same stack runs in your data center, your cloud account, or managed by us.", "You choose who operates the hardware."],
      drawing: "topologies",
      labels: ["On-premises", "Your data center", "Your team or ours", "Private cloud", "Your cloud account", "Your team or ours", "Managed", "Your servers or cloud", "LeapsDev", "Where it runs", "Who operates it"],
    },
    {
      n: "05",
      title: "Built for regulated teams.",
      body: ["Banks, insurers, BPOs and clinics keep call data where their rules say.", "It runs inside your compliance controls, not ours."],
      drawing: "regulated",
      labels: ["Team", "What stays inside"],
      rows: [
        { name: "Banks", detail: "Account numbers, card details, payment calls" },
        { name: "Insurers", detail: "Claims recordings, policy details" },
        { name: "BPOs", detail: "Each client's calls, kept apart" },
        { name: "Healthcare", detail: "Patient details, appointment audio" },
      ],
    },
  ],

  delivery: {
    eyebrow: "Delivery",
    title: "From first call to running on your floor.",
    lede: "Our engineers do the install with your team. No dates until we've seen your setup.",
    items: [
      { title: "Discovery", body: "We map your phone system, call volume and hardware." },
      { title: "Install", body: "We set up the stack on your servers, alongside your team." },
      { title: "Tuning", body: "We tune speech and language models to your calls." },
      { title: "Support", body: "We stay on for updates, fixes and new agents." },
    ],
  },

  faq: {
    title: "What security teams ask us.",
    lede: "Something else on your list? Ask an engineer on a free call.",
  },
  waitlist: {
    title: "Plan an on-prem pilot.",
    lede: "Tell us about your call floor. We'll email you when early access opens.",
  },
};
