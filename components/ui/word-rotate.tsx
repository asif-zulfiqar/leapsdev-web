"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type MotionProps } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Magic UI word-rotate, adapted:
 * - renders spans (it sits inside the page's H1; the original rendered its own <h1>)
 * - first word is server-rendered without an entrance animation
 * - inline: the slot eases to each word's width, so a centred line re-centres smoothly
 *   instead of jumping (words are measured once fonts load)
 * - clips with overflow: clip, not hidden: Chrome drops background-clip:text (gradient words)
 *   inside an overflow:hidden inline-block that sits on its own line (mobile layout)
 * - reduced motion: no rotation, the first word stays
 * Screen readers should get the full sentence elsewhere; mark this aria-hidden.
 */
interface WordRotateProps {
  words: string[];
  duration?: number;
  motionProps?: MotionProps;
  className?: string;
  wrapperClassName?: string;
}

export function WordRotate({
  words,
  duration = 2600,
  motionProps = {
    initial: { opacity: 0, y: "60%" },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: "-60%" },
    transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] },
  },
  className,
  wrapperClassName,
}: WordRotateProps) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [widths, setWidths] = useState<number[] | null>(null);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), duration);
    return () => clearInterval(id);
  }, [words, duration, reduced]);

  // Measure every word (the hidden row resizes when the web font arrives or the viewport changes).
  useEffect(() => {
    const row = measureRef.current;
    if (!row) return;
    const measure = () =>
      setWidths(Array.from(row.children, (c) => Math.ceil((c as HTMLElement).getBoundingClientRect().width)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    return () => ro.disconnect();
  }, [words]);

  return (
    <span
      className={cn("relative inline-block overflow-clip pb-[0.1em] align-top whitespace-nowrap", wrapperClassName)}
      style={widths ? { width: widths[index], transition: "width 0.45s cubic-bezier(0.25, 1, 0.5, 1)" } : undefined}
    >
      <span ref={measureRef} aria-hidden className="pointer-events-none invisible absolute top-0 left-0 flex">
        {words.map((w) => (
          <span key={w} className={cn("inline-block", className)}>
            {w}
          </span>
        ))}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        {/* Styling goes on an inner span: Chrome can drop background-clip:text (gradient words)
            on the element that is itself promoted to a compositor layer by the animation. */}
        <motion.span key={words[index]} className="inline-block" {...motionProps}>
          <span className={cn("inline-block", className)}>{words[index]}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
