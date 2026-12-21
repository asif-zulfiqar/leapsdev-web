"use client";

import { Pause, Play, RotateCcw, Zap } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { barHeights } from "@/components/ui/voice-bars";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { OpsodePage } from "@/content/product-pages/types";
import type { SampleCall } from "@/content/types";
import { cn } from "@/lib/utils";

type Copy = OpsodePage["hear"];

/* A simulated call: each line takes time in proportion to its words, so the transcript "plays".
   No audio: the transcript lights up along with the timer. */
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
const BARS = 36;

/**
 * Three calls to pick on the left, under the section's heading (`children`), and the picked call's transcript
 * on a quiet atmosphere panel on the right. The heights are fixed, so a playing call never moves the page.
 */
export function CallPlayer({
  copy,
  speakers,
  children,
}: {
  copy: Copy;
  speakers: { caller: string; agent: string };
  children: React.ReactNode;
}) {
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
    <div ref={root} className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
      <div className="flex flex-col justify-between gap-12">
        {children}
        <ul className="flex flex-col border-b border-border">
          {copy.calls.map((c, i) => {
            const isActive = i === active;
            const progress = isActive ? Math.min(1, shown / length) : 0;
            const runningHere = isActive && playing;
            return (
              <li key={c.id} className="border-t border-border">
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-pressed={isActive}
                  aria-label={`${runningHere ? copy.pause : isActive && done ? copy.replay : copy.play}: ${c.label}, ${c.context}`}
                  className="group flex w-full items-center gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-full transition-colors duration-200",
                      isActive ? "bg-highlight text-highlight-foreground" : "bg-foreground/10 text-foreground group-hover:bg-foreground/20",
                    )}
                  >
                    {runningHere ? <Pause className="size-4" fill="currentColor" /> : isActive && done && !reduced ? <RotateCcw className="size-4" /> : <Play className="ml-0.5 size-4" fill="currentColor" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-h3 text-foreground">{c.label}</span>
                    <span className="mt-0.5 block truncate text-small text-muted-foreground">{c.context}</span>
                  </span>
                  {/* The picked call: its waveform fills as it plays */}
                  <span aria-hidden className={cn("hidden h-8 w-32 items-center gap-[2px] sm:flex", !isActive && "opacity-60")}>
                    {barHeights(BARS, i + 4).map((h, b) => (
                      <span
                        key={b}
                        style={{ height: `${h * 100}%` }}
                        className={cn("flex-1 rounded-full", isActive && b / BARS < progress ? "bg-foreground" : "bg-foreground/25")}
                      />
                    ))}
                  </span>
                  <span aria-hidden className="w-10 text-right font-mono text-[0.8125rem] text-muted-foreground tabular-nums">
                    {clock(total(c))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Transcript: lights up line by line with the timer. Screen readers get plain text instead. */}
      <figure aria-label={`${call.label}, ${call.context}`} className="relative isolate flex flex-col overflow-hidden rounded-panel border border-border">
        <AtmosphereBg image="aura-ink" fade="none" sizes="(min-width: 1024px) 700px, 100vw" />
        <ol className="sr-only">
          {call.lines.map((l, i) => (
            <li key={i}>{l.who === "action" ? l.text : `${l.who === "agent" ? speakers.agent : speakers.caller}: ${l.text}`}</li>
          ))}
        </ol>
        <ol aria-hidden className="flex min-h-[36rem] flex-col justify-center gap-4 p-6 sm:min-h-[38rem] sm:p-10">
          {call.lines.map((l, i) => {
            // Lines still to come are dimmed, so the whole call has its place from the start
            const fade = cn("transition-opacity duration-500", shown < times[i]!.start && "opacity-50");
            if (l.who === "action") {
              return (
                <li key={i} className={cn("flex w-fit items-center gap-2.5 self-center rounded-full bg-foreground/10 px-4 py-2 text-small text-foreground/80", fade)}>
                  <Zap className="size-3.5 shrink-0" />
                  {l.text}
                </li>
              );
            }
            const agent = l.who === "agent";
            return (
              <li key={i} className={cn("flex max-w-[86%] flex-col gap-1.5 sm:max-w-[76%]", agent ? "items-end self-end" : "items-start self-start", fade)}>
                <span className="text-[0.8125rem] text-foreground/70">{agent ? speakers.agent : speakers.caller}</span>
                <span className={cn("rounded-card px-4 py-2.5 text-[0.9375rem] leading-normal sm:text-body", agent ? "rounded-br-md bg-highlight text-highlight-foreground" : "rounded-bl-md bg-foreground/12 text-foreground")}>
                  {l.text}
                </span>
              </li>
            );
          })}
        </ol>
      </figure>
    </div>
  );
}
