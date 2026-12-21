"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/** REDESIGN-V2 §2: product shots drift at most 40px over their pass through the viewport. */
const MAX_PARALLAX = 40;

type ProductShotProps = {
  /** A raw app screen from /images/product (3200×1760), or a composed *-shot (3200×1500). */
  src: string;
  /** What the screen shows, for people who can't see it. */
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  /** Only for a shot that is the page's LCP: everything else lazy-loads. */
  priority?: boolean;
  /** Load at once without the LCP fetch priority: for a shot that peeks above the fold. */
  eager?: boolean;
  /** Total vertical drift in px while the shot crosses the viewport (0–40). Off under reduced motion. */
  parallax?: number;
  /**
   * frame (default): the raw screen in a 16px frame with a 1px #1E1E20 hairline and one soft shadow.
   * Pass false for the composed *-shot images, which carry their own background: they keep the 20px card
   * radius and the soft shadow, without the hairline.
   */
  frame?: boolean;
  /**
   * Below sm, show part of the screen larger instead of the whole thing tiny. true: the left part at 190%,
   * in a 5:4 window. Or pick the part, in a square window: x is the share of the screen hidden on the left
   * (%), zoom its width (%; from 182 a raw screen fills the square).
   */
  crop?: boolean | { x: number; zoom: number };
  className?: string;
};

/**
 * A real product screen, shown as an image: never rebuilt in JSX, never captioned "sample" (the footer
 * covers it). The frame is the only chrome.
 */
export function ProductShot({
  src,
  alt,
  width,
  height,
  sizes = "(min-width: 1488px) 1360px, 100vw",
  priority = false,
  eager = false,
  parallax = 0,
  frame = true,
  crop = false,
  className,
}: ProductShotProps) {
  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const part = typeof crop === "object" ? crop : { x: 0, zoom: 190 };
  const travel = Math.max(0, Math.min(MAX_PARALLAX, parallax));

  useEffect(() => {
    const el = root.current;
    const inner = layer.current;
    if (!el || !inner || travel === 0 || reduced) return;

    let raf = 0;
    let visible = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 as the shot enters at the bottom, 1 as it leaves at the top
      const p = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)));
      inner.style.transform = `translate3d(0, ${(p * travel) / 2}px, 0)`;
    };
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible) onScroll();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      inner.style.transform = "";
    };
  }, [travel, reduced]);

  return (
    <div ref={root} className={cn("relative", className)}>
      <div ref={layer} className="will-change-transform">
        <div className={cn("overflow-hidden shadow-shot", frame ? "rounded-shot border border-graphite bg-ink" : "rounded-card", crop && (typeof crop === "object" ? "max-sm:aspect-square" : "max-sm:aspect-[5/4]"))}>
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            preload={priority}
            fetchPriority={priority ? "high" : undefined}
            loading={priority || eager ? "eager" : "lazy"}
            className={cn("block h-auto w-full", crop && "max-sm:ml-(--crop-x) max-sm:w-(--crop-zoom) max-sm:max-w-none")}
            style={crop ? ({ "--crop-x": `${(-part.x * part.zoom) / 100}%`, "--crop-zoom": `${part.zoom}%` } as React.CSSProperties) : undefined}
          />
        </div>
      </div>
    </div>
  );
}
