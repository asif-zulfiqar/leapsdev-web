"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

/**
 * The giant wordmark that ends the page: edge to edge in its container at every width and cut at 78% of the cap
 * height (sizes in the `wordmark` utility, app/globals.css). The orange rises into the letters once, when they
 * come into view. Decorative: the header's logo is the real link. The dot is lifted off the baseline, or the cut would
 * hide it (line-height 0 keeps it from moving the letters, the margin is the "v." kerning a separate span loses).
 */
export function Wordmark({ name, className }: { name: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none relative @container select-none", className)}>
      <div className="absolute top-0 left-1/2 -z-10 h-[190%] w-[120%] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-signal)_30%,transparent)_25%,transparent)] blur-3xl" />
      <p data-seen={seen} className="wordmark font-display font-medium whitespace-nowrap">
        {name}
        <span className="-ml-[0.042em] align-[0.16em] leading-[0]">.</span>
      </p>
    </div>
  );
}
