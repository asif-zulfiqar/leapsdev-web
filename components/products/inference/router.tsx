"use client";

import { RotateCcw, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import type { InferencePage, InferenceTone } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type R = InferencePage["routing"];
type Phase = 0 | 1 | 2;

/** How long each phase holds before the next: traffic on the primary, then the failure. */
const HOLD: Record<0 | 1, number> = { 0: 2600, 1: 1500 };

const DOT: Record<InferenceTone, string> = { ok: "bg-brand-300", warn: "bg-danger", info: "bg-white/60" };

/**
 * One layer's failover, played once in view: requests flow to the primary, the primary stops answering,
 * the router moves traffic to the backup. The log fills in step by step. Replay runs it again; under
 * reduced motion the end state shows at once.
 */
export function Router({ r }: { r: R }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.45);
  const [run, setRun] = useState(0);
  const [step, setStep] = useState<Phase>(0);
  const phase: Phase = reduced ? 2 : step;

  useEffect(() => {
    if (!play || reduced || step === 2) return;
    const id = setTimeout(() => setStep((s) => (s + 1) as Phase), HOLD[step]);
    return () => clearTimeout(id);
  }, [play, reduced, step, run]);

  const flowing = play && !reduced;

  return (
    <figure ref={ref} className="overflow-hidden rounded-[14px] border border-white/12 bg-ink-950/60">
      <figcaption className="sr-only">{r.label}</figcaption>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        {/* Diagram */}
        <div aria-hidden className="p-4 sm:p-8">
          <p className="mb-6 font-mono text-[11px] text-white/45 sm:mb-8">
            layer: <span className="text-white/80">{r.layer}</span>
          </p>
          <div className="grid grid-cols-[auto_minmax(0.75rem,1fr)_auto_minmax(1.25rem,1.2fr)_minmax(0,9.5rem)] grid-rows-2 items-center gap-y-4 sm:grid-cols-[auto_minmax(2rem,1fr)_auto_minmax(3rem,1.2fr)_minmax(0,12rem)] sm:gap-y-6">
            <Box className="row-span-2">{r.request}</Box>
            <Track state={flowing ? "flow" : "idle"} className="row-span-2" />
            <div className="row-span-2 flex h-full flex-col items-center justify-center rounded-[10px] border border-brand-500/50 bg-brand-700/15 px-2.5 py-3 sm:px-5">
              <span className="font-mono text-[11px] text-white sm:text-[13px]">{r.router}</span>
              <span className="mt-1.5 grid grid-cols-2 gap-1">
                <span className={cn("size-1.5 rounded-full transition-colors duration-300", phase === 0 ? "bg-brand-300" : "bg-white/15")} />
                <span className={cn("size-1.5 rounded-full transition-colors duration-300", phase === 2 ? "bg-brand-300" : "bg-white/15")} />
              </span>
            </div>
            <Track state={phase === 0 ? (flowing ? "flow" : "on") : "down"} key={`p${run}`} className="col-start-4 row-start-1" />
            <Target name={r.primary} state={phase === 0 ? "serving" : "down"} r={r} className="col-start-5 row-start-1" />
            <Track state={phase === 2 ? (flowing ? "flow" : "on") : "idle"} key={`b${run}`} className="col-start-4 row-start-2" />
            <Target name={r.backup} state={phase === 2 ? "serving" : "standby"} r={r} className="col-start-5 row-start-2" />
          </div>
        </div>

        {/* Log */}
        <div className="flex flex-col border-t border-white/10 bg-black/20 lg:border-t-0 lg:border-l">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <span className="font-mono text-[12px] text-white/70">{r.logTitle}</span>
            {reduced ? null : (
              <button
                type="button"
                onClick={() => {
                  setStep(0);
                  setRun((n) => n + 1);
                }}
                className="flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] text-white/70 transition-colors hover:border-white/35 hover:text-white"
              >
                <RotateCcw aria-hidden className="size-3" />
                {r.replay}
              </button>
            )}
          </div>
          <ol aria-hidden className="flex min-h-[11.5rem] flex-col gap-2 px-5 py-4 font-mono text-[12px]">
            {r.log.map((e, i) =>
              e.phase <= phase && (play || reduced) ? (
                <li key={`${run}-${i}`} className="flex items-baseline gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1">
                  <span className="shrink-0 text-white/30">{e.time}</span>
                  <span className={cn("size-1.5 shrink-0 translate-y-[-1px] rounded-full", DOT[e.tone])} />
                  <span className={e.tone === "warn" ? "text-white" : "text-white/70"}>{e.text}</span>
                </li>
              ) : null,
            )}
          </ol>
        </div>
      </div>
    </figure>
  );
}

function Box({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("rounded-[8px] border border-white/15 px-2 py-2 font-mono text-[11px] text-white/75 sm:px-3.5 sm:text-[12px]", className)}>{children}</span>;
}

function Track({ state, className }: { state: "flow" | "on" | "idle" | "down"; className?: string }) {
  return (
    <span className={cn("relative h-px", state === "idle" ? "border-t border-dashed border-white/20" : state === "down" ? "border-t border-dashed border-danger/60" : "bg-brand-300/60", className)}>
      {state === "flow" ? (
        <>
          <span className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-300 animate-svc-run-x [animation-duration:1.4s]" />
          <span className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-300 animate-svc-run-x [animation-delay:-0.7s] [animation-duration:1.4s]" />
        </>
      ) : null}
      {state === "down" ? (
        <span className="absolute top-1/2 left-1/2 grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-danger text-white">
          <X className="size-2.5" strokeWidth={3} />
        </span>
      ) : null}
    </span>
  );
}

function Target({ name, state, r, className }: { name: string; state: "serving" | "standby" | "down"; r: R; className?: string }) {
  return (
    <span
      className={cn(
        "flex flex-col gap-1 rounded-[10px] border px-2.5 py-2.5 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3",
        state === "serving" ? "border-brand-300/70 bg-brand-700/20" : state === "down" ? "border-danger/50 bg-danger/[0.06]" : "border-white/12",
        className,
      )}
    >
      <span className="font-mono text-[11px] text-white sm:text-[13px]">{name}</span>
      <span
        className={cn(
          "w-fit rounded-full px-1.5 py-0.5 font-mono text-[10px] sm:px-2 sm:text-[11px]",
          state === "serving" ? "bg-brand-300/15 text-brand-300" : state === "down" ? "bg-danger/15 text-danger" : "text-white/40",
        )}
      >
        {state === "serving" ? r.serving : state === "down" ? r.down : r.standby}
      </span>
    </span>
  );
}
