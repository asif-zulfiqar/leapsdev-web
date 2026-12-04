"use client";

import { Clock } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { createRef, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const how = home.howWeWork;

/** Line from the first step's marker to the last one: horizontal on desktop, vertical on mobile. */
type Track = { box: CSSProperties; vertical: boolean };

/** Four numbered steps on one line; a teal beam fills it as the section scrolls through. */
export function HowWeWork() {
  const listRef = useRef<HTMLDivElement>(null);
  const markerRefs = useMemo(() => how.steps.map(() => createRef<HTMLSpanElement>()), []);
  const [track, setTrack] = useState<Track | null>(null);
  const [reached, setReached] = useState(0);
  const reduced = usePrefersReducedMotion();
  const last = how.steps.length - 1;

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 80%", "end 55%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached(Math.floor(v * last + 0.02)));

  // Measure the marker centres (layout differs per breakpoint; fonts can shift it).
  useEffect(() => {
    const list = listRef.current;
    const first = markerRefs[0]?.current;
    const end = markerRefs[last]?.current;
    if (!list || !first || !end) return;
    const measure = () => {
      const o = list.getBoundingClientRect();
      const a = first.getBoundingClientRect();
      const b = end.getBoundingClientRect();
      const ax = a.left - o.left + a.width / 2;
      const ay = a.top - o.top + a.height / 2;
      const bx = b.left - o.left + b.width / 2;
      const by = b.top - o.top + b.height / 2;
      const vertical = Math.abs(by - ay) > Math.abs(bx - ax);
      setTrack({
        vertical,
        box: vertical
          ? { left: ax - 1, top: ay, width: 2, height: by - ay }
          : { left: ax, top: ay - 1, width: bx - ax, height: 2 },
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [markerRefs, last]);

  const titleId = `${how.id}-title`;
  if (how.steps.length === 0) return null;
  const done = reduced ? last : reached;

  return (
    <section id={how.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:85%_35%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={how.eyebrow} title={how.title} lede={how.lede} />

        <div ref={listRef} className="relative mt-14 sm:mt-16">
          {track ? (
            <div aria-hidden className="pointer-events-none absolute" style={track.box}>
              <div className="absolute inset-0 rounded-full bg-white/10" />
              <motion.div
                className={cn(
                  "absolute inset-0 rounded-full bg-linear-to-r from-brand-300 to-brand-600 shadow-[0_0_14px_var(--color-brand-600)]",
                  track.vertical ? "origin-top bg-linear-to-b" : "origin-left",
                )}
                style={reduced ? undefined : track.vertical ? { scaleY: scrollYProgress } : { scaleX: scrollYProgress }}
              />
            </div>
          ) : null}

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
          {how.steps.map((step, i) => {
            const on = i <= done;
            return (
              <li key={step.title} className="relative flex gap-5 lg:flex-col lg:gap-6">
                <span
                  ref={markerRefs[i]}
                  data-on={on}
                  className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border border-white/15 bg-ink-950 font-mono text-small font-medium text-muted-foreground transition-[color,border-color,box-shadow,background-color] duration-500 data-[on=true]:border-brand-300/70 data-[on=true]:bg-ink-800 data-[on=true]:text-brand-300 data-[on=true]:shadow-[0_0_32px_-4px_var(--color-brand-600)]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-2.5 lg:pt-0">
                  <h3 className="text-h3 text-foreground">{step.title}</h3>
                  <p className="mt-2 max-w-[34ch] text-small text-muted-foreground">{step.body}</p>
                </div>
              </li>
            );
          })}
          </ol>
        </div>

        <p className="mt-14 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/5 py-2 pr-5 pl-2 text-small text-foreground backdrop-blur-sm">
          <span className="grid size-8 place-items-center rounded-full bg-brand-600/20 text-brand-300">
            <Clock className="size-4" strokeWidth={1.75} />
          </span>
          {how.note}
        </p>
      </Container>
    </section>
  );
}
