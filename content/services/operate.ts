import type { Service } from "../types";

/* Operate & Scale. Ongoing support after launch is a fact (BRIEF §1); no SLAs, response times or uptime figures. */

export const operate: Service[] = [
  {
    slug: "managed-operations",
    group: "operate",
    name: "Managed operations",
    line: "We run, watch and tune your voice agents after launch.",
    summary:
      "We run your voice agents after launch: monitoring live calls, fixing what breaks, tuning flows and keeping providers and infrastructure up to date.",
    visual: "pulse",
    intro: [
      "Launch is the start. Callers say new things, providers change, volumes grow. Managed operations keeps your voice agents working and improving without your team carrying it alone.",
      "We monitor live calls, handle incidents, review failed calls and ship improvements on a regular rhythm, wherever the stack runs.",
    ],
    layers: ["transport", "audio", "stt", "llm", "tts", "telephony"],
    capabilities: [
      { title: "Live call monitoring", body: "Call health and outcomes watched across every layer, with alerts when something drifts." },
      { title: "Incident handling", body: "Problems found, fixed and explained." },
      { title: "Regular tuning", body: "Flows improved from failed and difficult calls." },
      { title: "Updates", body: "Providers, models and servers kept current." },
      { title: "Reporting", body: "What happened, what changed and what's next." },
    ],
    flow: {
      title: "Watch, fix, tune, repeat.",
      body: "The loop we run on your voice agents after launch.",
      nodes: [
        { label: "Live calls", detail: "Your agents in production" },
        { label: "Monitoring", detail: "Health and outcomes" },
        { label: "Review", detail: "Failed calls examined" },
        { label: "Improve", detail: "Flows and settings tuned" },
        { label: "Release", detail: "Tested, then shipped" },
      ],
    },
    process: [
      { title: "Onboard", body: "We learn your agents, systems and contacts." },
      { title: "Set up monitoring", body: "Alerts and dashboards for every layer." },
      { title: "Agree the rhythm", body: "How often we review, report and release." },
      { title: "Run", body: "Monitoring, incidents and updates handled." },
      { title: "Improve", body: "Regular tuning from real calls." },
    ],
    useCases: [
      { title: "Teams without voice engineers", body: "Agents kept running without hiring a team.", photo: "operate" },
      { title: "On-premises stacks", body: "Your servers, operated with your team.", photo: "server-room" },
      { title: "High-volume contact centers", body: "Agents watched through peaks.", photo: "call-centers" },
      { title: "Agency portfolios", body: "Every client agent monitored in one place.", photo: "agencies" },
    ],
    faq: [
      { q: "Do you only operate agents you built?", a: "No. We can take over agents built by others, after a review." },
      { q: "What hours do you cover?", a: "We agree coverage with you before we start. Our office hours are on the contact page." },
      { q: "Can you operate an on-premises stack?", a: "Yes, with access arranged with your team, or alongside your own operators." },
      { q: "How do we know what you changed?", a: "Every change is logged and included in regular reports." },
      { q: "Can our team take over later?", a: "Yes. We document everything so a hand-over is straightforward." },
      { q: "Is tuning included?", a: "Yes. Improving flows from real calls is part of the service, not an extra." },
    ],
    related: ["call-analytics-data", "agent-testing", "load-quality-testing"],
    seo: {
      title: "Managed operations for voice agents | LeapsDev",
      description:
        "We run your voice agents after launch: live call monitoring, incident handling, regular tuning and updates, in the cloud or on-premises.",
    },
  },
  {
    slug: "call-analytics-data",
    group: "operate",
    name: "Call analytics & data",
    line: "Transcripts, outcomes and trends from every call.",
    summary:
      "Call data turned into answers: transcripts, summaries and outcomes from every call, in reports and pipelines your team already uses.",
    visual: "pulse",
    intro: [
      "Every voice agent call produces data: audio, transcript, actions taken and how it ended. Call analytics turns that into answers: why people call, where the agent struggles, what to fix next.",
      "We build the pipeline from your calls to your reporting or data warehouse, with the outcomes and labels your business cares about.",
    ],
    layers: ["stt", "llm"],
    capabilities: [
      { title: "Outcomes per call", body: "Resolved, transferred, abandoned: labeled automatically." },
      { title: "Call reasons", body: "Why people call, grouped and counted." },
      { title: "Summaries and transcripts", body: "Searchable records of every call." },
      { title: "Your reporting tools", body: "Data sent to your warehouse or BI tool." },
      { title: "Data you control", body: "Retention and access set by you." },
    ],
    flow: {
      title: "From finished call to useful report.",
      body: "How call data moves into your reporting.",
      nodes: [
        { label: "Finished call", detail: "Audio and events" },
        { label: "Transcript", detail: "Who said what" },
        { label: "Labels", detail: "Reason and outcome" },
        { label: "Pipeline", detail: "To your warehouse" },
        { label: "Reports", detail: "In your BI tool" },
      ],
    },
    process: [
      { title: "Agree the questions", body: "What your team needs to know from calls." },
      { title: "Define labels", body: "Outcomes and reasons that match your business." },
      { title: "Build the pipeline", body: "From call to warehouse or BI tool." },
      { title: "Check accuracy", body: "Labels reviewed against real calls." },
      { title: "Hand over reports", body: "Reports your team can use and change." },
    ],
    useCases: [
      { title: "Why customers call", body: "Call reasons ranked to guide what to automate next.", photo: "call-centers" },
      { title: "Agent performance", body: "Where the agent resolves calls and where it transfers.", photo: "operate" },
      { title: "Claims insight", body: "Patterns across claims calls.", photo: "insurance" },
      { title: "Client reporting", body: "Agencies show each client what their agent did.", photo: "agencies" },
    ],
    faq: [
      { q: "Does this work with agents you didn't build?", a: "Yes, if we can get the call audio or transcripts and events." },
      { q: "Where does the data go?", a: "To your data warehouse or BI tool, or a store we set up in your environment." },
      { q: "Can it label calls automatically?", a: "Yes. A language model labels reasons and outcomes, checked against samples reviewed by people." },
      { q: "How long is data kept?", a: "As long as you decide. Retention is set to your rules." },
      { q: "Can it run on-premises?", a: "Yes. Transcription, labeling and storage can all run in your network." },
      { q: "Can we search transcripts?", a: "Yes, by caller, date, reason or outcome." },
    ],
    related: ["managed-operations", "crm-integration", "custom-stt"],
    seo: {
      title: "Call analytics & data for voice AI | LeapsDev",
      description:
        "Transcripts, summaries, call reasons and outcomes from every voice agent call, piped into your warehouse and reporting tools.",
    },
  },
];
