"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { useActiveRow } from "@/hooks/use-active-row";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const { stack } = home;

/**
 * Our stack (DESIGN-BRIEF §7.5): the six layers, from home.stack, on ink.
 * From lg, a stack of monochrome plates stays pinned while the list scrolls; the layer at the middle of
 * the screen fills its plate cobalt and lifts it. The section ends right after the last layer: the active
 * layer comes from scroll position, so the list needs no empty tail to reach the middle of the screen.
 * Below lg the plates are a static diagram above a plain vertical list.
 * Reduced motion: the same states, without the lift transition.
 */
export function OurStack() {
  const listRef = useRef<HTMLOListElement>(null);
  const active = useActiveRow(listRef);
  if (stack.layers.length === 0) return null;
  const titleId = `${stack.id}-title`;

  return (
    <section id={stack.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate">
      <Container className="pt-section pb-[clamp(3.5rem,6vw,5.5rem)]">
        <SectionHeading id={titleId} title={stack.title} lede={stack.lede} layout="split" />

        <div className="mt-12 grid grid-cols-1 lg:mt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 xl:gap-20">
          {/* The plates: a static diagram below lg, a pinned column from lg */}
          <div className="lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)] lg:max-h-[46rem] lg:self-start">
            <div className="lg:hidden">
              <Plates active={null} />
            </div>
            <div className="hidden h-full lg:block">
              <Plates active={active} />
            </div>
          </div>

          <ol ref={listRef} className="mt-6 flex flex-col lg:mt-0">
            {stack.layers.map((layer, i) => {
              const on = i === active;
              return (
                <li
                  key={layer.id}
                  aria-current={on ? "step" : undefined}
                  className="border-t border-graphite py-8 sm:py-10 lg:flex lg:min-h-[30svh] lg:items-center lg:py-10"
                >
                  <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[2.75rem_minmax(0,1fr)] sm:gap-x-5">
                    <span
                      className={cn(
                        "label-mono grid size-8 place-items-center rounded-[0.5rem] transition-colors duration-300 sm:size-9",
                        on ? "bg-highlight text-highlight-foreground" : "bg-carbon text-muted-foreground",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3
                        className={cn(
                          "font-display text-[1.75rem] leading-[1.05] font-semibold tracking-[-0.035em] transition-colors duration-500 sm:text-[2.25rem]",
                          on ? "text-foreground" : "text-foreground lg:text-muted-foreground",
                        )}
                      >
                        {layer.name}
                      </h3>
                      <p className="mt-3 max-w-[40ch] text-body text-muted-foreground">{layer.body}</p>
                      <ul aria-label={`${layer.name}: ${stack.columns.tech}`} className="mt-5 flex flex-wrap gap-1.5">
                        {layer.tech.map((t) => (
                          <li key={t}>
                            <Chip className={cn("transition-colors duration-300", on && "text-foreground")}>{t}</Chip>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ The plates */

type Label = { ax: number; ay: number; lx: number; ly: number };
/** Label chip height (px) and the minimum gap between two labels (px). */
const LABEL_H = 20;
const LABEL_GAP = 12;

/**
 * Six plates in an isometric view, transport on top, spread along Z. The active plate fills cobalt and
 * lifts; the others stay carbon with a graphite edge. Audio enters at the top and leaves as work in your
 * systems at the bottom (the content's in/out labels).
 *
 * Labels are flat, not on the plates: one per plate, in a column to the right, each joined to its own
 * plate's right corner by a leader line. Their positions come from the plates' measured corners (so they
 * follow every breakpoint and the lift animation), then are spread so two labels are never closer than
 * LABEL_GAP. `active` null: a static diagram with no plate selected.
 */
function Plates({ active }: { active: number | null }) {
  const count = stack.layers.length;
  const root = useRef<HTMLDivElement>(null);
  const plates = useRef<(HTMLDivElement | null)[]>([]);
  const [labels, setLabels] = useState<Label[] | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    let until = 0;
    const measure = () => {
      const base = el.getBoundingClientRect();
      if (base.width === 0) return;
      const anchors = plates.current.map((p) => {
        const r = p?.getBoundingClientRect();
        return r ? { x: r.right - base.left, y: r.top + r.height / 2 - base.top } : { x: 0, y: 0 };
      });
      // Spread top to bottom (transport is highest on screen), then shift the column back so it stays
      // centred on its anchors. A uniform shift keeps every gap.
      const order = anchors.map((a, i) => ({ ...a, i })).sort((a, b) => a.y - b.y);
      const step = LABEL_H + LABEL_GAP;
      const ys: number[] = [];
      order.forEach((a, k) => ys.push(k === 0 ? a.y : Math.max(a.y, ys[k - 1]! + step)));
      const shift = order.reduce((s, a, k) => s + (ys[k]! - a.y), 0) / order.length;
      const lx = Math.max(...anchors.map((a) => a.x)) + 28;
      const next: Label[] = new Array(anchors.length);
      order.forEach((a, k) => {
        next[a.i] = { ax: a.x, ay: a.y, lx, ly: ys[k]! - shift };
      });
      setLabels(next);
    };
    const loop = () => {
      measure();
      raf = performance.now() < until ? requestAnimationFrame(loop) : 0;
    };
    // Follow the lift transition (500 ms) and any resize.
    const kick = () => {
      until = performance.now() + 650;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    kick();
    const ro = new ResizeObserver(kick);
    ro.observe(el);
    void document.fonts?.ready.then(kick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [active]);

  return (
    <div
      ref={root}
      aria-hidden
      className="relative flex h-[20rem] items-center justify-center [--gap:32px] [--lift:8px] [--open:44px] [--plate:7.5rem] [perspective:1400px] sm:h-[24rem] sm:[--gap:38px] sm:[--plate:9.5rem] lg:h-full lg:[--gap:30px] lg:[--lift:18px] lg:[--open:120px] lg:[--plate:12.5rem] xl:[--plate:15.5rem]"
    >
      {/* The stack, with the in/out labels centred over it */}
      <div className="relative grid h-full w-[calc(var(--plate)*1.45)] shrink-0 place-items-center">
        <span className="label-mono absolute top-1 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-muted-foreground lg:top-[5%]">
          <ArrowDown className="size-3" />
          {stack.inLabel}
        </span>
        <span className="label-mono absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-muted-foreground lg:bottom-[5%]">
          {stack.outLabel}
          <ArrowDown className="size-3" />
        </span>

        <div className="relative size-(--plate) [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-45deg)]">
          {stack.layers.map((layer, i) => {
            const on = i === active;
            const above = active !== null && i < active; // plates above the active one lift away and turn translucent
            const k = (count - 1) / 2 - i; // transport (0) on top
            const shift = on ? "var(--lift)" : above ? "var(--open)" : "0px";
            const recenter = active !== null && active > 0 ? "var(--open) / 2" : "0px"; // keep the opened stack centred
            return (
              <div
                key={layer.id}
                ref={(el) => {
                  plates.current[i] = el;
                }}
                className={cn(
                  "absolute inset-0 rounded-[0.9rem] transition-[transform,background-color,box-shadow,opacity] duration-500 ease-out-quart lg:rounded-[1.1rem]",
                  on
                    ? "bg-highlight shadow-[0_30px_60px_-20px_color-mix(in_oklab,var(--color-cobalt)_55%,transparent)]"
                    : above
                      ? "bg-carbon/55 shadow-[inset_0_0_0_1px_var(--color-graphite)]"
                      : "bg-carbon shadow-[inset_0_0_0_1px_var(--color-graphite)]",
                )}
                style={{ transform: `translateZ(calc(${k} * var(--gap) + ${shift} - ${recenter}))` }}
              >
                {/* Fine grid: the plate reads as a surface, not a card */}
                <div
                  className={cn(
                    "absolute inset-[8%] rounded-[0.6rem] bg-[linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] bg-[size:20px_20px] transition-opacity duration-500",
                    on ? "text-on-cobalt opacity-[0.14]" : "text-linen opacity-[0.05]",
                  )}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Room for the label column */}
      <div className="w-[6.5rem] shrink-0 sm:w-[7.5rem]" />

      {/* Leader lines and labels, flat over the scene */}
      {labels ? (
        <>
          <svg className="pointer-events-none absolute inset-0 size-full overflow-visible">
            {labels.map((l, i) => (
              <polyline
                key={i}
                points={`${l.ax + 3},${l.ay} ${l.ax + 12},${l.ay} ${l.lx - 6},${l.ly}`}
                fill="none"
                strokeWidth={1}
                className={cn("transition-[stroke] duration-300", i === active ? "stroke-foreground" : "stroke-stone/40")}
              />
            ))}
          </svg>
          {labels.map((l, i) => (
            <span
              key={stack.layers[i]!.id}
              className={cn(
                "label-mono absolute flex h-5 -translate-y-1/2 items-center rounded-full px-2 whitespace-nowrap transition-colors duration-300",
                i === active ? "bg-highlight text-highlight-foreground" : "text-muted-foreground",
              )}
              style={{ left: l.lx, top: l.ly }}
            >
              {stack.layers[i]!.plate}
            </span>
          ))}
        </>
      ) : null}
    </div>
  );
}
