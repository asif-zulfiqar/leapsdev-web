"use client";

import { useRef } from "react";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { useActiveRow } from "@/hooks/use-active-row";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

export type TimelineStep = {
  id: string;
  /** The step's name on the timeline. */
  tab: string;
  /** The left column: what happens. */
  text: React.ReactNode;
  /** The dark screen on the right: the step itself. */
  visual: React.ReactNode;
};

/**
 * A call, step by step. One timeline runs across the section, a dot per step; the dot of the step at the middle
 * of the screen fills cobalt. From lg it stays pinned under the header. Steps and timeline share one grid:
 * text takes two columns and the card the rest, so every card starts under the third dot.
 * Every step is always on the page; reduced motion only drops the visuals' entrance.
 * Used by the homepage's call story and, with `compact` cards, by the use-case pages.
 */
export function CallTimeline({ steps, label, compact = false }: { steps: TimelineStep[]; label: string; compact?: boolean }) {
  const listRef = useRef<HTMLOListElement>(null);
  const active = useActiveRow(listRef, 0.55, !compact);

  return (
    <>
      <Timeline steps={steps} label={label} active={active} />
      <ol ref={listRef} className={cn("mt-14 flex flex-col lg:mt-8", compact ? "gap-14 lg:gap-16" : "gap-20 lg:gap-24")}>
        {steps.map((step, i) => (
          <Step key={step.id} step={step} active={i === active} compact={compact} />
        ))}
      </ol>
    </>
  );
}

/** The line, its dots and the step names. Each one jumps to its step. */
function Timeline({ steps, label, active }: { steps: TimelineStep[]; label: string; active: number }) {
  const last = steps.length - 1;
  return (
    <nav aria-label={label} className="z-10 mt-12 bg-background lg:sticky lg:top-16 lg:mt-visual lg:pt-7 lg:pb-5">
      <div className="relative">
        {/* The line, and the part of the call already played */}
        <span aria-hidden className="absolute inset-x-0 top-[5.5px] h-px bg-border" />
        <span
          aria-hidden
          className="absolute top-[5.5px] left-0 h-px origin-left bg-foreground transition-transform duration-500 ease-out-quart motion-reduce:transition-none"
          style={{ width: `${(last / steps.length) * 100}%`, transform: `scaleX(${active / last})` }}
        />
        <ol className="grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((step, i) => {
            const on = i === active;
            return (
              <li key={step.id}>
                <a
                  href={`#story-${step.id}`}
                  aria-current={on ? "step" : undefined}
                  className="group flex flex-col items-start gap-3 rounded-control pr-1 focus-visible sm:pr-2:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {/* The ring in the section colour cuts the line around the dot */}
                  <span
                    aria-hidden
                    className={cn(
                      "relative size-3 rounded-full ring-4 ring-background transition-[background-color,scale] duration-300",
                      on ? "scale-125 bg-highlight" : i < active ? "bg-foreground" : "bg-border group-hover:bg-muted-foreground",
                    )}
                  />
                  <span
                    className={cn(
                      "text-[0.6875rem] leading-snug transition-colors duration-300 max-sm:tracking-[-0.02em] min-[400px]:text-[0.75rem] sm:text-small lg:text-[0.9375rem]",
                      on ? "font-medium text-foreground" : "text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    {step.tab}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
      {/* Pinned, the steps dissolve under it instead of meeting a hard edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full hidden h-8 bg-linear-to-b from-background to-transparent lg:block" />
    </nav>
  );
}

/** One step: the text on the left, the step itself on a light card on the right, as a dark screen that runs
 * off the card's far corner. */
function Step({ step, active, compact }: { step: TimelineStep; active: boolean; compact: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const seen = useInView(cardRef, { once: true, amount: 0.25 });

  return (
    <li
      id={`story-${step.id}`}
      aria-current={active ? "step" : undefined}
      className={cn("grid scroll-mt-4 grid-cols-1 lg:scroll-mt-27 lg:grid-cols-5 lg:gap-0", compact ? "gap-6" : "gap-8")}
    >
      <div className="flex flex-col items-start lg:col-span-2 lg:pr-12 lg:pb-1">{step.text}</div>

      <div
        ref={cardRef}
        className={cn(
          "relative isolate flex min-w-0 overflow-hidden rounded-card border border-border lg:col-span-3",
          compact ? "pt-8 pl-5 sm:pt-12 sm:pl-14 lg:min-h-64" : "pt-12 pl-6 sm:pt-20 sm:pl-20 lg:min-h-[32rem] xl:pt-24 xl:pl-24",
        )}
      >
        {/* Turned half round, so the cobalt tint lies in the open corner and not under the panel */}
        <AtmosphereBg image="aura-paper" fade="none" className="rotate-180" sizes="(min-width: 1024px) 720px, 100vw" />
        <div data-tone="dark" className="flex w-full min-w-0 flex-col justify-center rounded-tl-control bg-ink p-6 shadow-shot sm:p-10">
          {/* Remounts once, when the card comes into view, so the entrance plays where it can be seen */}
          <div key={seen ? "seen" : "waiting"}>{step.visual}</div>
        </div>
      </div>
    </li>
  );
}
