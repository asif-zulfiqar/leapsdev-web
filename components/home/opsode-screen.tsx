"use client";

import { CircleCheck, Clock3, Download, Ellipsis, Lock, Pause, PhoneIncoming, Play, RotateCcw } from "lucide-react";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chip } from "@/components/ui/chip";
import { Icon } from "@/components/ui/icon";
import { barHeights } from "@/components/ui/voice-bars";
import type { DashEvent, DashLayer } from "@/content/landing";
import { opsodeDashboard as d } from "@/content/landing";
import { cn } from "@/lib/utils";

/*
 * The Opsode call screen (DESIGN-BRIEF §7.7): the hero's sample call as it lands in Opsode. It works like
 * the real thing: play the call, drag or arrow-key the timeline, or click a transcript line to jump to it.
 * The provider row that is working at the playhead fills cobalt (caller speaking: speech-to-text; the model
 * calling a tool: LLM; the agent speaking: text-to-speech). It opens paused on the third tool call so the
 * finished state reads with motion off; nothing plays until the visitor presses play.
 */

const DURATION = d.call.duration;
const EVENTS = [...d.events].sort((a, b) => a.start - b.start);
const START_AT = EVENTS.find((e) => e.kind === "tool" && e.call.tool === "move_appointment")?.start ?? 0;
const BARS_PER_SECOND = 11;
const TICKS = Array.from({ length: Math.floor(DURATION) + 1 }, (_, i) => i);

const clock = (s: number) => {
  const whole = Math.max(0, Math.floor(s));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};
const pct = (s: number) => `${(s / DURATION) * 100}%`;
const fee = (DURATION / 60) * d.fee.rate;

function layerAt(t: number): DashLayer {
  const on = EVENTS.filter((e) => t >= e.start && t <= e.end);
  if (on.some((e) => e.kind === "tool")) return "llm";
  if (on.some((e) => e.kind === "agent")) return "tts";
  if (on.some((e) => e.kind === "caller")) return "stt";
  return "sip";
}

export function OpsodeScreen() {
  const [t, setT] = useState(START_AT);
  const [playing, setPlaying] = useState(false);
  const last = useRef<number | null>(null);

  // Advance the playhead in real time while playing.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = (now: number) => {
      const prev = last.current ?? now;
      last.current = now;
      let ended = false;
      setT((v) => {
        const next = v + (now - prev) / 1000;
        if (next >= DURATION) {
          ended = true;
          return DURATION;
        }
        return next;
      });
      if (ended) setPlaying(false);
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      last.current = null;
    };
  }, [playing]);

  const seek = useCallback((s: number) => setT(Math.min(DURATION, Math.max(0, s))), []);
  const toggle = () => {
    if (!playing && t >= DURATION) setT(0);
    setPlaying((p) => !p);
  };

  const layer = layerAt(t);
  const current = EVENTS.reduce((acc, e, i) => (e.start <= t ? i : acc), -1);

  return (
    <figure
      aria-label={d.label}
      className="relative isolate overflow-hidden rounded-frame bg-carbon shadow-frame ring-1 ring-graphite"
    >
      {/* Browser chrome */}
      <div className="flex h-11 items-center gap-4 border-b border-graphite px-4">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-graphite" />
          ))}
        </span>
        <span className="mx-auto flex h-7 max-w-full min-w-0 items-center gap-2 rounded-control bg-ink px-3 font-mono text-[0.75rem] text-stone sm:min-w-[22rem]">
          <Lock aria-hidden className="size-3 shrink-0" />
          <span className="truncate">{d.address}</span>
        </span>
        <span aria-hidden className="hidden w-[2.625rem] sm:block" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[12.5rem_minmax(0,1fr)] xl:grid-cols-[13.5rem_minmax(0,1fr)_19rem]">
        <Sidebar />

        {/* Main column: the call */}
        <div className="min-w-0 border-graphite lg:border-l">
          <CallHeader />
          <Timeline t={t} playing={playing} onToggle={toggle} onSeek={seek} />
          <Transcript t={t} current={current} onSeek={seek} />
        </div>

        {/* Right column: providers and fee. Below the call until xl. */}
        <aside className="grid grid-cols-1 border-t border-graphite sm:grid-cols-2 lg:col-start-2 xl:col-start-auto xl:grid-cols-1 xl:content-start xl:border-t-0 xl:border-l">
          <Providers layer={layer} playing={playing} />
          <Fee />
        </aside>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ Sidebar */

