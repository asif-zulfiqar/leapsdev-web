"use client";

import { useInView } from "@/hooks/use-in-view";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const { stack } = home;

/**
 * Sticky scroll: an isometric exploded stack of six plates (pure CSS 3D) stays pinned on the left;
 * as each layer's text crosses the middle of the viewport, its plate lifts and lights up teal.
 * Phones: the stack sits above a plain list, every plate lit. Reduced motion: no lift animation.
 */
export function Stack3D() {
  const [active, setActive] = useState(0);
  if (stack.layers.length === 0) return null;
  const titleId = `${stack.id}-title`;

  return (
    <section id={stack.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:25%_45%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={stack.eyebrow} title={stack.title} lede={stack.lede} />

        <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          {/* The stack: sticky on lg */}
          <div className="lg:sticky lg:top-24 lg:h-[calc(100svh-8rem)] lg:self-start">
            <IsoStack active={active} />
          </div>

          <ol className="flex flex-col lg:pt-4 lg:pb-[22vh]">
            {stack.layers.map((layer, i) => (
              <LayerText key={layer.id} index={i} active={i === active} onActive={setActive}>
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-control border transition-colors duration-300",
                      i === active ? "border-brand-300/60 bg-brand-600/25 text-brand-300" : "border-white/12 bg-white/5 text-muted-foreground",
                    )}
                  >
                    <Icon name={layer.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-small text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="mt-4 text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-foreground">{layer.name}</h3>
                <p className="mt-2 max-w-[44ch] text-body text-muted-foreground">{layer.body}</p>
                <ul aria-label={`${layer.name}: ${stack.columns.tech}`} className="mt-4 flex flex-wrap gap-1.5">
                  {layer.tech.map((t) => (
                    <li key={t} className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[12px] text-foreground/80">
                      {t}
                    </li>
                  ))}
                </ul>
              </LayerText>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/** A layer's text block; it is "active" while it crosses the middle band of the viewport. */
function LayerText({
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
  const inBand = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inBand) onActive(index);
  }, [inBand, index, onActive]);
  return (
    <li
      ref={ref}
      className={cn(
        "border-t border-white/10 py-10 transition-opacity duration-500 first:border-t-0 lg:py-14",
        active ? "opacity-100" : "lg:opacity-70",
      )}
    >
      {children}
    </li>
  );
}

/**
 * Six plates, rotated into an isometric view and spread along Z. Top of the pipeline at the top.
 * The active plate lifts and glows; the rest stay as quiet outlines.
 */
function IsoStack({ active }: { active: number }) {
  const count = stack.layers.length;
  return (
    <div aria-hidden className="grid h-[24rem] place-items-center [perspective:1600px] sm:h-[30rem] lg:h-full">
      <div className="relative size-[13rem] [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-45deg)] sm:size-[16rem] lg:size-[18rem]">
        {stack.layers.map((layer, i) => {
          const on = i === active;
          // index 0 (transport) on top
          const z = (count - 1 - i) * 46 - ((count - 1) * 46) / 2;
          return (
            <div
              key={layer.id}
              className={cn(
                "absolute inset-0 rounded-[1.1rem] border transition-[transform,background-color,border-color,box-shadow] duration-500 ease-out-quart",
                on
                  ? "border-brand-300/80 bg-brand-600/35 shadow-[0_0_60px_-6px_color-mix(in_oklab,var(--color-brand-600)_80%,transparent)]"
                  : "border-white/30 bg-ink-800/85",
              )}
              style={{ transform: `translateZ(${z + (on ? 26 : 0)}px)` }}
            >
              {/* plate grid texture */}
              <div className="absolute inset-3 rounded-[0.7rem] border border-white/[0.07] bg-[linear-gradient(var(--color-white)_1px,transparent_1px),linear-gradient(90deg,var(--color-white)_1px,transparent_1px)] bg-[size:22px_22px] opacity-[0.06]" />
              <span
                className={cn(
                  "absolute bottom-4 left-4 font-mono text-[13px] font-medium tracking-wide uppercase transition-colors duration-500",
                  on ? "text-foreground" : "text-foreground/75",
                )}
              >
                {layer.plate}
              </span>
              <span className={cn("absolute top-4 right-4 size-2 rounded-full transition-colors duration-500", on ? "bg-brand-300" : "bg-white/20")} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
