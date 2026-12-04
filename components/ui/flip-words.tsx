"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.25, 1, 0.5, 1] as const;

/**
 * Aceternity flip-words, adapted:
 * - fixed width: every word is stacked invisibly in the same grid cell, so the slot is always as wide
 *   as the longest phrase and the line around it never shifts
 * - one calm transition per word (fade + slight blur + 8px move, ~400ms ease-out) instead of the
 *   original letter-by-letter spring and 2x-scale exit
 * - solid colour only: no background-clip text (Chrome drops it on animated layers → flicker)
 * - reduced motion: the first word, static (hydration-safe: server and first paint match)
 * Decorative: put the full sentence in an sr-only span and mark the visual line aria-hidden.
 */
export function FlipWords({
  words,
  duration = 2500,
  className,
  wordClassName,
}: {
  words: string[];
  duration?: number;
  /** The slot (an inline-grid). */
  className?: string;
  /** The visible word (alignment inside the slot, colour). */
  wordClassName?: string;
}) {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), duration);
    return () => window.clearInterval(id);
  }, [reduced, words.length, duration]);

  const word = reduced ? words[0] : words[index];

  return (
    <span className={cn("inline-grid whitespace-nowrap", className)}>
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible [grid-area:1/1]">
          {w}
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          className={cn("[grid-area:1/1]", wordClassName)}
          initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.4, ease: EASE_OUT } }}
          exit={{ opacity: 0, y: -8, filter: "blur(6px)", transition: { duration: 0.22, ease: "easeIn" } }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
