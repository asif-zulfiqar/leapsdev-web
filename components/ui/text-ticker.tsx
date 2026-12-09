"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Vertical text ticker: a one-line window in which complete phrases slide up and out.
 * - The phrase has its own line-height (1.2); the window adds 0.12em of padding above (exactly what a
 *   -110% exit needs to clear the top edge) and 0.16em below, so descenders are never cut at rest.
 * - Phrases travel ±110% of their own height: the outgoing one fully leaves the window.
 * - overflow: clip keeps every frame inside the window. The mask fades only inside the padding, so
 *   the slide fades in and out at the edges while a phrase at rest is never faded.
 * - The window never changes size and each phrase is centred, so nothing around it moves.
 *   popLayout takes the outgoing phrase out of flow while both animate.
 * - The window is one line by default; set --ticker-lines (and --ticker-ws: normal) on a parent for a
 *   taller window in which long phrases wrap (balanced), e.g. two lines on phones.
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
    <span
      className={cn(
        // Line 1.1em, no top padding (sits as close to line 1 as a normal H1 line), 0.16em below for
        // descenders. ±110% travel takes the outgoing phrase, descenders included, fully out of view.
        "relative block h-[calc(var(--ticker-lines,1)*1.1em+0.16em)] overflow-clip pb-[0.16em] leading-[1.1]",
        "[mask-image:linear-gradient(to_bottom,transparent,black_0.06em,black_calc(100%-0.12em),transparent)]",
        className,
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={phrase}
          className="block text-center text-balance [white-space:var(--ticker-ws,nowrap)]"
          initial={{ y: "110%", opacity: 0.4 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-110%", opacity: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {phrase}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
