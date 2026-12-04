"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Vertical text ticker: a one-line window (fixed height, overflow hidden) in which complete phrases
 * slide up and out. The window never changes size and each phrase is centred on its own line, so
 * nothing around it moves. popLayout takes the outgoing phrase out of flow while both animate.
 * Pauses while the tab is hidden; reduced motion shows the first phrase, static.
 * Decorative: pair it with an sr-only sentence and keep it inside an aria-hidden wrapper.
 */
export function TextTicker({
  phrases,
  interval = 2800,
  className,
}: {
  phrases: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || phrases.length < 2) return;
    let id = 0;
    const start = () => {
      window.clearInterval(id);
      id = window.setInterval(() => setIndex((i) => (i + 1) % phrases.length), interval);
    };
    // Hidden tab: stop; visible again: a full interval before the next change.
    const onVisibility = () => (document.hidden ? window.clearInterval(id) : start());
    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced, phrases.length, interval]);

  const phrase = reduced ? phrases[0] : phrases[index];

  return (
    <span className={cn("relative block h-[1.1em] overflow-hidden leading-[1.1]", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={phrase}
          className="block text-center whitespace-nowrap"
          initial={{ y: "100%", opacity: 0.4 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {phrase}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
