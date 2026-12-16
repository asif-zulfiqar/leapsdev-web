"use client";

import { Pause, Play, RotateCcw, Zap } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { OpsodePage } from "@/content/product-pages/types";
import type { SampleCall } from "@/content/types";
import { cn } from "@/lib/utils";

type Copy = OpsodePage["hear"];

/* A simulated call: each line takes time in proportion to its words, so the transcript "plays".
   No audio: the cards look like players and the transcript types along with the timer. */
const lineMs = (l: SampleCall["lines"][number]) => (l.who === "action" ? 1400 : Math.max(1800, l.text.split(" ").length * 330));
const timeline = (call: SampleCall) => {
  let t = 0;
  return call.lines.map((l) => {
    const start = t;
    t += lineMs(l);
    return { start, end: t };
  });
};
const total = (call: SampleCall) => call.lines.reduce((s, l) => s + lineMs(l), 0);
const clock = (ms: number) => {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
/** A fixed waveform per call (deterministic, so server and client agree). */
const wave = (seed: string, n = 44) =>
  Array.from({ length: n }, (_, i) => {
    const c = seed.charCodeAt(i % seed.length);
    return 0.25 + (((c * (i + 3) * 37) % 100) / 100) * 0.75;
  });

export function CallPlayer({ copy, label, speakers }: { copy: Copy; label: string; speakers: { caller: string; agent: string } }) {
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const autoplayed = useRef(false);

  const call = copy.calls[active]!;
  const times = useMemo(() => timeline(call), [call]);
  const length = useMemo(() => total(call), [call]);
  const done = elapsed >= length;

  // Autoplay the first call once, when the section first comes into view.
  useEffect(() => {
    if (inView && !autoplayed.current && !reduced) {
      autoplayed.current = true;
      setPlaying(true);
    }
  }, [inView, reduced]);

  // The clock only runs while the player is on screen: it holds its place off screen and carries on on return.
  const elapsedRef = useRef(0);
  useEffect(() => {
    if (!playing || !inView) return;
    let last = performance.now();
    let id = 0;
    const tick = (now: number) => {
      const next = Math.min(length, elapsedRef.current + (now - last));
      last = now;
      elapsedRef.current = next;
      setElapsed(next);
      if (next >= length) setPlaying(false);
      else id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, inView, length]);

  const select = (i: number) => {
    if (i === active) {
      if (reduced) return;
      if (done) {
        elapsedRef.current = 0;
        setElapsed(0);
        setPlaying(true);
      } else setPlaying(!playing);
      return;
    }
    setActive(i);
    elapsedRef.current = 0;
    setElapsed(0);
    setPlaying(!reduced);
  };

  // Under reduced motion the transcript is always complete.
  const shown = reduced ? length : elapsed;

  return (
    <div ref={root} className="mt-14 sm:mt-16">
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
        {copy.calls.map((c, i) => {
          const isActive = i === active;
          const progress = isActive ? Math.min(1, shown / length) : 0;
          const bars = wave(c.id);
          const runningHere = isActive && playing;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => select(i)}
                aria-pressed={isActive}
                aria-label={`${runningHere ? copy.pause : isActive && done ? copy.replay : copy.play}: ${c.label}, ${c.context}`}
                className={cn(
                  "group flex w-full flex-col gap-4 rounded-2xl border p-4 text-left transition-colors sm:p-5",
                  isActive ? "border-brand-300/60 bg-ink-800" : "border-white/10 bg-white/[0.03] hover:border-white/25",
                )}
              >
                <span className="flex items-center gap-3.5">
                  <span
                    aria-hidden
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-full transition-colors",
                      isActive ? "bg-brand-300 text-ink-950" : "bg-white/10 text-white group-hover:bg-white/15",
                    )}
                  >
                    {runningHere ? <Pause className="size-4" fill="currentColor" /> : isActive && done && !reduced ? <RotateCcw className="size-4" /> : <Play className="ml-0.5 size-4" fill="currentColor" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.125rem] leading-tight font-bold text-white">{c.label}</span>
                    <span className="mt-0.5 block truncate text-[13px] text-white/55">{c.context}</span>
                  </span>
                </span>
                <span aria-hidden className="flex h-9 items-center gap-[3px]">
                  {bars.map((h, b) => (
                    <span
                      key={b}
                      style={{ height: `${h * 100}%` }}
                      className={cn("w-full rounded-full transition-colors duration-200", b / bars.length < progress ? "bg-brand-300" : "bg-white/15")}
                    />
                  ))}
                </span>
                <span aria-hidden className="flex justify-between font-mono text-[11px] text-white/45 tabular-nums">
                  <span>{clock(isActive ? shown : 0)}</span>
                  <span>{clock(total(c))}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Transcript: typed along with the timer. Screen readers get the full transcript instead. */}
      <figure data-tone="dark" className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-ink-950">
        <figcaption className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3 sm:px-6">
          <span className="font-mono text-[12px] text-brand-300 uppercase">{label}</span>
          <span className="truncate text-[13px] text-white/55">{call.context}</span>
        </figcaption>
        <ol className="sr-only">
          {call.lines.map((l, i) => (
            <li key={i}>
              {l.who === "action" ? l.text : `${l.who === "agent" ? speakers.agent : speakers.caller}: ${l.text}`}
            </li>
          ))}
        </ol>
        <ol aria-hidden className="flex min-h-[26rem] flex-col gap-3 p-5 sm:min-h-[24rem] sm:p-6 lg:px-10">
          {call.lines.map((l, i) => {
            const t = times[i]!;
            if (shown < t.start) return null;
            const typing = shown < t.end;
            const chars = typing ? Math.ceil(l.text.length * Math.min(1, (shown - t.start) / ((t.end - t.start) * 0.75))) : l.text.length;
            const text = l.text.slice(0, chars);
            const stamp = <span className="w-10 shrink-0 pt-0.5 font-mono text-[11px] text-white/35 tabular-nums">{clock(t.start)}</span>;
            if (l.who === "action") {
              return (
                <li key={i} className="flex items-center gap-3 motion-safe:animate-in motion-safe:fade-in">
                  {stamp}
                  <span className="flex items-center gap-2 rounded-lg border border-dashed border-brand-300/40 px-3 py-1.5 font-mono text-[12px] text-brand-300">
                    <Zap className="size-3.5" />
                    {text}
                  </span>
                </li>
              );
            }
            const agent = l.who === "agent";
            return (
              <li key={i} className="flex items-start gap-3">
                {stamp}
                <span className={cn("w-16 shrink-0 pt-0.5 text-[12px] font-semibold sm:w-20", agent ? "text-brand-300" : "text-white/55")}>
                  {agent ? speakers.agent : speakers.caller}
                </span>
                <span className={cn("min-w-0 text-[15px] leading-relaxed sm:text-body", agent ? "text-white" : "text-white/75")}>
                  {text}
                  {typing && playing ? <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-brand-300 motion-safe:animate-pulse" /> : null}
                </span>
              </li>
            );
          })}
        </ol>
      </figure>
    </div>
  );
}
