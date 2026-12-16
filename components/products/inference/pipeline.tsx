"use client";

import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import type { InferencePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type P = InferencePage["pipeline"];
const STEP = 1300;

/**
 * Your app → one API → six layers, in the order a voice turn runs them. A packet drops from the API
 * into each layer in turn while the diagram is on screen; under reduced motion it holds still and
 * every layer shows at rest. Wide screens fan out in a row, phones run down a rail.
 */
export function Pipeline({ p }: { p: P }) {
  const { ref, live, reduced } = useReveal<HTMLDivElement>(0.3);
  const [active, setActive] = useState(-1);
  const n = p.layers.length;

  useEffect(() => {
    if (reduced || !live) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % n), active < 0 ? 400 : STEP);
    return () => clearTimeout(id);
  }, [active, live, reduced, n]);

  return (
    <figure ref={ref}>
      <figcaption className="sr-only">{p.label}</figcaption>

      {/* Wide: a row */}
      <div aria-hidden className="hidden lg:block">
        <div className="flex flex-col items-center">
          <span className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-[12px] text-white/70">{p.app}</span>
          <span className="relative h-10 w-px bg-white/20">
            {!reduced && live ? <span className="absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-brand-300 animate-svc-run-y [animation-duration:1.3s]" /> : null}
          </span>
        </div>
        <div className="relative rounded-[10px] border border-brand-500/50 bg-brand-700/15 px-6 py-4 text-center">
          <span className="font-mono text-[13px] text-white">{p.api}</span>
          {/* the marker slides along the bar to the layer being called */}
          <span className="absolute inset-x-0 -bottom-px h-px bg-white/10" />
          <span
            className={cn("absolute -bottom-[3px] h-[5px] w-10 -translate-x-1/2 rounded-full bg-brand-300 transition-[left,opacity] duration-500 ease-out-quart", active < 0 && "opacity-0")}
            style={{ left: `${((Math.max(active, 0) + 0.5) / n) * 100}%` }}
          />
        </div>
        <ol className="grid grid-cols-6 gap-3">
          {p.layers.map((l, i) => (
            <li key={l.name} className="flex flex-col items-center [&>div]:flex-1">
              <span className="relative h-12 w-px bg-white/15">
                {i === active ? <span key={active} className="absolute left-1/2 size-2 -translate-x-1/2 rounded-full bg-brand-300 animate-svc-run-y [animation-duration:0.7s] [animation-fill-mode:forwards] [animation-iteration-count:1]" /> : null}
              </span>
              <Layer l={l} i={i} on={i === active} />
            </li>
          ))}
        </ol>
      </div>

      {/* Phones and tablets: a rail */}
      <div aria-hidden className="lg:hidden">
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-white/70">{p.app}</span>
          <span className="h-px w-6 bg-white/20" />
          <span className="rounded-[8px] border border-brand-500/50 bg-brand-700/15 px-3 py-1.5 font-mono text-[12px] text-white">{p.api}</span>
        </div>
        <ol className="relative mt-4 ml-[1.1rem] flex flex-col gap-3 border-l border-white/15 pl-5">
          {p.layers.map((l, i) => (
            <li key={l.name} className="relative">
              <span className={cn("absolute top-1/2 -left-[1.6rem] size-2.5 -translate-y-1/2 rounded-full border transition-colors duration-300", i === active ? "border-brand-300 bg-brand-300" : "border-white/30 bg-ink-950")} />
              <Layer l={l} i={i} on={i === active} />
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}

function Layer({ l, i, on }: { l: P["layers"][number]; i: number; on: boolean }) {
  return (
    <div className={cn("w-full rounded-[10px] border p-4 transition-colors duration-300", on ? "border-brand-300/70 bg-brand-700/20" : "border-white/12 bg-white/[0.02]")}>
      <p className="flex items-baseline justify-between gap-2">
        <span className="font-display text-[1.0625rem] font-bold tracking-[-0.01em] text-white">{l.name}</span>
        <span className={cn("font-mono text-[11px] transition-colors", on ? "text-brand-300" : "text-white/30")}>{String(i + 1).padStart(2, "0")}</span>
      </p>
      <p className="mt-2 text-[13px] leading-[1.5] text-white/60">{l.body}</p>
    </div>
  );
}
