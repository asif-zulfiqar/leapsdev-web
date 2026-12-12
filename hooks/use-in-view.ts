"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Native IntersectionObserver hook (replaces Motion's useInView, so pages don't ship Motion).
 * - margin: rootMargin, e.g. "-45% 0px -45% 0px" for "crossing the middle band of the viewport"
 * - amount: share of the element that must be visible (0–1)
 * - once: stay true after the first time it comes into view
 */
export function useInView(
  ref: RefObject<Element | null>,
  { margin = "0px", amount = 0, once = false }: { margin?: string; amount?: number; once?: boolean } = {},
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry?.isIntersecting ?? false;
        setInView(visible);
        if (visible && once) io.disconnect();
      },
      { rootMargin: margin, threshold: amount },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, amount, once]);

  return inView;
}
