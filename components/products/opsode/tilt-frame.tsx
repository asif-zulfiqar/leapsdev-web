"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Holds the hero's product frame at a slight backward tilt that flattens as the page scrolls
 * (fully flat after ~60% of a viewport). Flat from the start under reduced motion.
 */
export function TiltFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.style.transform = "none";
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.6)));
      el.style.transform = `rotateX(${(1 - p) * 14}deg) scale(${0.95 + p * 0.05})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div className="[perspective:1800px]">
      <div ref={ref} className="origin-[50%_0%] [transform:rotateX(14deg)_scale(0.95)] will-change-transform motion-reduce:[transform:none]">
        {children}
      </div>
    </div>
  );
}
