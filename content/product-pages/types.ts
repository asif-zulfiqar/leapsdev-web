/* ===========================================================================
   Product pages (docs/PRODUCT-DESIGN.md). Every product has its own page
   layout, so each has its own content shape. Copy and every value shown in
   the product mockups live here; components only render them.
   Mockup values are sample data and are labelled as such on the page.
   ======================================================================== */

import type { Cta, Link, SampleCall } from "@/content/types";
import type { IconKey } from "@/lib/icons";

/** A heading with its benefit line. Rendered in one colour unless the page says otherwise. */
export type Head = { eyebrow?: string; title: string; lede?: string };

/** The FAQ and closing headings: written per product, never shared. */
export type Closing = { title: string; lede: string };

/* ------------------------------------------------------------------ Opsode */
export type OpsodeNode = { title: string; kind: string; detail: string };

export type OpsodePage = {
  hero: {
    reassurance: string;
    workspace: {
      label: string; // screen-reader description of the mockup
      address: string;
      nav: { label: string; icon: IconKey }[];
      agent: { name: string; status: string; tabs: string[]; publish: string };
      nodes: OpsodeNode[];
      providers: { title: string; rows: { layer: string; value: string }[]; vault: string };
      live: { label: string; number: string; direction: string; node: string; start: number };
    };
  };
  keys: { label: string; items: string[] };
  hear: Head & { calls: SampleCall[]; play: string; pause: string; replay: string; minutes: string };
  bento: Head & {
    note: string;
    flow: { title: string; from: string; node: string; transitions: string; fields: { label: string; value: string }[]; branches: { when: string; to: string }[] };
    api: { title: string; method: string; path: string; body: string[]; response: string };
    numbers: { title: string; columns: string[]; add: string; rows: { number: string; source: string; agent: string; direction: string }[] };
    analytics: { title: string; range: string; days: string[]; calls: number[]; rate: { label: string; value: string }; axis: string };
    reliability: { title: string; regions: { name: string; x: number; y: number; status: "primary" | "standby" }[]; log: { time: string; text: string; ok: boolean }[] };
  };
  steps: Head & {
    items: { title: string; body: string }[];
    cards: {
      vault: { title: string; rows: { layer: string; key: string; state: string }[] };
      build: { modes: string[]; nodes: string[] };
      assign: { number: string; source: string; agentLabel: string; agent: string; directions: string[] };
      live: { status: string; rows: { label: string; value: string }[] };
    };
  };
  useCases: Head & { items: { title: string; scenario: string; direction: string }[] };
  pricing: Head & {
    plans: { name: string; price: string; rate: number; unit: string; body: string; items: string[]; cta: Cta; featured?: boolean }[];
    calculator: { label: string; minutes: string; fee: string; perMonth: string; min: number; max: number; step: number; initial: number };
    note: string;
  };
  enterprise: Head & { items: { title: string; body: string }[]; cta: Cta };
  faq: Closing;
  closing: Closing & { form: { title: string; body: string } };
};

/* ----------------------------------------------------------------- On-Prem */
export type OnPremPage = {
  hero: { perimeter: string; boundary: string; layers: string[]; outside: string; label: string };
  stack: Head & {
    layers: { name: string; options: { name: string; body: string }[] }[];
    pick: string;
  };
  chapters: {
    n: string;
    title: string;
    body: string[];
    drawing: "perimeter" | "rack" | "contact-center" | "topologies" | "regulated";
    labels: string[];
    rows?: { name: string; detail: string }[];
  }[];
  delivery: Head & { items: { title: string; body: string }[] };
  faq: Closing;
  waitlist: Closing;
};

/* ----------------------------------------------------------------- Observe */
export type ObserveCall = { time: string; agent: string; duration: string; score: string; pass: boolean };

