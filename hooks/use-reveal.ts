"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "./use-in-view";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

/**
 * For small visuals that animate once when they come into view.
 * - play: true once the element has been in view (stays true); true at once under reduced
 *   motion, where visuals render their final state without animating
 * - live: true only while in view, for subtle loops that should pause off-screen
 * - reduced: prefers-reduced-motion (hydration-safe)
 */
export function useReveal<T extends Element>(amount = 0.5) {
  const ref = useRef<T>(null);
  const reduced = usePrefersReducedMotion();
  const seen = useInView(ref, { once: true, amount });
  const live = useInView(ref, { amount: 0 });
  return { ref, play: seen || reduced, live, reduced };
}

/** Counts 0 → total, one step every `every` ms once `play` is true; jumps to total when reduced. */
export function useSequence(play: boolean, reduced: boolean, total: number, every = 550, startDelay = 350) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!play || reduced || n >= total) return;
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? startDelay : every);
    return () => clearTimeout(t);
  }, [play, reduced, n, total, every, startDelay]);
  return reduced ? total : n;
}
