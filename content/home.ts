import { mailHref, telHref, waHref } from "@/lib/links";
import type { CallScript, HomeContent, Site } from "./types";

/* ===========================================================================
   All homepage copy lives here. Facts come only from docs/BRIEF.md §1, §2, §4
   and the current leapsdev.com. An empty array hides its section.
   Names inside mockups are sample data, not clients.
   ======================================================================== */

const site: Site = {
  name: "LeapsDev",
  legalName: "LeapsDev.com (Pvt) Ltd.",
  url: "https://leapsdev.com",
  logo: {
    src: "/brand/leapsdev-wordmark.png", // wordmark without the tagline; swap for an .svg when available
    alt: "LeapsDev",
    width: 390,
    height: 101,
  },
  logoLight: "/brand/leapsdev-wordmark-light.png",
  email: "Contact@leapsdev.com",
  phones: [
    { label: "US", display: "+1 786 952 0251", e164: "+17869520251" },
    { label: "UK", display: "+44 7886 116711", e164: "+447886116711" },
  ],
  whatsapp: { label: "WhatsApp", display: "+92 327 1080439", digits: "923271080439" },
  hours: [
    { days: "Mon–Fri", time: "9:00 AM – 6:00 PM EST" },
    { days: "Sat", time: "10:00 AM – 4:00 PM EST" },
  ],
  offices: [
    { city: "Miami", region: "Florida, USA" },
    { city: "Kasur", region: "Pakistan" },
  ],
};

const bookDemo = { label: "Book a free demo", href: "#contact", variant: "primary" } as const;

/* ---------------------------------------------------------------------------
   Call scripts (hero + voice demo + voice product tab)
   ------------------------------------------------------------------------ */
const leadQualificationCall: CallScript = {
  id: "lead-qualification",
  direction: "outbound",
  contact: { name: "Daniel R.", phone: "+1 (305) 555-0142", context: "Outbound · Website lead" },
  checklistTitle: "Qualification",
  checklist: [
    { id: "interest", label: "Confirmed interest" },
    { id: "volume", label: "Call volume" },
    { id: "timeline", label: "Timeline" },
    { id: "decision", label: "Decision maker" },
  ],
  lines: [
    {
      speaker: "agent",
      text: "Hi Daniel, I'm calling about the request you sent from our website this morning. Is now a good time?",
    },
    { speaker: "caller", text: "Yes, I've got a few minutes.", ticks: ["interest"] },
    {
      speaker: "agent",
      text: "Great. You mentioned missed calls. Roughly how many calls does your team get a day?",
    },
    { speaker: "caller", text: "Around 200, and we miss most of the ones after 6 pm.", ticks: ["volume"] },
    { speaker: "agent", text: "Understood. When would you want something live?" },
    { speaker: "caller", text: "Ideally within the next month.", ticks: ["timeline"] },
    { speaker: "agent", text: "And is anyone else involved in the decision?" },
    { speaker: "caller", text: "Just me and our operations lead.", ticks: ["decision"] },
    {
      speaker: "agent",
      text: "Perfect. I can book a 30-minute call with our team for you both. Does Thursday at 2 pm work?",
    },
    { speaker: "caller", text: "Thursday at 2 works." },
  ],
  outcome: { label: "Meeting booked · Thu 2:00 PM", detail: "Synced to HubSpot" },
};

