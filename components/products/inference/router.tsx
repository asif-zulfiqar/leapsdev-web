"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { useReveal } from "@/hooks/use-reveal";
import type { InferencePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type R = InferencePage["routing"];
type Phase = 0 | 1 | 2;

/** How long each phase holds before the next: traffic on the primary, then the failure. */
const HOLD: Record<0 | 1, number> = { 0: 2600, 1: 1500 };

/**
 * One layer's failover, played once in view: requests flow to the primary, the primary stops answering, the
 * router moves traffic to the backup. Replay runs it again; under reduced motion the end state shows at once.
 */
export function Router({ r, className }: { r: R; className?: string }) {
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
    <figure ref={ref} data-tone="dark" className={cn("relative isolate flex flex-col overflow-hidden rounded-panel p-6 sm:p-10", className)}>
      <AtmosphereBg image="aura-signal" fade="none" sizes="(min-width: 1024px) 700px, 100vw" />
      <figcaption className="sr-only">{r.label}</figcaption>
      <div className="flex min-h-11 items-center justify-between gap-4">
        <p aria-hidden className="text-h3 text-foreground">
          {r.layer}
        </p>
        {reduced ? null : (
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setRun((n) => n + 1);
            }}
            className="flex h-11 items-center gap-2 rounded-full bg-ink/45 px-4 text-small font-medium text-foreground transition-colors duration-200 hover:bg-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <RotateCcw aria-hidden className="size-3.5" />
            {r.replay}
          </button>
        )}
      </div>

      {/* Request → router → one of two models */}
      <div aria-hidden className="grid flex-1 grid-cols-[auto_minmax(2rem,1fr)_minmax(0,8.5rem)] grid-rows-2 items-center gap-y-6 pt-10 sm:grid-cols-[auto_minmax(3rem,1fr)_minmax(0,15rem)]">
        <span className="row-span-2 flex flex-col gap-3">
          <Node>{r.request}</Node>
          <span className="mx-auto h-8 w-px bg-white/60" />
          <Node>{r.router}</Node>
        </span>
        <Track state={phase === 0 ? (flowing ? "flow" : "on") : "down"} key={`p${run}`} className="col-start-2 row-start-1" />
        <Target name={r.primary} state={phase === 0 ? "serving" : "down"} r={r} className="col-start-3 row-start-1" />
        <Track state={phase === 2 ? (flowing ? "flow" : "on") : "idle"} key={`b${run}`} className="col-start-2 row-start-2" />
        <Target name={r.backup} state={phase === 2 ? "serving" : "standby"} r={r} className="col-start-3 row-start-2" />
      </div>
    </figure>
  );
}

function Node({ children }: { children: React.ReactNode }) {
  return <span className="rounded-card bg-ink/45 px-3 py-4 text-center text-body font-medium text-foreground backdrop-blur-md sm:px-7 sm:py-6">{children}</span>;
}

function Track({ state, className }: { state: "flow" | "on" | "idle" | "down"; className?: string }) {
  const live = state === "flow" || state === "on";
  return (
    <span className={cn("relative mx-2 h-0 sm:mx-3", live ? "border-t-2 border-white" : "border-t-2 border-dashed border-white/35", className)}>
      {state === "flow"
        ? [0, -0.7].map((d) => (
            <span key={d} style={{ animationDelay: `${d}s` }} className="absolute -top-px size-2.5 -translate-1/2 animate-svc-run-x rounded-full bg-white [animation-duration:1.4s]" />
          ))
        : null}
    </span>
  );
}

/** The model that takes the calls is white; the other steps back. */
function Target({ name, state, r, className }: { name: string; state: "serving" | "standby" | "down"; r: R; className?: string }) {
  const on = state === "serving";
  return (
    <span className={cn("flex flex-col gap-6 rounded-card p-4 transition-colors duration-300 sm:gap-10 sm:p-6", on ? "bg-white text-ink" : "bg-ink/45 text-foreground", className)}>
      <span className="font-display text-h3">{name}</span>
      <span className={cn("text-small", on ? "text-ink" : "text-foreground/85")}>
        {on ? r.serving : state === "down" ? r.down : r.standby}
      </span>
    </span>
  );
}
