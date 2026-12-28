"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import type { OnPremPage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type Stack = OnPremPage["stack"];

/**
 * "The stack you bring": a row per layer (WAI-ARIA tabs, arrow keys move), top of the stack first, and the
 * picked layer's options on a signal panel beside it.
 */
export function StackSwitcher({ s }: { s: Stack }) {
  const [active, setActive] = useState(3); // speech-to-text first: the layer most teams ask about
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const layer = s.layers[active]!;

  const move = (to: number) => {
    const n = (to + s.layers.length) % s.layers.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") move(active + 1);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") move(active - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(s.layers.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="mt-visual grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6">
      <div role="tablist" aria-label={s.title} aria-orientation="vertical" onKeyDown={onKey} className="flex flex-col gap-1.5">
        {s.layers.map((l, i) => {
          const on = i === active;
          return (
            <button
              key={l.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "flex flex-1 items-center rounded-card border px-6 py-4 text-left font-display text-h3 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:py-5",
                on ? "border-ink bg-ink text-linen" : "border-border bg-card text-foreground hover:border-foreground/40",
              )}
            >
              {l.name}
            </button>
          );
        })}
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${active}`}
        data-tone="dark"
        className="relative isolate flex min-h-[30rem] flex-col justify-between gap-14 overflow-hidden rounded-panel p-7 sm:p-10"
      >
        <AtmosphereBg image="aura-signal" fade="none" wash sizes="(min-width: 1024px) 650px, 100vw" />
        <div>
          <p className="text-body text-foreground">{s.pick}</p>
          <h3 className="mt-2 text-h2 text-foreground">{layer.name}</h3>
        </div>
        <ul className="flex flex-col">
          {layer.options.map((o) => (
            <li key={o.name} className="border-t border-white/25 py-5 last:pb-0">
              <h4 className="text-h3 text-foreground">{o.name}</h4>
              <p className="mt-1 text-body text-foreground">{o.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
