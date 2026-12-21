/* Copy shared by every service page of one kind: engineering ("build"), reviews ("advisory") and people
   ("team"). A service can still override a title with its own `titles`. */

export type ServiceKind = "build" | "advisory" | "team";

type TitleKey = "intro" | "capabilities" | "process" | "useCases" | "faq" | "related";

export const kindTitles: Record<ServiceKind, Partial<Record<TitleKey, string>>> = {
  build: { related: "Often built together." },
  advisory: {
    intro: "What we look at. Line by line.",
    capabilities: "What you get. In writing.",
    process: "How the review runs.",
    useCases: "When teams ask for it.",
    faq: "Before you book a review.",
    related: "Where a review usually leads.",
  },
  team: {
    capabilities: "Ways to work with us.",
    process: "How we work with your team.",
    useCases: "When teams bring us in.",
    faq: "Working with our engineers.",
    related: "Pairs well with.",
  },
};

export const quotePoints: Record<ServiceKind, string[]> = {
  build: ["An engineer replies, not a sales script", "A free discovery call on your real calls", "A plan for your stack and where it runs"],
  advisory: ["A clear scope before any work starts", "Findings you can act on, in writing", "No commitment to build with us afterwards"],
  team: ["Engineers matched to the gap you describe", "You meet them before they start", "Start small and scale up or down"],
};

export const teamSkills = {
  title: "Skills on the team.",
  items: [
    { title: "Voice AI agents", body: "Prompts, tools, guardrails, hand-off rules" },
    { title: "Speech models", body: "STT and TTS tuning on your audio" },
    { title: "Real-time media", body: "WebRTC, LiveKit, media servers" },
    { title: "Telephony", body: "SIP, PBX, dialers, VICIdial" },
    { title: "Backend and data", body: "CRM, APIs, call analytics" },
    { title: "DevOps", body: "Deploys, monitoring, on-call" },
  ],
};

export const teamKeep = {
  title: "What you keep",
  items: [
    { title: "The code", body: "In your repositories from day one." },
    { title: "The documentation", body: "Runbooks and decisions written down as we go." },
    { title: "The access", body: "Your accounts, your keys, your infrastructure." },
    { title: "The knowledge", body: "Your team learns the stack while we build it." },
  ],
};
