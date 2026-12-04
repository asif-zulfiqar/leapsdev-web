"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

/**
 * A looping clock (ms) for small scripted mockups (chat thread, copilot answer).
 * Ticks only while the element is on screen. Server and first client paint use `startMs`,
 * so a mockup never hydrates empty. Reduced motion: `t` is Infinity, i.e. the finished frame.
 */
export function useLoopClock<T extends Element>(totalMs: number, { startMs = 0, tickMs = 80 } = {}) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = usePrefersReducedMotion();
  const [t, setT] = useState(startMs);

  useEffect(() => {
    if (reduced || !inView) return;
    const id = setInterval(() => setT((v) => (v + tickMs >= totalMs ? 0 : v + tickMs)), tickMs);
    return () => clearInterval(id);
  }, [reduced, inView, totalMs, tickMs]);

  return { ref, t: reduced ? Number.POSITIVE_INFINITY : t };
}
