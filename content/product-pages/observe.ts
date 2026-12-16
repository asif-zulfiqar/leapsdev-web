import type { ObservePage } from "./types";

/* LeapsDev Observe page (docs/PRODUCT-DESIGN.md, "dashboard"). Coming soon: copy is in the future
   tense. Every number, call ID and time in the mockups is sample data, and the page says so. */

export const observePage: ObservePage = {
  sampleNote: "Screens show sample data.",
  hero: {
    label: "Sample Observe dashboard: calls today, pass rate and p90 latency, a latency chart for the day, and the latest calls with their score and a pass or fail result.",
    title: "Support agent",
    env: "Production",
    range: "Today",
    kpis: [
      { label: "Calls today", value: "1,284", delta: "+8% on yesterday" },
      { label: "Pass rate", value: "93.1%", delta: "−1.4 pts" },
      { label: "p90 latency", value: "1.42 s", delta: "Target 1.5 s" },
    ],
    chart: {
      title: "Turn latency, p90",
      unit: "s",
      points: [1.05, 1.0, 0.98, 1.02, 1.1, 1.18, 1.25, 1.22, 1.3, 1.27, 1.35, 1.62, 1.71, 1.44, 1.32, 1.28, 1.24, 1.3, 1.36, 1.33, 1.29, 1.38, 1.41, 1.42],
      xLabels: ["00:00", "06:00", "12:00", "18:00", "Now"],
      yLabels: ["2.0", "1.5", "1.0", "0.5"],
      max: 2,
      threshold: 1.5,
      thresholdLabel: "Alert at 1.5 s",
    },
    table: {
      title: "Latest calls",
      columns: ["Time", "Agent", "Duration", "Score", "Result"],
      pass: "Pass",
      fail: "Fail",
      rows: [
        { time: "14:32:08", agent: "Support", duration: "3:12", score: "94", pass: true },
        { time: "14:31:47", agent: "Billing", duration: "1:58", score: "88", pass: true },
        { time: "14:30:15", agent: "Support", duration: "4:41", score: "61", pass: false },
        { time: "14:29:52", agent: "Bookings", duration: "2:07", score: "97", pass: true },
        { time: "14:28:30", agent: "Collections", duration: "5:16", score: "90", pass: true },
        { time: "14:27:04", agent: "Support", duration: "2:49", score: "92", pass: true },
        { time: "14:26:41", agent: "Billing", duration: "3:33", score: "58", pass: false },
        { time: "14:25:19", agent: "Bookings", duration: "1:44", score: "95", pass: true },
      ],
    },
  },

  worksWith: { label: "Will work with agents built on", items: ["Opsode", "LiveKit", "Pipecat", "Custom API"] },

  simulate: {
    eyebrow: "Simulate",
    title: "Break it before launch. Not after.",
    lede: "You'll run simulated callers against your agent: accents, impatience, interruptions, noisy lines and replays of real calls.",
    run: {
      title: "Test run 24",
      meta: "support-agent · v2.5 draft · 6 callers",
      columns: ["Caller", "Accent", "Patience", "Interrupts", "Result"],
      pass: "Pass",
      fail: "Fail",
      summary: "{passed} of {total} passed",
      callers: [
        { name: "Rushed commuter", accent: "US South", patience: "Low", interrupts: "Often", pass: true, note: "Refund explained" },
        { name: "Careful caller", accent: "Scottish", patience: "High", interrupts: "Never", pass: true, note: "Booked a callback" },
        { name: "Noisy car line", accent: "Indian English", patience: "Medium", interrupts: "Sometimes", pass: false, note: "Account number misheard" },
        { name: "Asks for a person", accent: "Irish", patience: "Low", interrupts: "Often", pass: true, note: "Escalated on request" },
        { name: "Wrong account number", accent: "Nigerian English", patience: "Medium", interrupts: "Never", pass: false, note: "Balance read before ID check" },
        { name: "Replay of call 8f2c", accent: "Recorded", patience: "Recorded", interrupts: "Recorded", pass: true, note: "Fixed since v2.4" },
      ],
    },
    points: [
      { title: "Caller profiles", body: "Set accent, patience and interruptions once, then reuse them in every run." },
      { title: "Real-world audio", body: "Background noise, bad lines and silence, the way your callers actually sound." },
      { title: "Replays and load", body: "Rerun real calls against a new version, and test at volume before launch." },
    ],
  },

  evaluate: {
    eyebrow: "Evaluate",
    title: "Every call scored against your rules.",
    lede: "You'll get prebuilt checks for hallucination, scope and escalation, plus rules you write in plain language.",
    card: {
      title: "Scorecard",
      call: "Call 3f9a · Insurance line · 4:12",
      overall: 74,
      overallLabel: "Overall",
      rubric: [
        { label: "Recording disclosure", score: 100 },
        { label: "Identity checked first", score: 100 },
        { label: "Answer matches the policy", score: 40 },
        { label: "Issue resolved", score: 70 },
        { label: "Tone", score: 90 },
      ],
      flagsTitle: "Flags",
      flags: [
        { label: "Hallucination", hit: true },
        { label: "Out of scope", hit: false },
        { label: "Missed escalation", hit: false },
      ],
      gate: { label: "Release v2.5", state: "Blocked: 1 check below 50" },
    },
    points: [
      { title: "Prebuilt checks", body: "Hallucination, scope and escalation, ready on day one." },
      { title: "Your own rules", body: "Write a rule in a sentence. It runs on every call after that." },
      { title: "Release gating", body: "A new version ships only if it passes the checks you choose." },
    ],
  },

  monitor: {
    eyebrow: "Monitor",
    title: "See which layer is slow, on every turn.",
    lede: "You'll see end of speech, STT, LLM and TTS time per turn, plus dead air, interruptions and sentiment.",
    waterfall: {
      title: "Turn latency · call 8f2c",
      legend: ["End of speech", "STT", "LLM", "TTS"],
      turns: [
        { label: "Turn 1", parts: [210, 170, 480, 230] },
        { label: "Turn 2", parts: [190, 160, 520, 250] },
        { label: "Turn 3", parts: [230, 180, 1460, 240] },
        { label: "Turn 4", parts: [200, 150, 610, 220] },
        { label: "Turn 5", parts: [220, 170, 450, 260] },
      ],
      max: 2400,
      scale: ["0", "0.6 s", "1.2 s", "1.8 s", "2.4 s"],
    },
    rule: {
      title: "Alert rule",
      whenLabel: "When",
      thenLabel: "Then",
      when: ["p90 turn latency", ">", "1.5 s", "for 5 min"],
      then: ["notify", "#ops-voice"],
      preview: "Would have fired twice in the last 7 days",
    },
    signalsLabel: "Alert on any signal",
    signals: ["Latency", "Dead air", "Interruptions", "Sentiment", "Eval results", "Your own rules"],
  },

  comply: {
    title: "Required words said. Private data hidden.",
    lede: "You'll check disclosures on every call, redact personal data from transcripts and keep an audit trail.",
    checksTitle: "Compliance checks",
    checks: [
      { label: "Recording disclosure given", ok: true },
      { label: "Identity checked before account details", ok: true },
      { label: "Card number redacted", ok: true },
    ],
    redactedTitle: "Transcript, redacted",
    redacted: [
      { who: "Caller", text: "My card number is {redacted} 4821." },
      { who: "Agent", text: "Thanks. The new card goes to the address on file." },
    ],
    redactedMark: "redacted",
    auditTitle: "Audit trail",
    audit: [
      { time: "14:36", text: "Transcript opened by QA reviewer" },
      { time: "14:38", text: "Recording exported by admin" },
      { time: "14:40", text: "Retention rule applied" },
    ],
  },

  debug: {
    eyebrow: "Debug",
    title: "Find the layer that broke. Not just the call.",
    lede: "You'll trace a failed call to the exact turn and layer, then turn it into a test for every release after.",
    timeline: {
      title: "Call 8f2c · failed at turn 3",
      axis: ["0:00", "0:30", "1:00", "1:30", "2:00"],
      lanes: [{ name: "Transport" }, { name: "Audio" }, { name: "Speech-to-text", fail: true }, { name: "Language model" }, { name: "Text-to-speech" }, { name: "Telephony" }],
      marks: [
        { lane: 0, at: 0, width: 100 },
        { lane: 1, at: 2, width: 96 },
        { lane: 2, at: 6, width: 10 },
        { lane: 2, at: 30, width: 9 },
        { lane: 2, at: 52, width: 11, fail: true },
        { lane: 3, at: 17, width: 8 },
        { lane: 3, at: 40, width: 7 },
        { lane: 3, at: 64, width: 9 },
        { lane: 4, at: 25, width: 6 },
        { lane: 4, at: 47, width: 5 },
        { lane: 4, at: 73, width: 8 },
        { lane: 5, at: 0, width: 100 },
      ],
      failAt: 57,
      failure: { title: "Turn 3 · Speech-to-text", heardLabel: "Heard", heard: "Account number 4 8 1", saidLabel: "Caller said", said: "Account number 4 8 2 1" },
    },
    save: { idle: "Save as regression test", done: "Saved to the regression suite" },
    analysis: {
      title: "After every call",
      fields: [
        { label: "Outcome", value: "Escalated to a person" },
        { label: "Intent", value: "Balance enquiry" },
        { label: "Entities", value: "account_number, date_of_birth" },
        { label: "Sentiment", value: "Neutral, then frustrated" },
        { label: "Follow-up", value: "Callback requested" },
      ],
    },
  },

  faq: { title: "How teams use Observe.", lede: "Want this kind of testing now? Our agent testing service runs it as a project." },
  waitlist: { title: "Get early access to Observe.", lede: "Tell us what your agents are built on. We'll email you when early access opens." },
};
