"use client";

import { Check, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Connect } from "@/components/mockups/how-visuals";
import { Waveform } from "@/components/mockups/waveform";
import type { ProductMockup } from "@/content/types";
import { useReveal, useSequence } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Mini mockup per product. Sample UI only; final static state under reduced motion. */
export function ProductVisual({ mockup }: { mockup: ProductMockup }) {
  switch (mockup.kind) {
    case "opsode":
      return <Opsode m={mockup} />;
    case "inference":
      return <Connect v={{ kind: "connect", center: mockup.endpoint, tools: mockup.models }} />;
    case "models":
      return <Models m={mockup} />;
  }
}

/* Opsode: provider slots connect one by one; builder/API and cloud/on-prem toggles alternate */
function Opsode({ m }: { m: Extract<ProductMockup, { kind: "opsode" }> }) {
  const { ref, play, live, reduced } = useReveal<HTMLDivElement>(0.5);
  const connected = useSequence(play, reduced, m.providers.length, 420, 500);
  const tick = useAlternate(live && !reduced && connected >= m.providers.length, 2600);

  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-4">
      <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{m.title}</p>
      <ul className="flex flex-col gap-2">
        {m.providers.map((p, i) => {
          const on = i < connected;
          return (
            <li
              key={p.layer}
              className={cn(
                "flex items-center gap-3 rounded-control border bg-white/[0.03] px-3 py-2 transition-colors duration-500",
                on ? "border-brand-300/30" : "border-white/10",
              )}
            >
              <span className="min-w-0 text-[12px] leading-snug font-medium text-foreground sm:text-mock">{p.layer}</span>
              <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-[0.5rem] border border-white/12 bg-ink-800 py-1 pr-1 pl-2 text-[11px] whitespace-nowrap text-muted-foreground sm:gap-1.5 sm:pr-1.5 sm:pl-2.5 sm:text-[12px]">
                {p.value}
                <ChevronDown className="size-3.5" />
              </span>
              <span
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-full bg-brand-600 text-ink-950 transition-[opacity,scale] duration-300",
                  on ? "scale-100 opacity-100" : "scale-50 opacity-0",
                )}
              >
                <Check className="size-3" strokeWidth={3.5} />
              </span>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-2.5">
        <Segmented options={m.modes} active={tick % m.modes.length} reduced={reduced} />
        <Segmented options={m.deploy} active={(tick + 1) % m.deploy.length} reduced={reduced} />
      </div>
    </div>
  );
}

function Segmented({ options, active, reduced }: { options: string[]; active: number; reduced: boolean }) {
  return (
    <span className="relative inline-flex rounded-full border border-white/12 bg-ink-800 p-0.5">
      {options.map((o, i) => (
        <span key={o} className="relative px-3 py-1 text-[12px] font-medium whitespace-nowrap">
          {i === active ? (
            <motion.span
              layoutId={`seg-${options.join("-")}`}
              className="absolute inset-0 rounded-full bg-brand-600/30 ring-1 ring-brand-300/50"
              transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
            />
          ) : null}
          <span className={cn("relative transition-colors duration-300", i === active ? "text-foreground" : "text-muted-foreground")}>
            {o}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Counts up every `every` ms while `on` (pauses otherwise). */
function useAlternate(on: boolean, every: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = window.setInterval(() => setN((v) => v + 1), every);
    return () => window.clearInterval(id);
  }, [on, every]);
  return n;
}

/* Models: a live voice waveform over the model families ------------------------------- */
function Models({ m }: { m: Extract<ProductMockup, { kind: "models" }> }) {
  return (
    <div aria-hidden className="flex flex-col gap-4">
      {/* Always "speaking" (a cheap CSS loop); reduced motion leaves a still waveform, never a flat line. */}
      <Waveform speaker="agent" bars={40} className="h-12" />
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {m.models.map((model) => (
          <li
            key={model.name}
            className="flex items-center justify-between gap-3 rounded-control border border-white/10 bg-white/[0.03] px-3 py-2.5"
          >
            <span className="text-mock font-medium text-foreground">{model.name}</span>
            <span className="rounded-full border border-white/15 bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              {model.tag}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