function Sidebar() {
  return (
    <nav aria-label={d.navLabel} className="flex items-center gap-4 border-b border-graphite px-4 py-3 lg:flex-col lg:items-stretch lg:gap-0 lg:border-b-0 lg:px-3 lg:py-4">
      <div className="flex shrink-0 flex-col lg:px-2 lg:pb-5">
        <span className="font-display text-[1.0625rem] leading-none font-medium tracking-[-0.03em] text-foreground">{d.product}</span>
        <span className="mt-1.5 hidden text-[0.75rem] text-stone lg:block">{d.workspace}</span>
      </div>
      <ul className="flex min-w-0 flex-1 justify-end gap-0.5 overflow-x-auto lg:flex-1 lg:flex-col lg:justify-start">
        {d.nav.map((item) => (
          <li key={item.label}>
            <span
              aria-current={item.current ? "page" : undefined}
              className={cn(
                "flex h-8 items-center gap-2.5 rounded-control px-2 text-[0.8125rem] font-medium whitespace-nowrap",
                item.current ? "bg-graphite text-foreground" : "text-stone",
              )}
            >
              <Icon name={item.icon} className="size-4 shrink-0" />
              <span className={cn(item.current ? "inline" : "sr-only sm:not-sr-only")}>{item.label}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="hidden border-t border-graphite px-2 pt-4 lg:mt-6 lg:block">
        <p className="text-[0.8125rem] font-medium text-foreground">{d.plan.name}</p>
        <p className="mt-1 font-mono text-[0.75rem] text-stone">{d.plan.price}</p>
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ Call header */

function CallHeader() {
  const c = d.call;
  return (
    <div className="flex flex-col gap-4 px-4 pt-5 sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[0.8125rem] text-stone">
          {c.crumb} <span aria-hidden>/</span> <span className="font-mono text-[0.75rem] text-foreground">{c.id}</span>
        </p>
        <span aria-hidden className="flex items-center gap-1 text-stone">
          <span className="grid size-7 place-items-center rounded-control">
            <Download className="size-4" />
          </span>
          <span className="grid size-7 place-items-center rounded-control">
            <Ellipsis className="size-4" />
          </span>
        </span>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h3 className="font-display text-[1.375rem] leading-tight font-medium tracking-[-0.025em] text-foreground sm:text-[1.625rem]">
          {c.title}
        </h3>
        <div className="flex flex-wrap gap-1.5">
          <Chip size="sm">
            <CircleCheck />
            {c.status}
          </Chip>
          <Chip size="sm">
            {c.outcome}
          </Chip>
        </div>
      </div>

      <dl className="flex flex-wrap gap-x-5 gap-y-1.5 text-[0.8125rem] text-stone">
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">{d.meta.direction}</dt>
          <PhoneIncoming aria-hidden className="size-3.5" />
          <dd>{c.direction}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">{d.meta.number}</dt>
          <dd className="font-mono text-[0.75rem] text-foreground">{c.number}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">{d.meta.agent}</dt>
          <Icon name="agents" className="size-3.5" />
          <dd>{c.agent}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">{d.meta.started}</dt>
          <Clock3 aria-hidden className="size-3.5" />
          <dd>
            {c.started}, {clock(c.duration)}
          </dd>
        </div>
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ Timeline */

type Lane = "caller" | "agent" | "tool";
const LANES: Lane[] = ["caller", "agent", "tool"];

function Timeline({
  t,
  playing,
  onToggle,
  onSeek,
}: {
  t: number;
  playing: boolean;
  onToggle: () => void;
  onSeek: (s: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromPointer = (clientX: number) => {
    const r = track.current?.getBoundingClientRect();
    if (!r) return;
    onSeek(((clientX - r.left) / r.width) * DURATION);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 5 : 1;
    const map: Record<string, number> = { ArrowRight: t + step, ArrowUp: t + step, ArrowLeft: t - step, ArrowDown: t - step, Home: 0, End: DURATION };
    if (e.key in map) {
      e.preventDefault();
      onSeek(map[e.key]!);
    } else if (e.key === " " || e.key === "k") {
      e.preventDefault();
      onToggle();
    }
  };

  const ended = !playing && t >= DURATION;
  const control = playing
    ? { label: d.player.pause, icon: <Pause className="size-3.5 fill-current" strokeWidth={0} /> }
    : ended
      ? { label: d.player.play, icon: <RotateCcw className="size-3.5" strokeWidth={2.25} /> }
      : { label: d.player.play, icon: <Play className="ml-0.5 size-3.5 fill-current" strokeWidth={0} /> };

  return (
    <div className="mx-4 mt-6 rounded-card border border-graphite bg-ink sm:mx-6">
      <div className="flex items-center gap-3 border-b border-graphite px-3 py-2.5 sm:px-4">
        <button
          type="button"
          onClick={onToggle}
          aria-label={control.label}
          className="grid size-8 shrink-0 place-items-center rounded-full bg-highlight text-highlight-foreground transition-transform duration-200 hover:scale-[1.05] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {control.icon}
        </button>
        <span className="font-mono text-[0.75rem] text-foreground tabular-nums">
          {clock(t)} <span className="text-stone">/ {clock(DURATION)}</span>
        </span>
        <ul aria-hidden className="ml-auto hidden items-center gap-4 sm:flex">
          {LANES.map((lane) => (
            <li key={lane} className="flex items-center gap-1.5 text-[0.75rem] text-stone">
              <span className={cn("size-2 rounded-[2px]", laneTone(lane, true))} />
              {d.player.lanes[lane]}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-3 px-3 pt-3 pb-2 sm:grid-cols-[3.75rem_minmax(0,1fr)] sm:px-4">
        {/* Lane names */}
        <div aria-hidden className="flex flex-col">
          {LANES.map((lane) => (
            <span key={lane} className={cn("flex items-center text-[0.75rem] text-stone", lane === "tool" ? "h-6" : "h-10")}>
              {d.player.lanes[lane]}
            </span>
          ))}
        </div>

        {/* The track: a slider over all three lanes */}
        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label={d.player.seek}
          aria-valuemin={0}
          aria-valuemax={DURATION}
          aria-valuenow={Math.round(t)}
          aria-valuetext={`${clock(t)} of ${clock(DURATION)}`}
          onKeyDown={onKey}
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            fromPointer(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
          className="relative cursor-pointer touch-none rounded-[0.375rem] select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {LANES.map((lane) => (
            <div key={lane} className={cn("relative border-b border-graphite/70 last:border-b-0", lane === "tool" ? "h-6" : "h-10")}>
              {EVENTS.filter((e) => e.kind === lane).map((e, i) =>
                e.kind === "tool" ? (
                  <span
                    key={i}
                    title={e.call.tool}
                    className={cn("absolute top-1/2 h-3 min-w-[5px] -translate-y-1/2 rounded-[3px] transition-opacity", laneTone("tool", t >= e.start))}
                    style={{ left: pct(e.start), width: pct(e.end - e.start) }}
                  />
                ) : (
                  <Wave key={i} event={e} t={t} />
                ),
              )}
            </div>
          ))}

          {/* Playhead */}
          <span aria-hidden className="pointer-events-none absolute -top-1.5 bottom-0 w-px bg-foreground" style={{ left: pct(t) }}>
            <span className="absolute -top-0.5 left-1/2 size-2 -translate-x-1/2 rounded-full bg-foreground" />
          </span>
        </div>

        {/* Ruler */}
        <div aria-hidden className="col-start-2 relative mt-1 h-5">
          {TICKS.map((s) => (
            <span key={s} className="absolute top-0 flex flex-col items-start" style={{ left: pct(s) }}>
              <span className={cn("w-px bg-graphite", s % 5 === 0 ? "h-2 bg-stone/60" : "h-1")} />
              {s % 5 === 0 ? (
                <span className="mt-0.5 -translate-x-1/2 font-mono text-[0.625rem] text-stone tabular-nums first:translate-x-0">{clock(s)}</span>
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function laneTone(lane: Lane, played: boolean) {
  if (lane === "tool") return played ? "bg-highlight" : "bg-highlight/35";
  if (lane === "agent") return played ? "bg-foreground" : "bg-foreground/25";
  return played ? "bg-stone" : "bg-stone/30";
}

/** One speech segment as a waveform. Bars left of the playhead are drawn in full tone. */
function Wave({ event, t }: { event: Extract<DashEvent, { kind: "caller" | "agent" }>; t: number }) {
  const span = event.end - event.start;
  const heights = useMemo(
    () => barHeights(Math.max(6, Math.round(span * BARS_PER_SECOND)), Math.round(event.start * 10) + (event.kind === "agent" ? 3 : 0)),
    [span, event.start, event.kind],
  );
  return (
    <span
      aria-hidden
      className="absolute inset-y-1 flex items-center justify-between gap-px"
      style={{ left: pct(event.start), width: pct(span) }}
    >
      {heights.map((h, j) => {
        const at = event.start + ((j + 0.5) / heights.length) * span;
        return (
          <span
            key={j}
            className={cn("max-w-[3px] min-w-px flex-1 rounded-full", laneTone(event.kind, at <= t))}
            style={{ height: `${Math.round(h * 100)}%` }}
          />
        );
      })}
    </span>
  );
}

/* ------------------------------------------------------------------ Transcript */

function Transcript({ t, current, onSeek }: { t: number; current: number; onSeek: (s: number) => void }) {
  const s = d.transcript.speakers;
  return (
    <section aria-label={d.transcript.title} className="px-4 pt-6 pb-5 sm:px-6 sm:pb-6">
      <h4 className="mb-2 text-[0.8125rem] font-medium text-foreground">{d.transcript.title}</h4>
      <ol className="flex flex-col">
        {EVENTS.map((e, i) => {
          const isCurrent = i === current && t <= (EVENTS[i + 1]?.start ?? DURATION);
          const future = e.start > t;
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => onSeek(e.start)}
                aria-current={isCurrent ? "true" : undefined}
                className={cn(
                  "group grid w-full grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-control px-2 py-2 text-left transition-colors duration-150 hover:bg-ink focus-visible:outline-2 focus-visible:outline-ring sm:grid-cols-[2.5rem_3.5rem_minmax(0,1fr)] sm:py-2.5",
                  isCurrent && "bg-ink",
                )}
              >
                <span className="pt-px font-mono text-[0.75rem] text-stone tabular-nums">{clock(e.start)}</span>
                <span
                  className={cn(
                    "flex items-center gap-1.5 self-start pt-px text-[0.75rem] font-medium",
                    e.kind === "caller" ? "text-stone" : "text-foreground",
                  )}
                >
                  {e.kind === "tool" ? <span aria-hidden className="size-1.5 rounded-[2px] bg-highlight" /> : null}
                  {s[e.kind]}
                </span>
                {e.kind === "tool" ? (
                  <ToolLine event={e} />
                ) : (
                  <span
                    className={cn(
                      "col-span-2 text-[0.875rem] leading-snug transition-colors duration-200 sm:col-span-1 sm:text-[0.9375rem]",
                      e.kind === "caller" ? "text-stone" : "text-foreground",
                      future && "opacity-60",
                    )}
                  >
                    {e.text}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function ToolLine({ event }: { event: Extract<DashEvent, { kind: "tool" }> }) {
  // Each argument stays on one line; a long call wraps between arguments, never inside one.
  const args = Object.entries(event.call.args);
  return (
    <span className="col-span-2 flex min-w-0 flex-col gap-1 font-mono text-[0.75rem] leading-relaxed sm:col-span-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <span className="min-w-0 text-stone">
        <span className="text-foreground">{event.call.tool}</span>({"{ "}
        {args.map(([k, v], i) => (
          <Fragment key={k}>
            <span className="whitespace-nowrap">
              {k}: &quot;{v}&quot;{i < args.length - 1 ? "," : ""}
            </span>{" "}
          </Fragment>
        ))}
        <span className="whitespace-nowrap">{"}"})</span>
      </span>
      <span className="flex shrink-0 items-baseline gap-3 whitespace-nowrap">
        <span className="text-foreground">
          <span aria-hidden className="text-stone">
            {"→ "}
          </span>
          {event.call.result}
        </span>
        <span className="text-stone tabular-nums">{event.ms} ms</span>
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ Providers and fee */

function Providers({ layer, playing }: { layer: DashLayer; playing: boolean }) {
  const p = d.providers;
  return (
    <section aria-label={p.title} className="flex flex-col gap-3 px-4 py-5 sm:px-6 sm:py-6 xl:px-5">
      <h4 className="text-[0.8125rem] font-medium text-foreground">{p.title}</h4>
      <ul className="flex flex-col gap-1">
        {p.rows.map((row) => {
          const on = row.layer === layer;
          return (
            <li
              key={row.layer}
              className={cn(
                "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 rounded-control px-3 py-2.5 transition-colors duration-200",
                on ? "bg-highlight text-highlight-foreground" : "bg-ink",
              )}
            >
              <span className="flex min-w-0 items-center gap-2 text-[0.8125rem] font-medium">
                {on && playing ? <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-on-cobalt motion-safe:animate-pulse" /> : null}
                <span className="truncate">{row.name}</span>
              </span>
              <span className={cn("font-mono text-[0.75rem]", on ? "text-on-cobalt" : "text-foreground")}>{row.key}</span>
              <span className={cn("col-span-2 mt-0.5 text-[0.75rem]", on ? "text-on-cobalt" : "text-stone")}>{row.owner}</span>
            </li>
          );
        })}
      </ul>
      <p className="flex items-center gap-1.5 text-[0.75rem] text-stone">
        <Lock aria-hidden className="size-3" />
        {p.vault}
      </p>
    </section>
  );
}

function Fee() {
  const f = d.fee;
  return (
    <section aria-label={f.title} className="flex flex-col gap-4 border-graphite px-4 py-5 max-sm:border-t sm:border-l sm:px-6 sm:py-6 xl:border-t xl:border-l-0 xl:px-5">
      <h4 className="text-[0.8125rem] font-medium text-foreground">{f.title}</h4>
      <p className="font-display text-[2.75rem] leading-none font-medium tracking-[-0.04em] text-foreground tabular-nums">
        ${fee.toFixed(3)}
      </p>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 gap-y-1.5 text-[0.8125rem]">
        <dt className="text-stone">{f.durationLabel}</dt>
        <dd className="text-right font-mono text-[0.75rem] text-foreground tabular-nums">{clock(DURATION)}</dd>
        <dt className="text-stone">{f.rateTitle}</dt>
        <dd className="text-right font-mono text-[0.75rem] text-foreground tabular-nums">
          ${f.rate.toFixed(2)} {f.rateLabel}
        </dd>
      </dl>
      <p className="border-t border-graphite pt-4 text-[0.8125rem] leading-snug text-stone">{f.note}</p>
    </section>
  );
}
