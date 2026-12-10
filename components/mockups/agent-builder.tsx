"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import type { BuilderMockup } from "@/content/types";
import { useReveal, useSequence } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

/**
 * Opsode's agent builder (sample UI, the homepage's only product mockup): provider slots connect one
 * by one, then the builder/API and cloud/on-prem toggles alternate. Final static state under reduced motion.
 */
export function AgentBuilder({ m }: { m: BuilderMockup }) {
  const { ref, play, live, reduced } = useReveal<HTMLDivElement>(0.4);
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
                "flex items-center gap-3 rounded-control border bg-white/[0.03] px-3 py-2.5 transition-colors duration-500",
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
        <Segmented options={m.modes} active={tick % m.modes.length} />
        <Segmented options={m.deploy} active={(tick + 1) % m.deploy.length} />
      </div>
    </div>
  );
}

/** Two-option toggle; the selected pill cross-fades (CSS only). */
function Segmented({ options, active }: { options: string[]; active: number }) {
  return (
    <span className="relative inline-flex rounded-full border border-white/12 bg-ink-800 p-0.5">
      {options.map((o, i) => (
        <span
          key={o}
          className={cn(
            "rounded-full px-3 py-1 text-[12px] font-medium whitespace-nowrap ring-1 transition-[background-color,color,box-shadow] duration-500",
            i === active ? "bg-brand-600/30 text-foreground ring-brand-300/50" : "text-muted-foreground ring-transparent",
          )}
        >
          {o}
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
