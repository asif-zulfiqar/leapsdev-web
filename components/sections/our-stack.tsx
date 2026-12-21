"use client";

import { ArrowDown } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { useInView } from "@/hooks/use-in-view";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const { stack } = home;

/**
 * Our stack (DESIGN-BRIEF §7.5, type per REDESIGN-V2 §2): the six layers, from home.stack, as a sticky
 * scroll story on ink.
 * A stack of monochrome plates stays pinned while the list scrolls; the layer crossing the middle of the
 * screen fills its plate cobalt and lifts it. On phones the stack pins as a short band above the list.
 * The last layer is shorter than the others, so the section ends right after it.
 * Reduced motion: the same states, without the lift transition.
 */
export function OurStack() {
  const [active, setActive] = useState(0);
  const onActive = useCallback((i: number) => setActive(i), []);
  if (stack.layers.length === 0) return null;
  const titleId = `${stack.id}-title`;

  return (
    <section id={stack.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate">
      <Container className="pt-section pb-16 lg:pb-24">
        <SectionHeading id={titleId} eyebrow={stack.eyebrow} title={stack.title} lede={stack.lede} layout="split" />

        <div className="mt-14 grid grid-cols-1 lg:mt-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          {/* The plates: a pinned band on phones, a pinned column from lg */}
          <div className="sticky top-16 z-10 -mx-gutter bg-background/95 px-gutter pb-2 backdrop-blur-sm lg:top-28 lg:mx-0 lg:h-[calc(100svh-9rem)] lg:self-start lg:bg-transparent lg:px-0 lg:pb-0 lg:backdrop-blur-none">
            <Plates active={active} />
          </div>

          <ol className="flex flex-col">
            {stack.layers.map((layer, i) => (
              <Layer key={layer.id} index={i} active={i === active} onActive={onActive}>
                <h3 className="font-display text-[1.75rem] leading-[1.05] font-medium tracking-[-0.025em] transition-colors duration-500 sm:text-[2.25rem]">
                  {layer.name}
                </h3>
                <p className="mt-3 max-w-[40ch] text-body text-muted-foreground">{layer.body}</p>
                <ul aria-label={`${layer.name}: ${stack.columns.tech}`} className="mt-5 flex flex-wrap gap-1.5">
                  {layer.tech.map((t) => (
                    <li key={t}>
                      <Chip className={cn("transition-colors duration-300", i === active && "text-foreground")}>{t}</Chip>
                    </li>
                  ))}
                </ul>
              </Layer>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/** One layer of the list. It becomes active while it crosses the middle band of the viewport. */
function Layer({
  index,
  active,
  onActive,
  children,
}: {
  index: number;
  active: boolean;
  onActive: (i: number) => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inBand = useInView(ref, { margin: "-48% 0px -48% 0px" });
  useEffect(() => {
    if (inBand) onActive(index);
  }, [inBand, index, onActive]);
  return (
    <li
      ref={ref}
      aria-current={active ? "step" : undefined}
      className={cn(
        "border-t border-graphite py-10 transition-opacity duration-500 sm:py-12 last:pb-0 sm:last:pb-0 lg:flex lg:min-h-[40svh] lg:flex-col lg:justify-center lg:py-16 lg:last:min-h-[34svh] lg:last:py-12",
        active ? "[&_h3]:text-foreground" : "[&_h3]:text-muted-foreground",
      )}
    >
      {children}
    </li>
  );
}

/**
 * Six plates in an isometric view, transport on top, spread along Z. The active plate fills cobalt and
 * lifts; the others stay dark glass with a lit edge. Only the active plate carries its name: the plates
 * sit closer together than a line of text, so more names would cut into each other. Audio enters at the top and leaves as work in your
 * systems at the bottom (the content's in/out labels).
 */
function Plates({ active }: { active: number }) {
  const count = stack.layers.length;
  return (
    <div
      aria-hidden
      className="relative grid h-[16.5rem] place-items-center [--gap:13px] [--lift:8px] [--open:44px] [--plate:7rem] [perspective:1400px] sm:h-[21.5rem] sm:[--gap:20px] sm:[--open:64px] sm:[--plate:9.5rem] lg:h-full lg:[--gap:30px] lg:[--lift:18px] lg:[--open:132px] lg:[--plate:16rem] xl:[--plate:18rem]"
    >
      <span className="absolute text-small top-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-muted-foreground lg:top-[6%]">
        <ArrowDown className="size-3" />
        {stack.inLabel}
      </span>
      <span className="absolute text-small bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-muted-foreground lg:bottom-[6%]">
        {stack.outLabel}
        <ArrowDown className="size-3" />
      </span>

      <div className="relative size-(--plate) [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-45deg)]">
        {stack.layers.map((layer, i) => {
          const on = i === active;
          const above = i < active; // plates above the active one lift away and turn translucent
          const k = (count - 1) / 2 - i; // transport (0) on top
          const shift = on ? "var(--lift)" : above ? "var(--open)" : "0px";
          const recenter = active > 0 ? "var(--open) / 2" : "0px"; // keep the opened stack centred
          return (
            <div
              key={layer.id}
              className={cn(
                "absolute inset-0 rounded-[0.9rem] transition-[transform,background-color,box-shadow,opacity] duration-500 ease-out-quart lg:rounded-[1.1rem]",
                on
                  ? "bg-highlight shadow-[0_30px_60px_-20px_color-mix(in_oklab,var(--color-cobalt)_55%,transparent)]"
                  : above
                    ? "bg-[color-mix(in_oklab,var(--color-linen)_5%,transparent)] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-linen)_20%,transparent)]"
                    : "bg-[color-mix(in_oklab,var(--color-linen)_9%,var(--color-ink))] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-linen)_24%,transparent)]",
              )}
              style={{ transform: `translateZ(calc(${k} * var(--gap) + ${shift} - ${recenter}))` }}
            >
              {/* Fine grid: the plate reads as a surface, not a card */}
              <div
                className={cn(
                  "absolute inset-[8%] rounded-[0.6rem] bg-[linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] bg-[size:20px_20px] transition-opacity duration-500",
                  on ? "text-on-cobalt opacity-[0.14]" : "text-linen opacity-[0.08]",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-[9%] left-[9%] text-[11px] font-medium text-on-cobalt transition-opacity duration-300 sm:text-[13px] lg:text-[17px]",
                  on ? "opacity-100" : "opacity-0",
                )}
              >
                {layer.plate}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
