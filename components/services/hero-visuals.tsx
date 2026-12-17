import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------
   Large hero visuals for service pages: one per service group (build services),
   plus one for advisory work and one for team services. Drawn in HTML/SVG with
   CSS motion only (motion-safe), sample data, no real names or figures.
   ------------------------------------------------------------------------ */

export type ServiceKind = "build" | "advisory" | "team";

export function serviceKind(group: string): ServiceKind {
  if (group === "advisory") return "advisory";
  if (group === "operate") return "team";
  return "build";
}

const frame =
  "relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-ink-950/70 shadow-[0_40px_120px_-40px_color-mix(in_oklab,var(--color-brand-600)_55%,transparent)] backdrop-blur-xl";
const chrome = "flex items-center justify-between border-b border-white/8 px-5 py-3.5 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase";
const pill = "rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-muted-foreground";

function Dots() {
  return (
    <span aria-hidden className="flex gap-1.5">
      <span className="size-2 rounded-full bg-white/15" />
      <span className="size-2 rounded-full bg-white/15" />
      <span className="size-2 rounded-full bg-white/15" />
    </span>
  );
}

function Bars({ n = 48, className }: { n?: number; className?: string }) {
  return (
    <div aria-hidden className={cn("flex h-16 items-center gap-[3px]", className)}>
      {Array.from({ length: n }, (_, i) => {
        const h = 18 + Math.round(Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 78);
        return (
          <span
            key={i}
            className="w-[3px] rounded-full bg-brand-300/80 motion-safe:animate-[sv-bar_1.6s_ease-in-out_infinite]"
            style={{ height: `${h}%`, animationDelay: `${(i % 12) * 0.08}s` }}
          />
        );
      })}
    </div>
  );
}