const supportCall: CallScript = {
  id: "inbound-support",
  direction: "inbound",
  contact: { name: "Maria L.", phone: "+1 (212) 555-0187", context: "Inbound · Support line" },
  checklistTitle: "Resolution",
  checklist: [
    { id: "verified", label: "Caller verified" },
    { id: "order", label: "Order found" },
    { id: "answered", label: "Question answered" },
    { id: "logged", label: "Ticket logged" },
  ],
  lines: [
    { speaker: "agent", text: "Thanks for calling. How can I help today?" },
    { speaker: "caller", text: "Hi, I ordered a jacket last week and it still hasn't arrived." },
    { speaker: "agent", text: "Let me check that for you. What's the email address on the order?" },
    { speaker: "caller", text: "It's maria.l@example.com.", ticks: ["verified"] },
    {
      speaker: "agent",
      text: "Thanks, Maria. I've found order 48213. It shipped on Tuesday and it's out for delivery today.",
      ticks: ["order"],
    },
    { speaker: "caller", text: "Oh, great. Thank you." },
    {
      speaker: "agent",
      text: "I've emailed you the tracking link as well. Is there anything else I can help with?",
      ticks: ["answered"],
    },
    { speaker: "caller", text: "No, that's everything.", ticks: ["logged"] },
  ],
  outcome: { label: "Resolved on the first call", detail: "Ticket logged in Zoho" },
};

const bookingCall: CallScript = {
  id: "appointment-booking",
  direction: "inbound",
  contact: { name: "James K.", phone: "+1 (617) 555-0119", context: "Inbound · Clinic front desk" },
  checklistTitle: "Booking",
  checklist: [
    { id: "patient", label: "Returning patient" },
    { id: "reason", label: "Reason for visit" },
    { id: "slot", label: "Slot confirmed" },
    { id: "reminder", label: "Reminder scheduled" },
  ],
  lines: [
    { speaker: "agent", text: "Good morning, you've reached the clinic. Are you a new or a returning patient?" },
    { speaker: "caller", text: "Returning. I'd like to book a check-up.", ticks: ["patient", "reason"] },
    { speaker: "agent", text: "Of course. I have Wednesday at 10:30 AM or Friday at 4:00 PM. Which suits you?" },
    { speaker: "caller", text: "Friday at 4 is better for me." },
    {
      speaker: "agent",
      text: "You're booked for Friday at 4:00 PM. I'll text you a reminder the day before.",
      ticks: ["slot", "reminder"],
    },
    { speaker: "caller", text: "Perfect, thank you." },
  ],
  outcome: { label: "Appointment booked · Fri 4:00 PM", detail: "Added to the calendar, SMS reminder set" },
};

const propertyCall: CallScript = {
  id: "outbound-qualification",
  direction: "outbound",
  contact: { name: "Omar S.", phone: "+1 (786) 555-0163", context: "Outbound · Property inquiry" },
  checklistTitle: "Qualification",
  checklist: [
    { id: "budget", label: "Budget" },
    { id: "area", label: "Preferred area" },
    { id: "timeline", label: "Move-in timeline" },
    { id: "viewing", label: "Viewing booked" },
  ],
  lines: [
    {
      speaker: "agent",
      text: "Hi Omar, I'm following up on your inquiry about two-bedroom apartments. Do you have a minute?",
    },
    { speaker: "caller", text: "Sure, go ahead." },
    { speaker: "agent", text: "What budget range are you working with?" },
    { speaker: "caller", text: "Somewhere between 350 and 400 thousand.", ticks: ["budget"] },
    { speaker: "agent", text: "And which areas are you looking at?" },
    { speaker: "caller", text: "Downtown, or close to it.", ticks: ["area"] },
    { speaker: "agent", text: "When are you hoping to move?" },
    { speaker: "caller", text: "In the next two or three months.", ticks: ["timeline"] },
    { speaker: "agent", text: "We have two listings that fit. Can I book you a viewing on Saturday at 11?" },
    { speaker: "caller", text: "Yes, let's do that.", ticks: ["viewing"] },
  ],
  outcome: { label: "Viewing booked · Sat 11:00 AM", detail: "Lead scored and synced to Salesforce" },
};

