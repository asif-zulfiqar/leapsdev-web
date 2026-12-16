import { CircleCheck, Flag, Lock, ShieldCheck, TriangleAlert } from "lucide-react";
import type { ObservePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

/* Observe's product panels (sample data). Each is a different screen: a scorecard, a latency
   waterfall, an alert rule, compliance checks with a redacted transcript, and a failed-call timeline. */

/** Evaluate: one call's scorecard with an overall ring, rubric bars, flags and the release gate. */
export function Scorecard({ c }: { c: ObservePage["evaluate"]["card"] }) {
  const r = 34;
  const len = 2 * Math.PI * r;
  return (
    <div aria-hidden className="overflow-hidden rounded-[1.25rem] border border-border bg-white shadow-card">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
        <p className="text-[14px] font-semibold text-foreground">{c.title}</p>
        <p className="truncate font-mono text-[12px] text-muted-foreground">{c.call}</p>
      </div>
      <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-6">
        <div className="relative grid size-28 place-items-center self-center justify-self-center">
          <svg viewBox="0 0 80 80" className="absolute inset-0 size-full -rotate-90">
            <circle cx={40} cy={40} r={r} fill="none" className="stroke-brand-50" strokeWidth={8} />
            <circle cx={40} cy={40} r={r} fill="none" className="stroke-brand-600" strokeWidth={8} strokeLinecap="round" strokeDasharray={`${(c.overall / 100) * len} ${len}`} />
          </svg>
          <p className="relative text-center">
            <span className="block font-display text-[2rem] leading-none font-bold text-foreground">{c.overall}</span>
            <span className="text-[11px] text-muted-foreground">{c.overallLabel}</span>
          </p>
        </div>
        <ul className="flex flex-col gap-3">
          {c.rubric.map((row) => {
            const low = row.score < 50;
            return (
              <li key={row.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 text-[13px]">
                <span className="text-foreground">{row.label}</span>
                <span className={cn("font-mono text-[12px] tabular-nums", low ? "text-danger" : "text-muted-foreground")}>{row.score}</span>
                <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-brand-50">
                  <span style={{ width: `${row.score}%` }} className={cn("block h-full rounded-full", low ? "bg-danger" : "bg-brand-600")} />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-border px-5 py-3.5">
        <span className="mr-1 text-[12px] font-medium text-muted-foreground">{c.flagsTitle}</span>
        {c.flags.map((f) => (
          <span
            key={f.label}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px]",
              f.hit ? "border-danger/30 bg-danger/10 text-danger" : "border-border text-muted-foreground",
            )}
          >
            <Flag className="size-3" />
            {f.label}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 bg-ink-950 px-5 py-3 text-[12px] text-white">
        <span className="font-mono">{c.gate.label}</span>
        <span className="flex items-center gap-1.5 text-white/80">
          <Lock className="size-3.5 text-brand-300" />
          {c.gate.state}
        </span>
      </div>
    </div>
  );
}

const PART = ["bg-white/25", "bg-brand-300/70", "bg-brand-300", "bg-brand-500"];

/** Monitor: per-turn latency, end of speech → STT → LLM → TTS, the slow turn marked. */
export function Waterfall({ w }: { w: ObservePage["monitor"]["waterfall"] }) {
  return (
    <div aria-hidden className="rounded-[1.25rem] border border-white/12 bg-ink-800/50 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[14px] font-semibold text-white">{w.title}</p>
        <ul className="flex flex-wrap gap-3">
          {w.legend.map((l, i) => (
            <li key={l} className="flex items-center gap-1.5 text-[11px] text-white/60">
              <span className={cn("size-2.5 rounded-sm", PART[i])} />
              {l}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        {w.turns.map((t) => {
          const total = t.parts.reduce((a, b) => a + b, 0);
          const slow = total > w.max * 0.75;
          return (
            <div key={t.label} className="grid grid-cols-[3.75rem_minmax(0,1fr)_3.5rem] items-center gap-3">
              <span className={cn("font-mono text-[11px]", slow ? "text-danger" : "text-white/55")}>{t.label}</span>
              <span className={cn("flex h-5 rounded-[4px]", slow && "ring-1 ring-danger ring-offset-2 ring-offset-ink-950")} style={{ width: `${(total / w.max) * 100}%` }}>
                {t.parts.map((p, i) => (
                  <span key={i} style={{ width: `${(p / total) * 100}%` }} className={cn("h-full first:rounded-l-[4px] last:rounded-r-[4px]", PART[i])} />
                ))}
              </span>
              <span className={cn("text-right font-mono text-[11px] tabular-nums", slow ? "text-danger" : "text-white/70")}>{(total / 1000).toFixed(2)} s</span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 grid grid-cols-[3.75rem_minmax(0,1fr)_3.5rem] gap-3">
        <span />
        <span className="flex justify-between border-t border-white/15 pt-1.5 font-mono text-[10px] text-white/40">
          {w.scale.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </span>
      </div>
    </div>
  );
}

/** Monitor: an alert rule built from chips. */
export function AlertRule({ r }: { r: ObservePage["monitor"]["rule"] }) {
  const chip = "rounded-md border border-white/15 bg-white/[0.06] px-2 py-1 font-mono text-[12px] text-white";
  return (
    <div aria-hidden className="flex flex-col rounded-[1.25rem] border border-white/12 bg-ink-800/50 p-5 sm:p-6">
      <p className="text-[14px] font-semibold text-white">{r.title}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="w-12 font-mono text-[11px] text-white/45 uppercase">{r.whenLabel}</span>
        {r.when.map((w, i) => (
          <span key={w} className={cn(chip, i === 2 && "border-brand-300/60 text-brand-300")}>
            {w}
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="w-12 font-mono text-[11px] text-white/45 uppercase">{r.thenLabel}</span>
        {r.then.map((t, i) => (
          <span key={t} className={cn(chip, i === r.then.length - 1 && "border-brand-300 bg-brand-300/15 text-brand-300")}>
            {t}
          </span>
        ))}
      </div>
      <p className="mt-auto flex items-center gap-2 border-t border-white/10 pt-4 text-[12px] text-white/60">
        <TriangleAlert className="size-3.5 text-brand-300" />
        {r.preview}
      </p>
    </div>
  );
}

/** Comply: checks, a redacted transcript and the audit trail, side by side. */
export function Comply({ c }: { c: ObservePage["comply"] }) {
  return (
    <div aria-hidden className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div className="rounded-[1.25rem] border border-white/12 bg-ink-800/50 p-5">
        <p className="text-[13px] font-semibold text-white">{c.checksTitle}</p>
        <ul className="mt-4 flex flex-col gap-2.5">
          {c.checks.map((k) => (
            <li key={k.label} className="flex items-start gap-2 text-[13px] text-white/80">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-brand-300" />
              {k.label}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[1.25rem] border border-white/12 bg-ink-800/50 p-5">
        <p className="text-[13px] font-semibold text-white">{c.redactedTitle}</p>
        <ul className="mt-4 flex flex-col gap-3 text-[13px]">
          {c.redacted.map((line) => {
            const [before, after] = line.text.split("{redacted}");
            return (
              <li key={line.text}>
                <span className="font-mono text-[11px] text-white/45">{line.who}</span>
                <p className="mt-0.5 text-white/85">
                  {before}
                  {after !== undefined ? (
                    <>
                      <span className="mx-0.5 inline-flex translate-y-[2px] items-center gap-1 rounded bg-white/90 px-1.5 font-mono text-[10px] leading-[1.6] text-ink-950">
                        <ShieldCheck className="size-3" />
                        {c.redactedMark}
                      </span>
                      {after}
                    </>
                  ) : null}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="rounded-[1.25rem] border border-white/12 bg-ink-800/50 p-5">
        <p className="text-[13px] font-semibold text-white">{c.auditTitle}</p>
        <ol className="mt-4 flex flex-col gap-2.5 border-l border-white/15 pl-4">
          {c.audit.map((a) => (
            <li key={a.text} className="relative text-[13px] text-white/80">
              <span className="absolute top-1.5 -left-[1.2rem] size-1.5 rounded-full bg-brand-300" />
              <span className="mr-2 font-mono text-[11px] text-white/45">{a.time}</span>
              {a.text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Debug: the failed call across every layer, the failing span marked, with what was heard and said. */
export function FailedCall({ t }: { t: ObservePage["debug"]["timeline"] }) {
  return (
    <div aria-hidden className="overflow-hidden rounded-[1.25rem] border border-border bg-white shadow-card">
      <p className="border-b border-border px-5 py-3.5 text-[14px] font-semibold text-foreground">{t.title}</p>
      <div className="p-4 sm:p-5">
        <div className="relative">
          <span style={{ left: `calc(7.5rem + (100% - 7.5rem) * ${t.failAt / 100})` }} className="absolute -top-1 -bottom-1 z-10 w-px bg-danger max-sm:hidden" />
          <ul className="flex flex-col gap-1.5">
            {t.lanes.map((lane, i) => (
              <li key={lane.name} className={cn("grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-2 rounded-md py-1 pr-1 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-0", lane.fail && "bg-danger/[0.06]")}>
                <span className={cn("truncate pl-2 text-[12px]", lane.fail ? "font-semibold text-danger" : "text-muted-foreground")}>{lane.name}</span>
                <span className="relative h-3.5 rounded-sm bg-paper">
                  {t.marks
                    .filter((m) => m.lane === i)
                    .map((m) => (
                      <span
                        key={m.at}
                        style={{ left: `${m.at}%`, width: `${m.width}%` }}
                        className={cn("absolute inset-y-0 rounded-sm", m.fail ? "bg-danger" : m.width > 50 ? "bg-brand-600/20" : "bg-brand-600")}
                      />
                    ))}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-2 grid grid-cols-[7rem_minmax(0,1fr)] gap-2 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-0">
            <span />
            <span className="flex justify-between font-mono text-[10px] text-muted-foreground">
              {t.axis.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </span>
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-danger/30 bg-danger/[0.05] p-4">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-danger">
            <TriangleAlert className="size-4" />
            {t.failure.title}
          </p>
          <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[13px]">
            <dt className="text-muted-foreground">{t.failure.heardLabel}</dt>
            <dd className="font-mono text-danger line-through decoration-danger/50">{t.failure.heard}</dd>
            <dt className="text-muted-foreground">{t.failure.saidLabel}</dt>
            <dd className="font-mono text-foreground">{t.failure.said}</dd>
          </dl>
        </div>
      </div>
    </div>
  );
}
