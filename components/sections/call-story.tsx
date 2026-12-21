"use client";

import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { StepVisual } from "@/components/home/call-step-visuals";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { useActiveRow } from "@/hooks/use-active-row";
import { useInView } from "@/hooks/use-in-view";
import { callStory as copy, type CallStep } from "@/content/landing";
import { cn } from "@/lib/utils";

/**
 * One call, step by step (DESIGN-BRIEF §7.6, REDESIGN-V2 §2): the hero's call followed through five steps.
 * One timeline runs across the section, a dot per step; the dot of the step at the middle of the screen
 * fills cobalt. From lg it stays pinned under the header. Steps and timeline share one five-column grid:
 * text takes two columns and the card three, so every card starts under the third dot.
 * Every step is always on the page; reduced motion only drops the visuals' entrance.
 */
export function CallStory() {
  const listRef = useRef<HTMLOListElement>(null);
  const active = useActiveRow(listRef, 0.55);
  if (copy.steps.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="paper" aria-labelledby={titleId} className="relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} title={copy.title} lede={copy.lede} />

        <Timeline active={active} />

        <ol ref={listRef} className="mt-14 flex flex-col gap-20 lg:mt-8 lg:gap-24">
          {copy.steps.map((step, i) => (
            <Step key={step.id} step={step} index={i} active={i === active} />
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** The line, its five dots and the step names. Each one jumps to its step. */
function Timeline({ active }: { active: number }) {
  const last = copy.steps.length - 1;
  return (
    <nav aria-label={copy.tabsLabel} className="z-10 mt-12 bg-background lg:sticky lg:top-16 lg:mt-visual lg:pt-7 lg:pb-5">
      <div className="relative">
        {/* The line, and the part of the call already played */}
        <span aria-hidden className="absolute inset-x-0 top-[5.5px] h-px bg-border" />
        <span
          aria-hidden
          className="absolute top-[5.5px] left-0 h-px w-4/5 origin-left bg-foreground transition-transform duration-500 ease-out-quart motion-reduce:transition-none"
          style={{ transform: `scaleX(${active / last})` }}
        />
        <ol className="grid grid-cols-5 gap-x-0">
          {copy.steps.map((step, i) => {
            const on = i === active;
            return (
              <li key={step.id}>
                <a
                  href={`#story-${step.id}`}
                  aria-current={on ? "step" : undefined}
                  className="group flex flex-col items-start gap-3 rounded-control pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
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
                      "text-[0.75rem] leading-snug transition-colors duration-300 sm:text-small lg:text-[0.9375rem]",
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

/** One step: what happens and how long it takes on the left, the step itself on a light card on the right,
 * as a dark screen that runs off the card's far corner. */
function Step({ step, index, active }: { step: CallStep; index: number; active: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const seen = useInView(cardRef, { once: true, amount: 0.25 });
  const [amount, unit] = step.latency.value.split(" ");

  return (
    <li
      id={`story-${step.id}`}
      aria-current={active ? "step" : undefined}
      className="grid scroll-mt-4 grid-cols-1 gap-8 lg:scroll-mt-27 lg:grid-cols-5 lg:gap-0"
    >
      <div className="flex flex-col items-start lg:col-span-2 lg:pr-12 lg:pb-1">
        <span className="text-small text-muted-foreground tabular-nums">{index + 1}</span>
        <h3 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-medium tracking-[-0.025em] text-foreground sm:text-[2rem]">
          {step.title}
        </h3>
        <p className="mt-4 max-w-[38ch] text-body text-pretty text-muted-foreground">{step.body}</p>
        <SmartLink
          href={step.link.href}
          className="group mt-5 inline-flex items-center gap-2 text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] transition-colors hover:decoration-current"
        >
          {step.link.label}
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </SmartLink>

        <p className="mt-8 flex items-baseline gap-4 lg:mt-auto lg:flex-col lg:gap-3 lg:pt-10">
          <span className="font-mono text-[3.5rem] leading-none font-normal tracking-[-0.05em] text-foreground tabular-nums lg:text-[5rem]">
            {amount}
            <span className="ml-2 text-[0.4em] tracking-[-0.02em] text-muted-foreground">{unit}</span>
          </span>
          <span className="text-small text-muted-foreground">{step.latency.label}</span>
        </p>
      </div>

      <div
        ref={cardRef}
        className="relative isolate flex min-w-0 overflow-hidden rounded-card border border-border pt-12 pl-6 sm:pt-20 sm:pl-20 lg:col-span-3 lg:min-h-[32rem] xl:pt-24 xl:pl-24"
      >
        {/* Turned half round, so the cobalt tint lies in the open corner and not under the panel */}
        <AtmosphereBg image="aura-paper" fade="none" className="rotate-180" sizes="(min-width: 1024px) 720px, 100vw" />
        <div data-tone="dark" className="flex w-full min-w-0 flex-col justify-center rounded-tl-control bg-ink p-6 shadow-shot sm:p-10">
          {/* Remounts once, when the card comes into view, so the entrance plays where it can be seen */}
          <StepVisual key={seen ? "seen" : "waiting"} step={step} />
        </div>
      </div>
    </li>
  );
}
