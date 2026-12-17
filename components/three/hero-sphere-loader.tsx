"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const HeroSphere = dynamic(() => import("./hero-voice-stack"), { ssr: false });

/**
 * Shows the static render first (it is also the only version on phones and under reduced motion),
 * then, on lg+ screens, loads three.js right after first paint and fades the live sphere in.
 */
export function HeroSphereLoader({ fallback, className }: { fallback: React.ReactNode; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduced || !window.matchMedia("(min-width: 64rem)").matches) return;
    // Start loading three.js right after first paint, not when the browser goes idle.
    const id = window.requestAnimationFrame(() => setMount(true));
    return () => window.cancelAnimationFrame(id);
  }, [reduced]);

  return (
    <div aria-hidden className={cn("relative aspect-square w-full", className)}>
      <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-0" : "opacity-100")}>{fallback}</div>
      {mount ? (
        <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
          <HeroSphere onReady={() => window.setTimeout(() => setReady(true), 60)} />
        </div>
      ) : null}
    </div>
  );
}
