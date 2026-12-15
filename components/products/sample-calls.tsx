"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { SampleCall } from "@/content/types";
import { cn } from "@/lib/utils";
import { Transcript } from "./transcript";

/**
 * Tabbed sample calls: a tab per call type, the transcript of the selected one beside it. WAI-ARIA tabs:
 * arrow keys move between tabs (and select), Home/End jump to the ends. Vertical list on wide screens,
 * a row of pills on phones.
 */
export function SampleCalls({
  calls,
  label,
  speakers,
}: {
  calls: SampleCall[];
  label: string;
  speakers: { caller: string; agent: string };
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const current = calls[active];
  if (!current) return null;

  const move = (to: number) => {
    const n = (to + calls.length) % calls.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") move(active + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") move(active - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(calls.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-10">
      <div role="tablist" aria-orientation="vertical" onKeyDown={onKey} className="flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap lg:gap-0 lg:border-t lg:border-border">
        {calls.map((c, i) => {
          const selected = i === active;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${base}-tab-${c.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                "lg:rounded-none lg:border-0 lg:border-b lg:border-border lg:px-0 lg:py-6",
                selected ? "border-foreground bg-foreground text-background lg:bg-transparent lg:text-foreground" : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="flex items-center gap-3">
                <span aria-hidden className={cn("hidden h-8 w-1 rounded-full transition-colors lg:block", selected ? "bg-brand-600 dark:bg-brand-300" : "bg-transparent")} />
                <span>
                  <span className="block text-small font-semibold lg:font-display lg:text-[1.6rem] lg:leading-tight lg:font-bold lg:tracking-[-0.02em]">{c.label}</span>
                  <span className="mt-1 hidden text-small text-muted-foreground lg:block">{c.context}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${current.id}`} tabIndex={0} className="rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
        <Transcript key={current.id} call={current} label={label} speakers={speakers} />
      </div>
    </div>
  );
}