const paymentCall: CallScript = {
  id: "payment-reminder",
  direction: "outbound",
  contact: { name: "Lena W.", phone: "+1 (415) 555-0176", context: "Outbound · Invoice reminder" },
  checklistTitle: "Collection",
  checklist: [
    { id: "identity", label: "Contact confirmed" },
    { id: "invoice", label: "Invoice explained" },
    { id: "link", label: "Payment link sent" },
    { id: "followup", label: "Follow-up scheduled" },
  ],
  lines: [
    { speaker: "agent", text: "Hi, may I speak with Lena, please?" },
    { speaker: "caller", text: "Speaking.", ticks: ["identity"] },
    {
      speaker: "agent",
      text: "Hi Lena, this is a quick reminder about invoice 1042 for $480, which was due on the 15th.",
      ticks: ["invoice"],
    },
    { speaker: "caller", text: "Ah, I completely forgot. Can I pay by card?" },
    { speaker: "agent", text: "Yes. I've just texted you a secure payment link.", ticks: ["link"] },
    { speaker: "caller", text: "Got it. I'll pay it this afternoon." },
    {
      speaker: "agent",
      text: "Thank you. If it's still open on Friday, I'll check in again.",
      ticks: ["followup"],
    },
  ],
  outcome: { label: "Payment link sent", detail: "Invoice status updated in HubSpot" },
};

const leadCallCaption =
  "Example call: an AI voice agent calls a website lead, confirms interest, call volume, timeline and decision maker, books a meeting for Thursday at 2 PM and syncs it to HubSpot.";

/* ---------------------------------------------------------------------------
   Page
   ------------------------------------------------------------------------ */
