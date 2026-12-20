"use client";

import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { StepVisual } from "@/components/home/call-step-visuals";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { useActiveRow } from "@/hooks/use-active-row";
import { callStory as copy } from "@/content/landing";
import { cn } from "@/lib/utils";

const pad = (i: number) => String(i + 1).padStart(2, "0");

/**
 * One call, step by step (DESIGN-BRIEF §7.6): the hero's call followed through five steps, on paper so it
 * sits between the two dark sections. The step at the middle of the screen is active (scroll-driven): its
 * pill in the rail and its number fill cobalt. From lg, the five steps ride along as a sticky rail with
 * each step's latency in Geist Mono; each pill jumps to its step. Every step is always on the page, so
 * reduced motion simply shows all five (the visuals' entrance animations are motion-safe only).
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

        {/* The rail: five steps and their latency, pinned under the header from lg */}
        <nav
          aria-label={copy.tabsLabel}
          className="sticky top-16 z-10 -mx-3 mt-12 hidden bg-background px-3 py-3 lg:mt-16 lg:block"
        >
          <ol className="grid grid-cols-5 gap-2">
            {copy.steps.map((step, i) => {
              const on = i === active;
              return (
                <li key={step.id}>
                  <a
                    href={`#story-${step.id}`}
                    aria-current={on ? "step" : undefined}
                    className={cn(
                      "flex h-full flex-col gap-2 rounded-control px-4 py-3 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      on ? "bg-highlight text-highlight-foreground" : "bg-muted text-foreground hover:bg-fog/60",
                    )}
                  >
                    <span className="flex items-baseline justify-between gap-3 font-mono text-[0.75rem]">
                      <span className={on ? "text-on-cobalt" : "text-muted-foreground"}>{pad(i)}</span>
                      <span className="tabular-nums">{step.latency.value}</span>
                    </span>
                    <span className="text-small leading-tight font-medium">{step.tab}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <ol ref={listRef} className="mt-10 flex flex-col lg:mt-4">
          {copy.steps.map((step, i) => {
            const on = i === active;
            return (
              <li
                key={step.id}
                id={`story-${step.id}`}
                aria-current={on ? "step" : undefined}
                className="grid scroll-mt-44 grid-cols-1 gap-8 border-t border-border py-10 sm:py-12 lg:min-h-[46svh] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16 xl:gap-24"
              >
                <div className="flex flex-col items-start">
                  <p className="flex items-center gap-3">
                    <span
                      className={cn(
                        "label-mono grid size-8 place-items-center rounded-[0.5rem] transition-colors duration-300",
                        on ? "bg-highlight text-highlight-foreground" : "bg-muted text-muted-foreground",
                      )}
                    >
                      {pad(i)}
                    </span>
                    <span className="label-mono text-muted-foreground">{step.tab}</span>
                  </p>
                  <h3 className="mt-5 font-display text-[1.75rem] leading-[1.05] font-semibold tracking-[-0.03em] text-foreground sm:text-[2.25rem]">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-[42ch] text-body text-muted-foreground">{step.body}</p>
                  <p className="mt-6 flex items-baseline gap-3">
                    <span className="font-mono text-[1.75rem] leading-none font-medium tracking-[-0.02em] text-foreground tabular-nums">
                      {step.latency.value}
                    </span>
                    <span className="font-mono text-[0.75rem] text-muted-foreground">{step.latency.label}</span>
                  </p>
                  <SmartLink
                    href={step.link.href}
                    className="group mt-6 inline-flex items-center gap-2 text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] transition-colors hover:decoration-current"
                  >
                    {step.link.label}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </SmartLink>
                </div>

                {/* The step itself, as the systems see it */}
                <div data-tone="dark" className="min-w-0 rounded-frame bg-ink p-6 shadow-card sm:p-8">
                  <StepVisual key={`${step.id}-${on ? "on" : "off"}`} step={step} />
                </div>
              </li>
            );
          })}
        </ol>

        <p className="border-t border-border pt-5 text-[0.8125rem] text-muted-foreground">{copy.note}</p>
      </Container>
    </section>
  );
}
