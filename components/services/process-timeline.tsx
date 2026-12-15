"use client";

import { useEffect, useRef, useState } from "react";
import { CtaLink } from "@/components/ui/cta-link";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Cta } from "@/content/types";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Process as a sticky numbered timeline: on wide screens the heading, the current step number and the
 * mid-page CTA stay pinned while the steps scroll past; the rail fills as each step crosses the middle
 * of the viewport. On phones it's a plain numbered list. Reduced motion: no transitions (global rule).
 */
export function ProcessTimeline({
  id,
  eyebrow,
  title,
  steps,
  cta,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  steps: { title: string; body: string }[];
  cta: Cta;
}) {
  const [active, setActive] = useState(0);
  const n = steps.length;

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} className="lg:[&_h2]:text-[clamp(2.25rem,3.6vw,3.25rem)]" />
        <p aria-hidden className="mt-10 hidden items-end gap-3 lg:flex">
          <span className="font-display text-[clamp(6rem,10vw,9rem)] leading-[0.78] font-bold tracking-[-0.05em] text-brand-300 tabular-nums">
            {pad(active + 1)}
          </span>
          <span className="pb-2 font-mono text-small text-muted-foreground">/ {pad(n)}</span>
        </p>
        <CtaLink cta={cta} size="lg" className="mt-8 rounded-full" />
      </div>

      <ol className="relative">
        <span aria-hidden className="absolute top-2 bottom-2 left-[0.9375rem] w-px bg-white/12" />
        <span
          aria-hidden
          className="absolute top-2 left-[0.9375rem] hidden w-px bg-brand-300 transition-[height] duration-500 lg:block"
          style={{ height: `calc(${((active + 1) / n) * 100}% - 1rem)` }}
        />
        {steps.map((step, i) => (
          <Step key={step.title} index={i} step={step} active={active} onActive={setActive} />
        ))}
      </ol>
    </div>
  );
}

function Step({
  index,
  step,
  active,
  onActive,
}: {
  index: number;
  step: { title: string; body: string };
  active: number;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  const reached = index <= active;
  return (
    <li
      ref={ref}
      className={cn(
        "relative pb-12 pl-14 last:pb-0 lg:flex lg:min-h-[36vh] lg:flex-col lg:justify-center lg:pb-0 lg:transition-opacity lg:duration-500",
        index === active ? "lg:opacity-100" : "lg:opacity-45",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-0 left-0 grid size-[1.875rem] place-items-center rounded-full border font-mono text-[0.6875rem] font-medium lg:top-1/2 lg:-translate-y-1/2",
          reached ? "border-brand-300 bg-brand-300 text-ink-950" : "border-white/25 bg-ink-950 text-muted-foreground",
        )}
      >
        {pad(index + 1)}
      </span>
      <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.875rem)] leading-tight font-semibold tracking-[-0.02em] text-foreground">
        <span className="sr-only">{pad(index + 1)}. </span>
        {step.title}
      </h3>
      <p className="mt-2.5 max-w-[46ch] text-lede text-muted-foreground">{step.body}</p>
    </li>
  );
}