export const home: HomeContent = {
  site,

  seo: {
    title: "LeapsDev | AI voice agents, chat agents and automation",
    description:
      "LeapsDev builds AI voice agents, chat agents and automations that plug into the CRM and tools you already use, and a full engineering team to build anything around them.",
    ogImage: "/og.png",
  },

  ui: {
    call: {
      connecting: "Connecting…",
      live: "Live call",
      ended: "Call ended",
      agent: "AI agent",
      calling: "Calling",
      answering: "Answering",
      recording: "Recording",
      transcribing: "Transcribing live",
    },
    mockups: {
      messagePlaceholder: "Message",
      askPlaceholder: "Ask about a policy, a client or a process",
      sourcesLabel: "Sources",
      agentLabel: "Copilot",
      stepDone: "Done",
    },
  },

  nav: {
    skip: "Skip to content",
    label: "Main",
    productsLabel: "AI Products",
    productsAll: { label: "Compare all four products", href: "#products" },
    links: [
      { label: "Services", href: "#services" },
      { label: "How we work", href: "#how" },
      { label: "About", href: "#why" },
      { label: "Contact", href: "#contact" },
    ],
    whatsappLabel: "Chat with us on WhatsApp",
    whatsappCta: "Chat on WhatsApp",
    cta: bookDemo,
    menuLabel: "Open menu",
    menuTitle: "Menu",
  },

  hero: {
    announcement: { label: "AI voice agents for sales & support", href: "#demo" },
    title: {
      lead: "AI agents that",
      rotate: ["answer your calls.", "qualify your leads.", "book your meetings.", "follow up for you."],
      sr: "AI agents that answer your calls, qualify your leads, book your meetings and follow up for you.",
    },
    lede: "LeapsDev builds AI voice agents, chat agents and automations that plug into the CRM and tools you already use, and a full engineering team to build anything around them.",
    ctas: [bookDemo, { label: "Hear it in action", href: "#demo", variant: "secondary" }],
    proof: { label: "Works with", tools: ["HubSpot", "Zoho", "Salesforce", "Pabbly"] },
    call: leadQualificationCall,
    callCaption: leadCallCaption,
    chips: [
      { label: "Lead qualified", icon: "check" },
      { label: "Meeting booked", icon: "calendar" },
      { label: "Synced to HubSpot", icon: "sync" },
      { label: "Answers 24/7", icon: "clock" },
    ],
  },

  showcase: {
    id: "live-call",
    eyebrow: "See it work",
    title: "One call: qualified, booked and logged in your CRM.",
    lede: "A LeapsDev voice agent calls a new website lead, asks your qualifying questions, books the meeting and writes it all to HubSpot before the next call starts.",
  },

  worksWith: {
    id: "integrations",
    eyebrow: "Works with",
    title: "Answers on your channels. Updates the tools you already run.",
    lede: "Your agent picks up calls and messages where customers already reach you, then writes every result straight into your CRM and calendar.",
    center: "LeapsDev agent",
    channelsLabel: "Channels",
    toolsLabel: "Your tools",
    channels: [
      { name: "Phone calls", icon: "phone" },
      { name: "WhatsApp", icon: "whatsapp" },
      { name: "Website chat", icon: "chat" },
      { name: "Instagram", icon: "instagram" },
    ],
    tools: [
      { name: "HubSpot", kind: "CRM", icon: "crm" },
      { name: "Salesforce", kind: "CRM", icon: "crm" },
      { name: "Zoho", kind: "CRM", icon: "crm" },
      { name: "Google Calendar", kind: "Calendar", icon: "calendar" },
    ],
  },

  integrations: {
    label: "CRMs, tools and channels we connect to",
    items: [
      { name: "HubSpot", kind: "crm" },
      { name: "Zoho", kind: "crm" },
      { name: "Salesforce", kind: "crm" },
      { name: "Pabbly", kind: "automation" },
      { name: "WhatsApp", kind: "channel" },
      { name: "Instagram", kind: "channel" },
      { name: "Messenger", kind: "channel" },
      { name: "Website chat", kind: "channel" },
    ],
  },

  products: {
    id: "products",
    eyebrow: "AI products",
    title: "One team for every AI agent your business needs",
    lede: "Four products that run on the tools you already use, built and supported by our own engineers.",
    items: [
      {
        id: "voice",
        icon: "phone",
        name: "AI Voice Agents",
        value: "Inbound and outbound calls answered, qualified and logged in your CRM.",
        bullets: [
          "Answers, qualifies and books appointments on the call",
          "Follows up, and transfers to a person when a call needs one",
          "Logs every call and its outcome in your CRM",
        ],
        cta: bookDemo,
        mockup: { kind: "call", script: leadQualificationCall, caption: leadCallCaption },
      },
      {
        id: "chat",
        icon: "chat",
        name: "AI Chat Agents",
        value: "Support, FAQs and lead qualification on your website and messaging apps, 24/7.",
        bullets: [
          "Runs on your website, WhatsApp, Instagram and Messenger",
          "Answers questions in your brand's tone",
          "Captures and qualifies leads straight into your CRM",
        ],
        cta: bookDemo,
        mockup: {
          kind: "chat",
          channel: "WhatsApp",
          header: { title: "Your store", subtitle: "AI agent · replies instantly" },
          messages: [
            { from: "customer", text: "Hi! Do you ship to Canada?", time: "09:41" },
            {
              from: "agent",
              text: "Hi! Yes, we ship to Canada. Delivery takes 5–7 business days, and shipping is free on orders over $75.",
              time: "09:41",
            },
            { from: "customer", text: "Great. Do you take bulk orders for businesses?", time: "09:42" },
            {
              from: "agent",
              text: "We do. Can I have your name and email so our sales team can send you a quote?",
              time: "09:42",
            },
            { from: "customer", text: "Sam Patel, sam@example.com", time: "09:43" },
            { from: "agent", text: "Thanks, Sam. You'll have a quote in your inbox today.", time: "09:43" },
          ],
          capture: {
            label: "Lead captured · synced to HubSpot",
            fields: [
              { label: "Name", value: "Sam Patel" },
              { label: "Email", value: "sam@example.com" },
              { label: "Interest", value: "Bulk order" },
            ],
          },
        },
      },
      {
        id: "automation",
        icon: "workflow",
        name: "Automation Pipelines",
        value: "Workflows built on the CRMs, forms and email you already use.",
        bullets: [
          "Lead routing and follow-up sequences",
          "Invoicing and payment collection",
          "Automated reporting for your team",
        ],
        cta: bookDemo,
        mockup: {
          kind: "flow",
          trigger: "New form submission",
          status: "Ran 2 min ago · all steps passed",
          nodes: [
            { id: "form", label: "Website form", tool: "Trigger", icon: "form" },
            { id: "enrich", label: "Score and enrich lead", tool: "AI step", icon: "enrich" },
            { id: "crm", label: "Create contact and deal", tool: "HubSpot", icon: "crm" },
            { id: "email", label: "Send personal follow-up", tool: "Email", icon: "email" },
            { id: "slack", label: "Notify #sales", tool: "Slack", icon: "slack" },
          ],
        },
      },
      {
        id: "custom-ai",
        icon: "doc-search",
        name: "Custom AI & LLMs",
        value: "Models and copilots trained on how your business works.",
        bullets: [
          "LLM training and fine-tuning",
          "Internal copilots that answer from your documents",
          "Custom ML engineering",
        ],
        cta: bookDemo,
        mockup: {
          kind: "docs",
          header: { title: "Company copilot", subtitle: "Answers from your documents" },
          question: "What's our refund window for annual plans?",
          answer:
            "Annual plans can be refunded in full within 30 days of purchase. After 30 days, refunds are prorated for the unused months.",
          sources: [
            { title: "Refund policy.pdf", locator: "p. 2" },
            { title: "Billing FAQ", locator: "Section 4" },
          ],
        },
      },
    ],
  },

  voiceDemo: {
    id: "demo",
    eyebrow: "Voice agent in action",
    title: "Pick a call. Watch the agent handle it.",
    lede: "Four everyday calls, scripted so you can see how the agent listens, answers and updates your systems.",
    scenariosLabel: "Choose a call",
    replayLabel: "Replay call",
    scenarios: [
      {
        id: "support",
        label: "Inbound support",
        script: supportCall,
        caption:
          "Example call: a customer asks about a late order. The agent verifies her email, finds the order, says it is out for delivery today, emails the tracking link and logs a ticket in Zoho.",
      },
      {
        id: "booking",
        label: "Appointment booking",
        script: bookingCall,
        caption:
          "Example call: a returning patient calls a clinic. The agent offers two slots, books Friday at 4 PM, adds it to the calendar and schedules an SMS reminder.",
      },
      {
        id: "qualification",
        label: "Outbound lead qualification",
        script: propertyCall,
        caption:
          "Example call: the agent calls a property inquiry, confirms budget, area and move-in timeline, books a viewing for Saturday at 11 AM and syncs the lead to Salesforce.",
      },
      {
        id: "payment",
        label: "Payment reminder",
        script: paymentCall,
        caption:
          "Example call: the agent reminds a customer about an unpaid invoice, texts a secure payment link, schedules a follow-up and updates the invoice status in HubSpot.",
      },
    ],
  },

  howWeWork: {
    id: "how",
    eyebrow: "How we work",
    title: "From first call to a live agent",
    lede: "Four steps, and you see it working before anything goes live.",
    steps: [
      {
        title: "Free 30-\u2060min consultation", // word joiner: never break after the hyphen
        body: "Tell us what you want automated. We find the calls, chats and workflows worth handing to AI.",
        visual: { kind: "booking", title: "Discovery call", slot: "Today · 30 min", confirm: "Confirmed" },
      },
      {
        title: "Plan and prototype",
        body: "We write the scripts and flows, choose the integrations and show you a working prototype.",
        visual: { kind: "flow", nodes: ["Greeting", "Qualify", "Book"] },
      },
      {
        title: "Build and connect to your tools",
        body: "We build the agent or app and connect it to your CRM, forms, calendar and messaging channels.",
        visual: {
          kind: "connect",
          center: "LeapsDev agent",
          tools: [
            { name: "HubSpot", icon: "crm" },
            { name: "WhatsApp", icon: "whatsapp" },
            { name: "Calendar", icon: "calendar" },
          ],
        },
      },
      {
        title: "Launch, monitor and improve",
        body: "We go live, review real conversations and tune scripts and flows based on what happens.",
        visual: {
          kind: "monitor",
          title: "Conversations",
          rows: [
            { name: "Inbound call · Booking", status: "Live" },
            { name: "WhatsApp · Pricing question", status: "Reviewed" },
            { name: "Follow-up call · Script", status: "Improved" },
          ],
          trendLabel: "Calls answered this week",
        },
      },
    ],
    note: "Most projects start within 48 hours of the discovery call.",
  },

  why: {
    id: "why",
    eyebrow: "Why LeapsDev",
    title: "An AI company with an engineering team behind it",
    items: [
      {
        icon: "users",
        title: "One team for AI, software and marketing",
        body: "The agents, the apps around them and the campaigns that feed them come from one team, so nothing gets lost between vendors.",
        visual: {
          kind: "team",
          center: "LeapsDev",
          roles: [
            { label: "AI engineers", icon: "sparkles" },
            { label: "Developers", icon: "code" },
            { label: "Designers", icon: "design" },
            { label: "Marketers", icon: "marketing" },
          ],
        },
      },
      {
        icon: "plug",
        title: "Works on your existing CRM and tools",
        body: "We connect to HubSpot, Zoho, Salesforce, Pabbly and the tools you already run. No platform switch.",
        visual: { kind: "tools", tools: ["HubSpot", "Zoho", "Salesforce", "Pabbly", "WhatsApp"] },
      },
      {
        icon: "trending",
        title: "Built around ROI, not demos",
        body: "Every project starts from a business result, such as calls answered, leads qualified or hours saved, and we build toward it.",
        visual: { kind: "roi", bars: ["Calls answered", "Leads qualified", "Hours saved"] },
      },
      {
        icon: "support",
        title: "Post-launch support",
        body: "We stay on after launch, with optional ongoing support and maintenance packages.",
        visual: {
          kind: "support",
          rows: [
            { label: "Monitoring", status: "Active" },
            { label: "Tuning", status: "Active" },
            { label: "Support", status: "Active" },
          ],
        },
      },
      {
        icon: "lock",
        title: "Clear ownership of code and data",
        body: "The code, the agent setup and the data your agents collect belong to your business.",
        visual: {
          kind: "ownership",
          tree: [
            { name: "your-repo/", depth: 0 },
            { name: "agent-config/", depth: 1 },
            { name: "integrations/", depth: 1 },
            { name: "your-data/", depth: 1 },
          ],
          badge: "Your code · Your data",
        },
      },
    ],
  },

  buildTeam: {
    id: "services",
    eyebrow: "Services",
    title: "We also build it for you",
    lede: "Need the app, the site or the campaign around your agents? Our software, marketing and design team builds it.",
    services: [
      {
        icon: "saas",
        name: "SaaS Development",
        line: "From idea to infrastructure, fully engineered.",
        items: ["SaaS MVP development", "API development and integration", "DevOps setup and deployment"],
      },
      {
        icon: "web-mobile",
        name: "Web & Mobile Apps",
        line: "Responsive apps that work well on every device.",
        items: [
          "Cross-platform Android, iOS and web",
          "E-commerce and multi-vendor platforms",
          "Maintenance, support and migration",
        ],
      },
      {
        icon: "marketing",
        name: "Sales & Marketing",
        line: "Drive demand and close faster.",
        items: ["Lead generation", "Pay-per-click ads", "Outreach and email marketing"],
      },
      {
        icon: "design",
        name: "Design & Branding",
        line: "Designs that look good and convert better.",
        items: ["UI/UX design for web and mobile", "Brand identity and logo systems", "Design systems and prototypes"],
      },
    ],
    engagement: {
      title: "Two ways to work with us",
      models: [
        {
          name: "Extend your team",
          body: "Need to fill gaps in your development team or add a specific skill set? Our people join your team and work in your process.",
          points: ["Fill gaps in your team", "Add specific skill sets"],
          cta: { label: "Book a free consultation", href: "#contact", variant: "secondary" },
        },
        {
          name: "Full product delivery",
          body: "Have an idea but no team? We provide the full package, from developers to project managers, so you can focus on your business.",
          points: ["Developers to project managers", "One team from plan to launch"],
          cta: { label: "Book a free consultation", href: "#contact", variant: "primary" },
        },
      ],
    },
  },

  industries: {
    id: "industries",
    eyebrow: "Industries",
    title: "Built for businesses that run on calls and messages",
    lede: "We work with businesses of every size, from solo founders to enterprises.",
    items: [
      {
        icon: "headset",
        name: "BPOs & call centers",
        useCase: "Voice agents take overflow and after-hours calls and log every one in the CRM.",
      },
      {
        icon: "real-estate",
        name: "Real estate",
        useCase: "Qualify buyer and renter inquiries and book viewings automatically.",
      },
      {
        icon: "clinic",
        name: "Healthcare clinics",
        useCase: "Answer patient questions, book appointments and send reminders.",
      },
      {
        icon: "retail",
        name: "E-commerce & retail",
        useCase: "Answer order and shipping questions on WhatsApp, Instagram and your site.",
      },
      {
        icon: "dashboard",
        name: "SaaS",
        useCase: "Qualify sign-ups and route the best leads to your sales team.",
      },
      {
        icon: "education",
        name: "Coaching & education",
        useCase: "Answer enrollment questions and book discovery calls.",
      },
    ],
  },

  testimonials: {
    id: "testimonials",
    eyebrow: "Client stories",
    title: "What our clients say",
    // Hidden until verified client quotes are available (owner decision).
    items: [],
  },

  faq: {
    id: "faq",
    eyebrow: "FAQ",
    title: "Questions we hear often",
    items: [
      {
        question: "What makes LeapsDev different?",
        answer:
          "One team covers AI agents, software, marketing and design, so nothing gets lost between vendors. Every project is planned around ROI, usability and scalability.",
      },
      {
        question: "How soon can we get started?",
        answer: "Usually within 48 hours of the discovery call. We move fast without cutting corners on quality.",
      },
      {
        question: "Do you offer post-launch support?",
        answer: "Yes. Every solution comes with optional ongoing support and maintenance packages.",
      },
      {
        question: "What kind of businesses do you work with?",
        answer:
          "Businesses of every size, from solo founders to enterprises, in industries such as BPO, SaaS, retail and coaching.",
      },
      {
        question: "Can you integrate with my current CRM or tools?",
        answer: "Yes. We integrate with HubSpot, Zoho, Salesforce, Pabbly and many other tools.",
      },
      {
        question: "Will an AI voice agent sound robotic?",
        answer:
          "No. The agent speaks naturally and follows a script written for your business. It answers questions, handles objections and books appointments, and it transfers the call to a person when needed.",
      },
      {
        question: "Which channels can the agents run on?",
        answer:
          "Voice agents handle inbound and outbound phone calls. Chat agents run on your website, WhatsApp, Instagram and Messenger. Both log conversations in your CRM.",
      },
      {
        question: "Who owns the code and data?",
        answer:
          "You do. The code we write, the agent setup and the data your agents collect belong to your business.",
      },
    ],
    help: {
      title: "Still have questions?",
      body: "Message us on WhatsApp and talk to our team directly.",
      cta: { label: "WhatsApp us", href: waHref(site.whatsapp.digits), external: true, variant: "secondary" },
    },
  },

  finalCta: {
    title: "Tell us what you want automated. We'll show you how in 30 minutes.",
    lede: "Book a free 30-minute consultation. Most projects start within 48 hours of the discovery call.",
    primary: bookDemo,
    whatsapp: { label: "Chat on WhatsApp", href: waHref(site.whatsapp.digits), external: true, variant: "secondary" },
  },

  contact: {
    id: "contact",
    eyebrow: "Contact",
    title: "Book your free 30-\u2060minute consultation", // word joiner: never break after the hyphen
    lede: "Tell us about your project and we'll set up a call with the right people from our team.",
    channelsTitle: "Talk to us",
    hoursTitle: "Hours",
    officesTitle: "Offices",
    emailLabel: "Email",
    form: {
      fields: [
        { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
        { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
        { name: "phone", label: "Phone", type: "tel", required: false, autoComplete: "tel" },
        { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization" },
        { name: "projectType", label: "Project type", type: "select", required: true },
        {
          name: "details",
          label: "Project details",
          type: "textarea",
          required: true,
          placeholder: "What do you want automated or built? Include the tools you use today.",
        },
      ],
      projectTypes: [
        "AI voice agent",
        "AI chat agent",
        "Automation pipeline",
        "Custom AI or LLM",
        "SaaS development",
        "Web or mobile app",
        "Sales and marketing",
        "Design and branding",
        "Not sure yet",
      ],
      selectPlaceholder: "Choose one",
      requiredHint: "Required",
      endpoint: "https://api.web3forms.com/submit",
      subject: "New website enquiry — {name}",
      submitLabel: "Send message",
      sendingLabel: "Sending…",
      successMessage: "Thanks, {name}. We'll reply within 24 hours.",
      errorMessage: "Your message couldn't be sent. Check your connection and try again, or message us on WhatsApp.",
      notConfiguredMessage: "This form isn't connected yet, so your message wasn't sent. Message us on WhatsApp instead.",
      whatsappFallback: { label: "Chat with us on WhatsApp", href: waHref(site.whatsapp.digits), external: true },
      whatsappAlt: { prompt: "Prefer WhatsApp?", label: "Chat with us", href: waHref(site.whatsapp.digits), external: true },
      errors: {
        required: "Fill in this field.",
        email: "Enter an email address like name@company.com.",
        phone: "Enter a phone number with digits only, spaces or +.",
        summary: "Check the highlighted fields.",
      },
    },
  },

  footer: {
    blurb: "AI agents that talk, sell and work for your business. Built and run by our own engineers.",
    socialsLabel: "Reach LeapsDev",
    socials: [
      { label: "WhatsApp", href: waHref(site.whatsapp.digits), external: true, icon: "whatsapp" },
      { label: "Email", href: mailHref(site.email), icon: "email" },
    ],
    columns: [
      {
        title: "AI Products",
        links: [
          { label: "AI Voice Agents", href: "#product-voice" },
          { label: "AI Chat Agents", href: "#product-chat" },
          { label: "Automation Pipelines", href: "#product-automation" },
          { label: "Custom AI & LLMs", href: "#product-custom-ai" },
        ],
      },
      {
        title: "Services",
        links: [
          { label: "SaaS Development", href: "#services" },
          { label: "Web & Mobile Apps", href: "#services" },
          { label: "Sales & Marketing", href: "#services" },
          { label: "Design & Branding", href: "#services" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "How we work", href: "#how" },
          { label: "Why LeapsDev", href: "#why" },
          { label: "Industries", href: "#industries" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      {
        title: "Contact",
        links: [
          ...site.phones.map((p) => ({ label: `${p.label} ${p.display}`, href: telHref(p.e164) })),
          { label: `WhatsApp ${site.whatsapp.display}`, href: waHref(site.whatsapp.digits), external: true },
          { label: site.email, href: mailHref(site.email) },
        ],
      },
    ],
    copyright: "© 2026 LeapsDev.com (Pvt) Ltd.",
    legal: [], // Privacy / Terms come back when those pages exist
  },
};
