import type { WhiteLabelPage } from "./types";

/* LeapsDev White-label page (docs/PRODUCT-DESIGN.md, "your brand"). Coming soon: future tense.
   Agency brands, client names, minutes and revenue in the mockups are sample data. White-label has no
   published price yet, so the margin calculator's platform cost is an example the visitor can change. */

export const whiteLabelPage: WhiteLabelPage = {
  sampleNote: "Screens show sample data.",
  hero: {
    pickLabel: "Try a brand",
    label: "Sample agency console under the selected brand: the brand's name and domain, client stats, monthly revenue and a table of clients.",
    themes: [
      { id: "northwind", name: "Northwind Voice", domain: "app.northwindvoice.com", swatch: "ink", mark: "circle" },
      { id: "acme", name: "Acme Calls", domain: "calls.acme-agency.com", swatch: "signal", mark: "square" },
      { id: "yours", name: "Your brand", domain: "app.yourbrand.com", swatch: "stone", mark: "bolt" },
    ],
    console: {
      nav: ["Clients", "Agents", "Numbers", "Usage", "Billing", "Settings"],
      title: "Clients",
      action: "New client",
      revenue: { label: "Revenue this month", value: "$6,240", delta: "+12% on last month", bars: [38, 46, 41, 55, 52, 63, 60, 72, 69, 81] },
      stats: [
        { label: "Clients", value: "5" },
        { label: "Active agents", value: "11" },
        { label: "Minutes this month", value: "18,420" },
      ],
      columns: ["Client", "Agents", "Minutes this month", "Plan", "Status"],
      clients: [
        { name: "Dental clinic group", agents: 3, minutes: "4,210", plan: "Growth", status: "Active" },
        { name: "Realty office", agents: 2, minutes: "2,980", plan: "Starter", status: "Active" },
        { name: "Plumbing services", agents: 2, minutes: "6,140", plan: "Growth", status: "Over plan" },
        { name: "Law firm intake", agents: 1, minutes: "610", plan: "Starter", status: "Trial" },
        { name: "Car dealership", agents: 3, minutes: "4,480", plan: "Growth", status: "Active" },
      ],
    },
  },

  brand: {
    eyebrow: "Your brand",
    title: "Your name on everything clients see.",
    lede: "You'll set the product name, logo, colours, domain and emails once. Every client sees only you.",
    items: [
      { title: "Product name and logo", body: "On the sign-in page, the dashboard and every email." },
      { title: "Your colours", body: "Buttons, charts and highlights in your palette." },
      { title: "Your domain", body: "Clients sign in at an address you own." },
      { title: "Emails from you", body: "Invites, reports and receipts sent in your name." },
      { title: "A workspace per client", body: "Their own agents and numbers, with Admin, Write and Read roles." },
    ],
    signIn: { title: "Sign in to Northwind Voice", email: "Work email", button: "Continue", footer: "app.northwindvoice.com" },
    workspace: {
      title: "Dental clinic group",
      agentsTitle: "Agents",
      agents: [
        { name: "Front desk", state: "Live" },
        { name: "After hours", state: "Live" },
        { name: "Reminders", state: "Draft" },
      ],
      rolesTitle: "Team",
      roles: [
        { person: "Practice manager", role: "Admin" },
        { person: "Reception lead", role: "Write" },
        { person: "Accountant", role: "Read" },
      ],
    },
  },

  pricing: {
    eyebrow: "Your prices",
    title: "Your price on every minute. Your margin on every client.",
    lede: "You'll set a monthly price, included minutes and an overage rate per client, then bill them directly.",
    editor: {
      title: "Plan",
      client: "Dental clinic group",
      note: "Example plan. You set your own.",
      fields: [
        { label: "Monthly price", prefix: "$", suffix: "/ month", key: "price" },
        { label: "Included minutes", suffix: "min", key: "minutes" },
        { label: "Overage rate", prefix: "$", suffix: "/ min", key: "overage" },
      ],
      initial: { price: 499, minutes: 3000, overage: 0.18 },
    },
    margin: {
      title: "Margin on this client",
      usage: "Minutes used this month",
      usageRange: { min: 500, max: 8000, step: 100, initial: 3600 },
      cost: "Platform cost per minute",
      costHint: "Example figure. White-label pricing will be set when it opens.",
      initialCost: 0.06,
      rows: { revenue: "Client pays you", platform: "Platform cost", margin: "Your margin" },
    },
  },

  stack: {
    title: "Built on the LeapsDev stack.",
    lede: "The same engineers and infrastructure behind our own products.",
    items: [
      { icon: "server", title: "On-prem option", body: "Run a client's agents on their servers when calls can't leave." },
      { icon: "models", title: "Model choice", body: "Pick the speech and language models per client." },
      { icon: "headset", title: "Engineers behind you", body: "Our team handles the stack, so you never field an outage alone." },
    ],
  },

  audience: {
    title: "Made for the people who sell voice.",
    lede: "You add voice agents to what you already sell, without building a platform.",
    items: [
      { icon: "agency", title: "Agencies", body: "Sell voice agents to your clients as your own product.", detail: ["A workspace per client", "Your price per client", "One console for all of them"] },
      { icon: "api", title: "SaaS and CRM companies", body: "Add voice agents inside the product your customers already use.", detail: ["Your product name", "Your sign-in", "Billing on your invoice"] },
      { icon: "telephony", title: "PBX and VoIP providers", body: "Offer voice agents on the lines you already run.", detail: ["Your numbers and trunks", "Per-minute pricing", "Your support desk"] },
    ],
  },

  steps: {
    eyebrow: "Getting started",
    title: "Four steps to your first paying client.",
    lede: "You'll go from sign-up to a billed client without writing telephony code.",
    items: [
      { title: "Add your brand", body: "Logo, colours and your own domain." },
      { title: "Set your prices", body: "Plans and prices for your clients." },
      { title: "Create a client", body: "A workspace with its own agents and numbers." },
      { title: "Go live and bill", body: "The agent takes calls; you send the invoice." },
    ],
    console: { brand: "Northwind Voice", domain: "app.northwindvoice.com", plan: "Growth", price: "$499 / mo", client: "Dental clinic group", invoice: "Invoice #0042", paid: "Paid" },
  },

  faq: { title: "What agencies ask before they resell.", lede: "Want to sell voice agents now? Our services team builds and runs client agents for agencies today." },
  waitlist: { title: "Launch your own voice AI brand.", lede: "Tell us who your clients are. We'll email you when early access opens." },
};