export type ObservePage = {
  sampleNote: string;
  hero: {
    label: string;
    title: string;
    env: string;
    range: string;
    kpis: { label: string; value: string; delta: string }[];
    chart: { title: string; unit: string; points: number[]; xLabels: string[]; yLabels: string[]; max: number; threshold: number; thresholdLabel: string };
    table: { title: string; columns: string[]; rows: ObserveCall[]; pass: string; fail: string };
  };
  worksWith: { label: string; items: string[] };
  simulate: Head & {
    run: {
      title: string;
      meta: string;
      columns: string[];
      callers: { name: string; accent: string; patience: string; interrupts: string; pass: boolean; note: string }[];
      pass: string;
      fail: string;
      /** "{passed} of {total} passed" */
      summary: string;
    };
    points: { title: string; body: string }[];
  };
  evaluate: Head & {
    card: { title: string; call: string; overall: number; overallLabel: string; rubric: { label: string; score: number }[]; flags: { label: string; hit: boolean }[]; flagsTitle: string; gate: { label: string; state: string } };
    points: { title: string; body: string }[];
  };
  monitor: Head & {
    waterfall: { title: string; legend: string[]; turns: { label: string; parts: number[] }[]; max: number; scale: string[] };
    rule: { title: string; whenLabel: string; thenLabel: string; when: string[]; then: string[]; preview: string };
    signalsLabel: string;
    signals: string[];
  };
  comply: Head & {
    checksTitle: string;
    checks: { label: string; ok: boolean }[];
    redactedTitle: string;
    /** "{redacted}" marks a redacted span. */
    redacted: { who: string; text: string }[];
    redactedMark: string;
    auditTitle: string;
    audit: { time: string; text: string }[];
  };
  debug: Head & {
    timeline: {
      title: string;
      axis: string[];
      lanes: { name: string; fail?: boolean }[];
      /** Percent of the call: where each layer was busy. */
      marks: { lane: number; at: number; width: number; fail?: boolean }[];
      failAt: number;
      failure: { title: string; heardLabel: string; heard: string; saidLabel: string; said: string };
    };
    save: { idle: string; done: string };
    analysis: { title: string; fields: { label: string; value: string }[] };
  };
  faq: Closing;
  waitlist: Closing;
};

/* ------------------------------------------------------------- White-label */
export type BrandTheme = { id: string; name: string; domain: string; swatch: "ink" | "signal" | "stone"; mark: "circle" | "square" | "bolt" };
export type ClientStatus = "Active" | "Trial" | "Over plan";

export type WhiteLabelPage = {
  sampleNote: string;
  hero: {
    pickLabel: string;
    label: string;
    themes: BrandTheme[];
    console: {
      nav: string[];
      title: string;
      action: string;
      revenue: { label: string; value: string; delta: string; bars: number[] };
      stats: { label: string; value: string }[];
      columns: string[];
      clients: { name: string; agents: number; minutes: string; plan: string; status: ClientStatus }[];
    };
  };
  brand: Head & {
    items: { title: string; body: string }[];
    signIn: { title: string; email: string; button: string; footer: string };
    workspace: { title: string; agentsTitle: string; agents: { name: string; state: string }[]; rolesTitle: string; roles: { person: string; role: string }[] };
  };
  pricing: Head & {
    editor: {
      title: string;
      client: string;
      note: string;
      fields: { label: string; prefix?: string; suffix: string; key: "price" | "minutes" | "overage" }[];
      initial: { price: number; minutes: number; overage: number };
    };
    margin: {
      title: string;
      usage: string;
      usageRange: { min: number; max: number; step: number; initial: number };
      cost: string;
      costHint: string;
      initialCost: number;
      rows: { revenue: string; platform: string; margin: string };
    };
  };
  stack: Head & { items: { title: string; body: string; icon: IconKey }[] };
  audience: Head & { items: { icon: IconKey; title: string; body: string; detail: string[] }[] };
  steps: Head & {
    items: { title: string; body: string }[];
    console: { brand: string; domain: string; plan: string; price: string; client: string; invoice: string; paid: string };
  };
  faq: Closing;
  waitlist: Closing;
};

/* --------------------------------------------------------------- Inference */
export type InferenceTone = "ok" | "warn" | "info";

export type InferencePage = {
  /** The API isn't public yet: code samples say they're illustrative. */
  codeNote: string;
  hero: {
    label: string;
    tabsLabel: string;
    tabs: { id: string; label: string; code: string[] }[];
    response: { title: string; live: string; done: string; events: string[] };
  };
  pipeline: Head & { label: string; app: string; api: string; layers: { name: string; body: string }[] };
  catalog: Head & {
    layerLabel: string;
    layerAll: string;
    streamingOnly: string;
    deployLabel: string;
    deployAll: string;
    deployOptions: string[];
    columns: [string, string, string, string];
    rows: { layer: string; type: string; streaming: boolean; deploy: string[] }[];
    yes: string;
    no: string;
    /** "{n}" is replaced with the number of rows shown */
    count: string;
    empty: string;
    note: string;
  };
  routing: Head & {
    label: string;
    layer: string;
    request: string;
    router: string;
    primary: string;
    backup: string;
    down: string;
    serving: string;
    standby: string;
    logTitle: string;
    log: { phase: 0 | 1 | 2; time: string; text: string; tone: InferenceTone }[];
    replay: string;
    points: { title: string; body: string }[];
  };
  keys: Head & { or: string; options: { title: string; body: string; code: string[] }[] };
  sdks: Head & { items: { title: string; body: string; code: string[] }[]; guidesLabel: string; guides: string[] };
  deploy: Head & { items: { title: string; body: string; link?: Link }[] };
  faq: Closing;
  waitlist: Closing;
};