/* Voice AI & agents: a live agent console with tool calls. */
function Agents() {
  return (
    <div className={frame}>
      <div className={chrome}>
        <Dots />
        <span>Agent · live call</span>
        <span className="flex items-center gap-1.5 text-brand-300">
          <span className="size-1.5 rounded-full bg-brand-300 motion-safe:animate-pulse" />
          01:12
        </span>
      </div>
      <div className="grid grid-cols-[1fr_11rem] gap-0">
        <div className="flex flex-col gap-3 p-5">
          <Bubble who="Caller">My parcel was meant to arrive yesterday.</Bubble>
          <Tool name="lookup_order" result="Found · out for delivery" />
          <Bubble who="Agent" me>It&apos;s with the courier and arrives today before 6.</Bubble>
          <Bubble who="Caller">Can you move it to Friday?</Bubble>
          <Tool name="reschedule_delivery" result="Friday · confirmed" />
          <Bubble who="Agent" me>Done. You&apos;ll get a text with the new slot.</Bubble>
        </div>
        <div className="border-l border-white/8 p-4">
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">Tools</p>
          <ul className="mt-3 flex flex-col gap-2 text-[12px] text-foreground/85">
            {["lookup_order", "reschedule_delivery", "create_ticket", "transfer_to_human"].map((t, i) => (
              <li key={t} className={cn("rounded-lg border px-2.5 py-1.5 font-mono", i < 2 ? "border-brand-300/40 bg-brand-600/15 text-brand-300" : "border-white/8 bg-white/[0.03]")}>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">Hand-off</p>
          <p className="mt-2 text-[12px] leading-snug text-muted-foreground">Billing disputes go to a person, with a summary.</p>
        </div>
      </div>
    </div>
  );
}

function Bubble({ who, me, children }: { who: string; me?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-1", me ? "items-end" : "items-start")}>
      <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">{who}</span>
      <span className={cn("max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug", me ? "border border-brand-300/30 bg-brand-600/20 text-foreground" : "bg-white/[0.06] text-foreground/90")}>
        {children}
      </span>
    </div>
  );
}

function Tool({ name, result }: { name: string; result: string }) {
  return (
    <div className="flex items-center gap-2 self-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted-foreground">
      <span className="size-1.5 rounded-full bg-brand-300" />
      <span className="text-brand-300">{name}()</span>
      <span>→ {result}</span>
    </div>
  );
}

/* Speech & model engineering: noisy audio to an accurate transcript. */
function Speech() {
  return (
    <div className={frame}>
      <div className={chrome}>
        <Dots />
        <span>Recognition · tuned model</span>
        <span>phone line · 8 kHz</span>
      </div>
      <div className="p-6">
        <Bars n={64} />
        <div className="mt-6 grid gap-3">
          <Row label="Off the shelf" tone="bad" text={["My account is", "for four one seven", "and the code is", "be seven"]} />
          <Row label="Tuned on your calls" tone="good" text={["My account is", "4417-2209", "and the code is", "B7"]} />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Vocabulary", "Accents", "Numbers & codes", "Noisy lines", "Streaming"].map((t) => (
            <span key={t} className={pill}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Row({ label, tone, text }: { label: string; tone: "good" | "bad"; text: [string, string, string, string] }) {
  const mark = tone === "good" ? "rounded bg-brand-600/25 px-1 text-brand-300" : "rounded bg-red-500/15 px-1 text-red-300 line-through decoration-red-300/60";
  return (
    <div className={cn("rounded-xl border p-4", tone === "good" ? "border-brand-300/30 bg-brand-600/10" : "border-white/8 bg-white/[0.03]")}>
      <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">{label}</p>
      <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">
        {text[0]} <span className={mark}>{text[1]}</span> {text[2]} <span className={mark}>{text[3]}</span>.
      </p>
    </div>
  );
}

/* Voice platform integrations: the platform wired to the client's systems. */
function Integrations() {
  const nodes = [
    { label: "Phone numbers", x: 12, y: 18 },
    { label: "CRM", x: 88, y: 18 },
    { label: "Calendar", x: 8, y: 82 },
    { label: "Knowledge base", x: 92, y: 82 },
    { label: "Ticketing", x: 50, y: 96 },
  ];
  return (
    <div className={cn(frame, "aspect-[5/4]")}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {nodes.map((n) => (
          <line key={n.label} x1="50" y1="50" x2={n.x} y2={n.y} stroke="var(--color-brand-300)" strokeOpacity="0.35" strokeWidth="0.35" strokeDasharray="1.5 1.5" vectorEffect="non-scaling-stroke" className="motion-safe:animate-[sv-dash_2.4s_linear_infinite]" />
        ))}
      </svg>
      <div className="absolute top-1/2 left-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-brand-300/40 bg-ink-950 p-4 text-center shadow-[0_0_60px_-10px_color-mix(in_oklab,var(--color-brand-300)_45%,transparent)]">
        <p className="font-mono text-[10px] tracking-[0.12em] text-brand-300 uppercase">Your voice platform</p>
        <p className="mt-1.5 font-display text-[15px] font-semibold text-foreground">Agents · Flows · Pipelines</p>
        <Bars n={28} className="mx-auto mt-3 h-8 justify-center" />
      </div>
      {nodes.map((n) => (
        <span
          key={n.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/12 bg-ink-800/90 px-3 py-2 text-[12px] font-medium whitespace-nowrap text-foreground/90"
          style={{ left: `${Math.min(86, Math.max(14, n.x))}%`, top: `${Math.min(90, Math.max(10, n.y))}%` }}
        >
          {n.label}
        </span>
      ))}
    </div>
  );
}

/* Real-time engineering: media routes between clients and a media server. */
function RealTime() {
  const ends = [
    { label: "Browser", sub: "WebRTC", x: 14, y: 22 },
    { label: "Mobile app", sub: "iOS · Android", x: 14, y: 78 },
    { label: "Voice agent", sub: "STT · LLM · TTS", x: 86, y: 22 },
    { label: "Phone line", sub: "SIP bridge", x: 86, y: 78 },
  ];
  return (
    <div className={cn(frame, "aspect-[5/4]")}>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(var(--color-white)_1px,transparent_1px),linear-gradient(90deg,var(--color-white)_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.035]" />
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {ends.map((e) => (
          <g key={e.label}>
            <line x1="50" y1="50" x2={e.x} y2={e.y} stroke="var(--color-brand-300)" strokeOpacity="0.3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line x1="50" y1="50" x2={e.x} y2={e.y} stroke="var(--color-brand-300)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="0.6 14" vectorEffect="non-scaling-stroke" className="motion-safe:animate-[sv-dash_1.4s_linear_infinite]" />
          </g>
        ))}
      </svg>
      <div className="absolute top-1/2 left-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-brand-300/50 bg-ink-950 text-center shadow-[0_0_80px_-10px_color-mix(in_oklab,var(--color-brand-300)_50%,transparent)]">
        <span>
          <span className="block font-mono text-[10px] tracking-[0.12em] text-brand-300 uppercase">Media server</span>
          <span className="mt-1 block text-[12px] text-muted-foreground">SFU · LiveKit</span>
        </span>
      </div>
      {ends.map((e) => (
        <span key={e.label} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/12 bg-ink-800/90 px-2.5 py-2 text-center whitespace-nowrap sm:px-3.5 sm:py-2.5" style={{ left: `${e.x < 50 ? Math.max(e.x, 17) : Math.min(e.x, 83)}%`, top: `${e.y}%` }}>
          <span className="block text-[12px] font-semibold text-foreground sm:text-[13px]">{e.label}</span>
          <span className="block font-mono text-[9px] text-muted-foreground sm:text-[10px]">{e.sub}</span>
        </span>
      ))}
    </div>
  );
}

/* Telephony & integration: PBX → SIP trunk → dialer → AI agent → CRM. */
function Telephony() {
  const chain = [
    { k: "PBX", v: "Asterisk / FreeSWITCH" },
    { k: "SIP trunk", v: "Your carrier" },
    { k: "Dialer", v: "VICIdial campaigns" },
    { k: "AI agent", v: "Talks, checks, acts" },
    { k: "CRM", v: "Call outcome saved" },
  ];
  return (
    <div className={frame}>
      <div className={chrome}>
        <Dots />
        <span>Call path · outbound campaign</span>
        <span>live</span>
      </div>
      <ol className="flex flex-col gap-0 p-6">
        {chain.map((c, i) => (
          <li key={c.k} className="relative flex items-center gap-4 pb-5 last:pb-0">
            {i < chain.length - 1 ? <span aria-hidden className="absolute top-9 left-[17px] h-[calc(100%-1.75rem)] w-px bg-gradient-to-b from-brand-300/60 to-brand-300/10" /> : null}
            <span className={cn("grid size-9 shrink-0 place-items-center rounded-full border font-mono text-[11px]", i === 3 ? "border-brand-300 bg-brand-600/30 text-brand-300 motion-safe:animate-pulse" : "border-white/15 bg-white/[0.04] text-muted-foreground")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex flex-1 items-baseline justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
              <span className="text-[15px] font-semibold text-foreground">{c.k}</span>
              <span className="font-mono text-[11px] text-muted-foreground">{c.v}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Migration: old platform to new, with a staged cut-over. */
function Migration() {
  const phases = ["Mirror", "Shadow calls", "Split traffic", "Cut over"];
  return (
    <div className={frame}>
      <div className={chrome}>
        <Dots />
        <span>Migration plan</span>
        <span className="text-brand-300">no dropped calls</span>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <Box title="Current platform" lines={["Flows", "Numbers", "Recordings"]} muted />
          <span aria-hidden className="flex items-center gap-1 text-brand-300">
            <span className="h-px w-8 bg-brand-300/60 motion-safe:animate-pulse" />→
          </span>
          <Box title="New platform" lines={["Flows rebuilt", "Numbers ported", "History kept"]} />
        </div>
        <div className="mt-7">
          <div className="relative h-2 rounded-full bg-white/8">
            <span className="absolute inset-y-0 left-0 w-[68%] rounded-full bg-gradient-to-r from-brand-600 to-brand-300" />
          </div>
          <ol className="mt-3 grid grid-cols-4 gap-2">
            {phases.map((p, i) => (
              <li key={p} className="text-[12px]">
                <span className="block font-mono text-[10px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className={i < 3 ? "text-foreground" : "text-muted-foreground"}>{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function Box({ title, lines, muted }: { title: string; lines: string[]; muted?: boolean }) {
  return (
    <div className={cn("rounded-2xl border p-4", muted ? "border-white/10 bg-white/[0.03]" : "border-brand-300/40 bg-brand-600/15")}>
      <p className={cn("font-mono text-[10px] tracking-[0.12em] uppercase", muted ? "text-muted-foreground" : "text-brand-300")}>{title}</p>
      <ul className="mt-3 flex flex-col gap-1.5 text-[13px] text-foreground/85">
        {lines.map((l) => (
          <li key={l} className="flex items-center gap-2">
            <span className={cn("size-1.5 rounded-full", muted ? "bg-white/30" : "bg-brand-300")} />
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* On-premises: the stack inside the client's boundary. */
function OnPrem() {
  const stack = ["Dashboard", "Text-to-speech", "Language model", "Speech-to-text", "Noise cancellation", "Telephony / SIP"];
  return (
    <div className="relative rounded-[1.8rem] border-2 border-dashed border-brand-300/35 p-6 sm:p-8">
      <span className="absolute -top-3 left-6 bg-background px-2 font-mono text-[11px] tracking-[0.12em] text-brand-300 uppercase">Your data center</span>
      <div className="flex flex-col gap-2">
        {stack.map((s, i) => (
          <div
            key={s}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-ink-950/80 px-4 py-3"
            style={{ marginLeft: `${i * 2.2}%`, marginRight: `${(stack.length - 1 - i) * 2.2}%` }}
          >
            <span className="text-[14px] font-semibold text-foreground">{s}</span>
            <span className="size-2 rounded-full bg-brand-300 motion-safe:animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
          </div>
        ))}
      </div>
      <p className="mt-5 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
        <span className="h-px flex-1 bg-white/10" />
        audio, transcripts and keys stay inside
        <span className="h-px flex-1 bg-white/10" />
      </p>
    </div>
  );
}

/* Advisory: a sample assessment report. */
function Report() {
  const findings = [
    { t: "Barge-in cuts off callers mid-sentence", s: "High" },
    { t: "STT misses account numbers on mobile lines", s: "High" },
    { t: "No fallback when the LLM provider times out", s: "Medium" },
    { t: "Recordings kept longer than policy", s: "Low" },
  ];
  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-x-6 -top-3 h-full rotate-[2deg] rounded-[1.4rem] border border-white/8 bg-ink-800/60" />
      <div aria-hidden className="absolute inset-x-3 -top-1.5 h-full -rotate-[1deg] rounded-[1.4rem] border border-white/8 bg-ink-800/80" />
      <div className={cn(frame, "relative")}>
        <div className="border-b border-white/8 p-6">
          <p className="font-mono text-[10px] tracking-[0.14em] text-brand-300 uppercase">Assessment · sample</p>
          <p className="mt-2 font-display text-[22px] leading-tight font-bold tracking-[-0.02em] text-foreground">Voice AI review</p>
          <p className="mt-1 text-[13px] text-muted-foreground">Findings, risks and a phased plan</p>
        </div>
        <ul className="divide-y divide-white/8">
          {findings.map((f) => (
            <li key={f.t} className="flex items-center justify-between gap-4 px-6 py-3.5">
              <span className="text-[13px] text-foreground/90">{f.t}</span>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px]",
                  f.s === "High" ? "bg-red-500/15 text-red-300" : f.s === "Medium" ? "bg-amber-400/15 text-amber-200" : "bg-white/8 text-muted-foreground",
                )}
              >
                {f.s}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-white/8 px-6 py-4 font-mono text-[11px] text-muted-foreground">
          <span>Next: phase 1 roadmap</span>
          <span className="text-brand-300">→</span>
        </div>
      </div>
    </div>
  );
}

/* Team services: a roster joining the client's team. */
function Roster() {
  const roles = [
    { r: "Voice AI engineer", s: "Agents, prompts, tools" },
    { r: "Telephony engineer", s: "SIP, dialers, PBX" },
    { r: "Speech / ML engineer", s: "STT, TTS, fine-tuning" },
    { r: "DevOps engineer", s: "Deploys, monitoring" },
  ];
  return (
    <div className={frame}>
      <div className={chrome}>
        <Dots />
        <span>Your team · voice AI squad</span>
        <span className="text-brand-300">4 engineers</span>
      </div>
      <ul className="divide-y divide-white/8">
        {roles.map((x, i) => (
          <li key={x.r} className="flex items-center gap-4 px-6 py-4">
            <span className="grid size-10 place-items-center rounded-full border border-brand-300/30 bg-brand-600/20 font-mono text-[12px] text-brand-300">
              {String.fromCharCode(65 + i)}
            </span>
            <span className="flex-1">
              <span className="block text-[14px] font-semibold text-foreground">{x.r}</span>
              <span className="block text-[12px] text-muted-foreground">{x.s}</span>
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-brand-300">
              <span className="size-1.5 rounded-full bg-brand-300" />
              in your Slack
            </span>
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-5 gap-1.5 border-t border-white/8 px-6 py-4">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
          <span key={d} className={cn("rounded-lg py-1.5 text-center font-mono text-[10px]", i === 0 || i === 4 ? "bg-brand-600/25 text-brand-300" : "bg-white/[0.04] text-muted-foreground")}>
            {d}
            {i === 0 ? " · plan" : i === 4 ? " · demo" : ""}
          </span>
        ))}
      </div>
    </div>
  );
}

const BY_GROUP: Record<string, () => React.ReactElement> = {
  "voice-ai-agents": Agents,
  "speech-ai": Speech,
  integrations: Integrations,
  "real-time": RealTime,
  telephony: Telephony,
  migration: Migration,
  "on-premises": OnPrem,
  advisory: Report,
  operate: Roster,
};

export function ServiceHeroVisual({ group, className }: { group: string; className?: string }) {
  const V = BY_GROUP[group] ?? Agents;
  return (
    <div aria-hidden className={cn("relative", className)}>
      <V />
    </div>
  );
}
