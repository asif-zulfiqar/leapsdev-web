import type { Service } from "../types";

/* Speech & Model Engineering. We tune models for the client; we never present models of our own. */

export const speechAi: Service[] = [
  {
    slug: "custom-stt",
    group: "speech-ai",
    name: "Custom speech-to-text",
    line: "Transcription tuned to your callers and vocabulary.",
    summary:
      "Speech-to-text adapted to your callers' accents, your product names and the noise on your lines, so the agent hears what was said.",
    visual: "waveform",
    intro: [
      "Most voice agent mistakes start with a wrong transcript: a misheard account number, product name or address. Custom speech-to-text adapts recognition to your own calls so those words come through right.",
      "We measure your current accuracy on your recordings, adapt vocabulary, models or providers, and prove the change on calls the model has never seen.",
    ],
    layers: ["audio", "stt"],
    capabilities: [
      { title: "Measured on your recordings", body: "A baseline from your real calls before anything changes, and the same test after." },
      { title: "Your vocabulary", body: "Product names, places and jargon recognized." },
      { title: "Numbers and codes", body: "Account numbers, dates and IDs transcribed in the right format." },
      { title: "Accents and line noise", body: "Adapted to the callers and phone lines you actually have." },
      { title: "Streaming", body: "Live transcripts for real-time agents." },
    ],
    flow: {
      title: "From phone audio to text the agent can trust.",
      body: "Where tuned recognition sits in the call, and what it fixes.",
      nodes: [
        { label: "Call audio", detail: "Phone or WebRTC" },
        { label: "Clean-up", detail: "Noise and echo reduced" },
        { label: "Tuned STT", detail: "Your words and accents" },
        { label: "Formatting", detail: "Numbers, dates, codes" },
        { label: "Transcript", detail: "To the agent, live" },
      ],
    },
    process: [
      { title: "Collect recordings", body: "A sample of your calls, with your consent rules applied." },
      { title: "Set a baseline", body: "Today's error rate on your own audio, word by word." },
      { title: "Adapt", body: "Vocabulary, model tuning or a different provider, whichever moves the result." },
      { title: "Test on unseen calls", body: "Results checked on recordings the model never saw." },
      { title: "Deploy", body: "Into your agent, in our cloud, your cloud or on-premises." },
    ],
    useCases: [
      { title: "Account and card numbers", body: "Digits captured right the first time.", photo: "banking" },
      { title: "Medical and product terms", body: "Domain words recognized instead of guessed.", photo: "healthcare" },
      { title: "Noisy contact center lines", body: "Recognition tuned to your headsets and lines.", photo: "call-centers" },
      { title: "Policy and claim references", body: "Reference codes transcribed in your format.", photo: "insurance" },
    ],
    faq: [
      { q: "How do you measure improvement?", a: "Word error rate and key-term accuracy on a held-out set of your own recordings, before and after." },
      { q: "How much audio do you need?", a: "It depends on the problem. Vocabulary fixes need very little; model tuning needs more. We tell you after looking at your calls." },
      { q: "Can it run on-premises?", a: "Yes. We can tune and deploy a self-hosted model so audio never leaves your network." },
      { q: "Does it work in real time?", a: "Yes. We tune streaming recognition for live agents, not only batch transcription." },
      { q: "Do you keep our recordings?", a: "Only for the project and only under the rules you set. On-premises projects can run entirely on your infrastructure." },
      { q: "Can you improve our current provider instead of replacing it?", a: "Often, yes. Vocabulary and formatting fixes work with most providers." },
    ],
    related: ["noise-cancellation", "tts-fine-tuning", "llm-fine-tuning"],
    seo: {
      title: "Custom speech-to-text | LeapsDev",
      description:
        "Speech-to-text tuned to your callers, vocabulary and phone lines, measured on your own recordings and deployed in the cloud or on-premises.",
    },
  },
  {
    slug: "tts-fine-tuning",
    group: "speech-ai",
    name: "TTS fine-tuning",
    line: "Text-to-speech in the voice and pronunciation your brand needs.",
    summary:
      "Text-to-speech tuned so your agent sounds right: the voice you choose, your names pronounced correctly, and pacing that fits a phone call.",
    visual: "waveform",
    intro: [
      "Callers judge an agent by its voice. TTS fine-tuning shapes that voice: how it pronounces your brand and product names, how it reads numbers and addresses, and how it paces a phone conversation.",
      "We work from a voice you have the rights to, tune pronunciation and delivery, and test it on real phone audio, not studio speakers.",
    ],
    layers: ["tts", "telephony"],
    capabilities: [
      { title: "Pronunciation", body: "Brand, product and place names said the way you say them." },
      { title: "Numbers and addresses", body: "Read out in a way callers can follow and write down." },
      { title: "Phone-ready audio", body: "Tested on real phone lines, not studio speakers." },
      { title: "Low latency", body: "Streaming output so the agent replies without a pause." },
      { title: "Voice consistency", body: "The same voice across every flow and channel." },
    ],
    flow: {
      title: "From the agent's reply to a voice callers trust.",
      body: "What happens to a reply between the language model and the caller's ear.",
      nodes: [
        { label: "Agent reply", detail: "Text from the LLM" },
        { label: "Normalize", detail: "Numbers, dates, names" },
        { label: "Tuned TTS", detail: "Your voice and lexicon" },
        { label: "Stream", detail: "Audio starts right away" },
        { label: "Caller hears", detail: "Over the phone line" },
      ],
    },
    process: [
      { title: "Choose the voice", body: "A licensed voice, or one recorded with consent." },
      { title: "Build a lexicon", body: "Every name and term with its pronunciation." },
      { title: "Tune delivery", body: "Pacing, pauses and emphasis for phone calls." },
      { title: "Test on calls", body: "Listening tests over real phone lines." },
      { title: "Deploy", body: "Into your agent, with streaming switched on." },
    ],
    useCases: [
      { title: "Brand-name pronunciation", body: "Your company and products said correctly every time.", photo: "speech" },
      { title: "Reading back details", body: "Amounts, dates and references read clearly.", photo: "banking" },
      { title: "Calm patient calls", body: "A slower, clearer delivery for reminders.", photo: "healthcare" },
      { title: "A voice per client", body: "Agencies give each client a voice of its own.", photo: "agencies" },
    ],
    faq: [
      { q: "Can you clone a specific person's voice?", a: "Only with that person's documented consent and the rights to use it. Otherwise we tune a licensed voice." },
      { q: "Does tuning add latency?", a: "It shouldn't. We test streaming latency as part of every change." },
      { q: "Can we keep our current TTS provider?", a: "Often, yes. Pronunciation lexicons and text normalization work with most providers." },
      { q: "Can it run on-premises?", a: "Yes, with a self-hosted TTS model deployed on your servers." },
      { q: "How do you test quality?", a: "Listening tests with your team over real phone lines, plus checks on every name in the lexicon." },
      { q: "Can we have different voices for different flows?", a: "Yes, though most teams keep one voice so callers recognize it." },
    ],
    related: ["custom-stt", "multilingual-agents", "custom-voice-agents"],
    seo: {
      title: "TTS fine-tuning | LeapsDev",
      description:
        "Text-to-speech tuned for phone calls: correct pronunciation of your names, clear numbers and addresses, and streaming output with low latency.",
    },
  },
  {
    slug: "llm-fine-tuning",
    group: "speech-ai",
    name: "LLM fine-tuning",
    line: "Language models trained on your policies and call scripts.",
    summary:
      "Language models adapted to your policies, scripts and tone, so the agent answers the way your best advisor would, and stays inside the rules.",
    visual: "waveform",
    intro: [
      "A general language model knows a lot, but not your policies, products or the way your team talks to callers. Fine-tuning and retrieval teach it those, so answers are accurate and on-brand.",
      "We choose the lightest method that works, from better prompts and retrieval to fine-tuning an open model you can host yourself, and test every change on your real conversations.",
    ],
    layers: ["llm"],
    capabilities: [
      { title: "Your knowledge", body: "Policies, products and procedures the agent answers from." },
      { title: "Your tone", body: "Responses that sound like your team, not a generic assistant." },
      { title: "Guardrails", body: "Topics and statements the agent must avoid, tested on every change." },
      { title: "Short spoken answers", body: "Tuned for speech: brief replies, one question at a time." },
      { title: "Self-hostable", body: "Open models you can run in your own infrastructure." },
    ],
    flow: {
      title: "Answers from your policies, not the open internet.",
      body: "How a caller's question becomes a grounded, spoken answer.",
      nodes: [
        { label: "Question", detail: "From the transcript" },
        { label: "Retrieve", detail: "Your policies and data" },
        { label: "Tuned LLM", detail: "Your tone and rules" },
        { label: "Guardrails", detail: "Checked before speaking" },
        { label: "Spoken reply", detail: "Short and clear" },
      ],
    },
    process: [
      { title: "Gather material", body: "Policies, scripts, FAQs and example conversations." },
      { title: "Build an evaluation", body: "Questions with correct answers, agreed with your team." },
      { title: "Pick the method", body: "Prompting, retrieval or fine-tuning: whichever passes the evaluation." },
      { title: "Tune and test", body: "Each change scored on the evaluation set." },
      { title: "Deploy", body: "Hosted where your data rules allow." },
    ],
    useCases: [
      { title: "Policy questions", body: "Cover and terms answered from your documents.", photo: "insurance" },
      { title: "Product guidance", body: "Accurate answers about your own products and fees.", photo: "banking" },
      { title: "Clinic procedures", body: "Preparation and visit instructions read from your guides.", photo: "healthcare" },
      { title: "Internal knowledge", body: "Advisors and agents answering from the same source.", photo: "agents" },
    ],
    faq: [
      { q: "Do we always need fine-tuning?", a: "No. Many problems are solved with better prompts and retrieval. We only fine-tune when the evaluation shows it helps." },
      { q: "Which models do you work with?", a: "Hosted models through your own accounts, or open models that can be self-hosted. We don't sell models of our own." },
      { q: "Can the model run on-premises?", a: "Yes. We fine-tune and serve open models on your own hardware when data can't leave." },
      { q: "How do you stop wrong answers?", a: "Retrieval from approved sources, guardrails on what the agent can say, and an evaluation run after every change." },
      { q: "What data do you need?", a: "Your policies and scripts, and ideally transcripts of real calls. We agree handling rules before anything is shared." },
      { q: "Who owns the tuned model?", a: "You do. It is trained on your data for your use." },
    ],
    related: ["custom-stt", "custom-voice-agents", "voice-pipelines"],
    seo: {
      title: "LLM fine-tuning for voice agents | LeapsDev",
      description:
        "Language models adapted to your policies, scripts and tone, with retrieval, guardrails and evaluation, and self-hosted when data can't leave.",
    },
  },
  {
    slug: "noise-cancellation",
    group: "speech-ai",
    name: "Noise cancellation",
    line: "Clean audio before it reaches speech recognition.",
    summary:
      "Noise cancellation and voice activity detection that clean call audio before recognition, so agents hear callers in streets, cars and busy offices.",
    visual: "waveform",
    intro: [
      "Background noise causes misheard words, false interruptions and agents that talk over callers. Noise cancellation removes it, and voice activity detection decides when the caller is actually speaking.",
      "We add both to your audio path, tune them on your own calls and measure the effect on transcripts and turn-taking.",
    ],
    layers: ["audio", "stt"],
    capabilities: [
      { title: "Background noise removed", body: "Traffic, wind, offices and TVs reduced before recognition." },
      { title: "Voice activity detection", body: "Knows when the caller speaks, so the agent doesn't interrupt." },
      { title: "Echo control", body: "The agent doesn't hear itself on speakerphones." },
      { title: "Real time", body: "Runs on live streams with minimal delay." },
      { title: "Measured effect", body: "Transcript accuracy compared with and without it." },
    ],
    flow: {
      title: "Noise out, caller's voice in.",
      body: "Where noise cancellation and voice activity detection sit in the audio path.",
      nodes: [
        { label: "Raw audio", detail: "Street, car, office" },
        { label: "Denoise", detail: "Background removed" },
        { label: "Echo control", detail: "Agent's own voice out" },
        { label: "VAD", detail: "Speech or silence" },
        { label: "STT", detail: "Clean input" },
      ],
    },
    process: [
      { title: "Sample noisy calls", body: "The calls that go wrong today, collected and labeled." },
      { title: "Place the filters", body: "Decide where denoising and VAD run in your pipeline." },
      { title: "Tune thresholds", body: "Sensitivity set on your audio, not defaults." },
      { title: "Measure", body: "Transcripts and interruptions compared before and after." },
      { title: "Roll out", body: "Into live calls, watched closely at first." },
    ],
    useCases: [
      { title: "Callers on the move", body: "Street and car noise kept out of transcripts.", photo: "banking" },
      { title: "Busy contact centers", body: "Floor noise removed from advisor and agent audio.", photo: "call-centers" },
      { title: "Speakerphone calls", body: "Echo controlled so the agent doesn't hear itself.", photo: "healthcare" },
      { title: "Field and site teams", body: "Callers from loud workplaces understood.", photo: "insurance" },
    ],
    faq: [
      { q: "Does noise cancellation add delay?", a: "Very little when it's tuned for streaming. We measure it in your pipeline before rollout." },
      { q: "What is voice activity detection for?", a: "It tells the agent when the caller is speaking, so it doesn't interrupt or answer background voices." },
      { q: "Can it run on-premises?", a: "Yes. It runs inside your audio pipeline wherever that is deployed." },
      { q: "Will it remove other people's voices?", a: "Background speech can be reduced, but not always removed. We test on your calls and tell you what to expect." },
      { q: "Do we need new hardware?", a: "Usually not. It runs on the servers that already process your call audio." },
      { q: "How do we know it helped?", a: "We compare transcript accuracy and interruption rates on the same calls with and without it." },
    ],
    related: ["custom-stt", "webrtc", "media-servers"],
    seo: {
      title: "Noise cancellation & VAD for voice AI | LeapsDev",
      description:
        "Noise cancellation, echo control and voice activity detection tuned on your calls, so voice agents hear callers clearly and don't interrupt.",
    },
  },
];
