"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { OnPremPage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";
import { IsoMini } from "./iso-stack";

type Stack = OnPremPage["stack"];

/**
 * "The stack you bring": a row per layer (WAI-ARIA tabs, arrow keys move). The selected layer lights
 * up in the drawing and its options appear beside it.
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
    <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
      <div role="tablist" aria-orientation="vertical" onKeyDown={onKey} className="flex flex-col border-t border-ink-950">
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
                "group flex items-center gap-5 border-b border-border py-4 text-left transition-colors sm:py-5",
                on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className={cn("w-7 font-mono text-[12px]", on ? "text-brand-700" : "text-muted-foreground")}>L{s.layers.length - i}</span>
              <span className={cn("flex-1 font-display text-[1.375rem] leading-tight font-bold tracking-[-0.02em] sm:text-[1.625rem]", !on && "font-medium")}>{l.name}</span>
              <span aria-hidden className={cn("h-px w-8 transition-all", on ? "w-12 bg-brand-600" : "bg-border group-hover:bg-ink-500")} />
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="grid grid-cols-1 items-center gap-8 rounded-[1.25rem] border border-border bg-white p-6 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] sm:p-8">
        <div className="flex justify-center">
          <IsoMini layers={s.layers.map((l) => l.name)} active={active} />
        </div>
        <div>
          <p className="text-[13px] font-medium text-muted-foreground">{s.pick}</p>
          <h3 className="mt-1 text-[1.75rem] leading-tight font-bold tracking-[-0.025em] text-foreground">{layer.name}</h3>
          <ul className="mt-5 flex flex-col gap-3">
            {layer.options.map((o, i) => (
              <li key={o.name} className="flex gap-3.5 rounded-xl border border-border p-4">
                <span aria-hidden className={cn("mt-1 grid size-4 shrink-0 place-items-center rounded-full border", i === 0 ? "border-brand-600" : "border-ink-500/40")}>
                  {i === 0 ? <span className="size-2 rounded-full bg-brand-600" /> : null}
                </span>
                <span>
                  <span className="block text-small font-semibold text-foreground">{o.name}</span>
                  <span className="mt-0.5 block text-[14px] text-muted-foreground">{o.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
