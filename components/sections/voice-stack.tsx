"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo-mark";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const stack = home.stack;
const STEP_MS = 1400; // one layer per step, matched to the packet animation

/**
 * The voice pipeline as a stack of layers, audio in at the top, action at the bottom. A packet
 * travels down the spine and lights each layer as it passes; a bracket on the right says one
 * team engineers all of it. Reduced motion: every layer lit, no packet.
 */
export function VoiceStack() {
  const { ref, live, reduced } = useReveal<HTMLDivElement>(0.3);
  const [active, setActive] = useState(0);
  const count = stack.layers.length;
  const running = live && !reduced;

  useEffect(() => {
    if (!running) return;
    // One extra beat on the last layer before starting again from the top.
    const id = window.setInterval(() => setActive((a) => (a + 1) % (count + 1)), STEP_MS);
    return () => window.clearInterval(id);
  }, [running, count]);

  if (count === 0) return null;
  const titleId = `${stack.id}-title`;
  const lit = (i: number) => reduced || i <= active;

  return (
    <section id={stack.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:50%_55%]" />
      <Container className="pb-section">
        <SectionHeading id={titleId} eyebrow={stack.eyebrow} title={stack.title} lede={stack.lede} align="center" />

        <MagicCard className="glass-surface mx-auto mt-12 max-w-5xl rounded-frame sm:mt-16" gradientSize={360}>
          <div ref={ref} className="px-4 py-6 sm:px-8 sm:py-9 lg:grid lg:grid-cols-[minmax(0,1fr)_4.5rem] lg:gap-4 lg:pr-4">
            <div>
              <EndLabel>{stack.inLabel}</EndLabel>

              <ol className="mt-4 flex flex-col">
                {stack.layers.map((layer, i) => {
                  const last = i === count - 1;
                  const current = !reduced && i === active;
                  return (
                    <li key={layer.id} className={cn("relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 sm:gap-x-5", !last && "pb-3")}>
                      {/* Spine segment to the next layer, with the packet travelling down it */}
                      {!last ? (
                        <span aria-hidden className="absolute top-10 -bottom-1.5 left-[17px] w-[2px] rounded-full bg-white/10">
                          <span
                            className={cn(
                              "absolute inset-0 origin-top rounded-full bg-brand-300/70 transition-transform duration-500",
                              lit(i + 1) ? "scale-y-100" : "scale-y-0",
                            )}
                          />
                          {current ? (
                            <span key={active} className="absolute inset-0 animate-packet-y">
                              <span className="absolute top-0 left-1/2 h-5 w-[4px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-b from-transparent via-brand-300 to-transparent shadow-[0_0_12px_var(--color-brand-300)]" />
                            </span>
                          ) : null}
                        </span>
                      ) : null}

                      <span
                        aria-hidden
                        className={cn(
                          "relative z-10 mt-1.5 grid size-9 place-items-center rounded-full border transition-[background-color,border-color,color,box-shadow] duration-500",
                          current
                            ? "border-brand-300 bg-brand-600/35 text-foreground shadow-[0_0_26px_-4px_var(--color-brand-600)]"
                            : lit(i)
                              ? "border-brand-300/60 bg-ink-950 text-brand-300"
                              : "border-white/15 bg-ink-950 text-muted-foreground",
                        )}
                      >
                        <Icon name={layer.icon} className="size-[18px]" />
                      </span>

                      <div
                        className={cn(
                          "grid grid-cols-1 gap-x-8 gap-y-1.5 rounded-control border px-4 py-3.5 transition-[background-color,border-color] duration-500 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:items-center sm:px-5",
                          current ? "border-brand-300/40 bg-brand-600/[0.09]" : "border-white/[0.07] bg-white/[0.02]",
                        )}
                      >
                        <div className="flex flex-col gap-2">
                          <h3 className="text-body font-semibold text-foreground">{layer.name}</h3>
                          <ul className="flex flex-wrap gap-1.5" aria-label={`${layer.name}: ${stack.columns.tech}`}>
                            {layer.tech.map((t) => (
                              <li
                                key={t}
                                className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <p className="text-small text-muted-foreground">{layer.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <EndLabel className="mt-4">{stack.outLabel}</EndLabel>

              {/* Phones / tablets: the bracket becomes a closing line */}
              <p className="mt-6 flex items-center justify-center gap-2.5 border-t border-white/10 pt-5 font-mono text-[11px] tracking-wide text-brand-300 uppercase lg:hidden">
                <LogoMark className="size-4" />
                {stack.bracket}
              </p>
            </div>

            {/* lg: one bracket spanning every layer */}
            <div aria-hidden className="relative hidden lg:block">
              <span className="absolute top-14 bottom-14 left-0 w-3 rounded-r-lg border-y-2 border-r-2 border-brand-300/45" />
              <span className="absolute top-1/2 left-1.5 h-px w-4 bg-brand-300/45" />
              <span className="absolute top-1/2 left-6 flex -translate-y-1/2 flex-col items-center gap-3">
                <LogoMark className="size-5 text-brand-300" />
                <span className="font-mono text-[11px] tracking-[0.14em] whitespace-nowrap text-brand-300 uppercase [writing-mode:vertical-rl]">
                  {stack.bracket}
                </span>
              </span>
            </div>
          </div>
        </MagicCard>
      </Container>
    </section>
  );
}

function EndLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2.5 pl-[3px] font-mono text-[11px] tracking-wide text-muted-foreground uppercase", className)}>
      <span className="grid size-[30px] place-items-center rounded-full border border-dashed border-white/20">
        <ArrowDown className="size-3.5" />
      </span>
      {children}
    </p>
  );
}
