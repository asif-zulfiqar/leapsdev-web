"use client";

import { Clock } from "lucide-react";
import { motion, useInView, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HowVisual } from "@/components/mockups/how-visuals";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { KeepHyphenated } from "@/components/ui/keep-hyphenated";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const how = home.howWeWork;
const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Scroll-driven story. lg+: the left column is sticky (heading, a 01–04 rail whose teal beam fills
 * with scroll, the 48-hour note); the panels on the right light up (full opacity + border beam) as
 * they cross the middle of the viewport, the others dim. Below lg: no sticky, the rail runs down the
 * left edge of the stacked panels. Normal scrolling throughout (no scroll-jacking).
 */
export function HowWeWork() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start center", "end center"] });
  const fill = reduced ? undefined : { scaleY: scrollYProgress };

  if (how.steps.length === 0) return null;
  const titleId = `${how.id}-title`;

  return (
    <section id={how.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:15%_35%]" />
      <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        {/* Left: sticky on lg */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id={titleId} eyebrow={how.eyebrow} title={how.title} lede={how.lede} />

          {/* Rail (lg): 01–04 with the step names; the beam fills as the panels scroll past */}
          <div aria-hidden className="relative mt-10 hidden lg:block">
            <div className="absolute top-[18px] bottom-[18px] left-[17px] w-[2px] rounded-full bg-white/10">
              <motion.div
                className="absolute inset-0 origin-top rounded-full bg-linear-to-b from-brand-300 to-brand-600 shadow-[0_0_12px_var(--color-brand-600)]"
                style={fill}
              />
            </div>
            <ol className="relative flex flex-col gap-5">
              {how.steps.map((s, i) => (
                <li key={s.title} className="flex items-center gap-4">
                  <RailDot index={i} active={active} />
                  <span
                    className={cn(
                      "text-small font-medium transition-colors duration-300",
                      i === active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    <KeepHyphenated text={s.title} />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <Note className="mt-10 hidden lg:inline-flex" />
        </div>

        {/* Right (lg) / stacked (mobile, with the rail on the left edge) */}
        <div className="relative">
          <div aria-hidden className="absolute top-6 bottom-6 left-[17px] w-[2px] rounded-full bg-white/10 lg:hidden">
            <motion.div
              className="absolute inset-0 origin-top rounded-full bg-linear-to-b from-brand-300 to-brand-600 shadow-[0_0_12px_var(--color-brand-600)]"
              style={fill}
            />
          </div>
          <ol ref={listRef} className="flex flex-col gap-6 pl-14 lg:gap-8 lg:pl-0">
            {how.steps.map((s, i) => (
              <StepPanel
                key={s.title}
                index={i}
                active={i === active}
                onActive={setActive}
                marker={<RailDot index={i} active={active} />}
              >
                <span className="font-mono text-small font-medium text-brand-300">{num(i)}</span>
                <h3 className="mt-2 text-h3 text-foreground">
                  <KeepHyphenated text={s.title} />
                </h3>
                <p className="mt-2 max-w-[46ch] text-small text-muted-foreground">{s.body}</p>
                <div className="mt-6 rounded-control border border-white/[0.07] bg-ink-950/45 p-4 sm:p-5">
                  <HowVisual visual={s.visual} />
                </div>
              </StepPanel>
            ))}
          </ol>
          <Note className="mt-8 lg:hidden" />
        </div>
      </Container>
    </section>
  );
}

function RailDot({ index, active }: { index: number; active: number }) {
  const on = index <= active;
  return (
    <span
      className={cn(
        "relative z-10 grid size-9 shrink-0 place-items-center rounded-full border font-mono text-[12px] font-medium transition-[background-color,border-color,color,box-shadow] duration-300",
        index === active
          ? "border-brand-300 bg-brand-600/30 text-foreground shadow-[0_0_24px_-4px_var(--color-brand-600)]"
          : on
            ? "border-brand-300/60 bg-ink-950 text-brand-300"
            : "border-white/15 bg-ink-950 text-muted-foreground",
      )}
    >
      {num(index)}
    </span>
  );
}

/** A step is "active" while it crosses the middle band of the viewport. */
function StepPanel({
  index,
  active,
  onActive,
  marker,
  children,
}: {
  index: number;
  active: boolean;
  onActive: (i: number) => void;
  /** Mobile: the step's dot on the left-edge rail (outside the card, which clips). */
  marker: React.ReactNode;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inBand = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inBand) onActive(index);
  }, [inBand, index, onActive]);

  return (
    <li ref={ref} className={cn("relative rounded-frame transition-opacity duration-500", active ? "opacity-100" : "opacity-50")}>
      <MagicCard className="glass-surface rounded-frame" gradientSize={300}>
        <div className="relative p-6 sm:p-8">{children}</div>
      </MagicCard>
      {active ? <BorderBeam size={200} duration={8} borderWidth={1.5} /> : null}
      <span aria-hidden className="absolute top-6 -left-14 lg:hidden">
        {marker}
      </span>
    </li>
  );
}

function Note({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 py-2 pr-5 pl-2 text-small text-foreground backdrop-blur-sm sm:rounded-full",
        className,
      )}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-600/20 text-brand-300">
        <Clock className="size-4" strokeWidth={1.75} />
      </span>
      {how.note}
    </p>
  );
}
