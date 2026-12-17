"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const HeroSphere = dynamic(() => import("./hero-voice-stack"), { ssr: false });

/**
 * Shows the static render first (it is also the only version on phones and under reduced motion),
 * then, on lg+ screens and only once the browser is idle, loads three.js and fades the live sphere in.
 */
export function HeroSphereLoader({ fallback, className }: { fallback: React.ReactNode; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduced || !window.matchMedia("(min-width: 64rem)").matches) return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const id = idle(() => setMount(true));
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(id as number);
  }, [reduced]);

  return (
    <div aria-hidden className={cn("relative aspect-square w-full", className)}>
      <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-0" : "opacity-100")}>{fallback}</div>
      {mount ? (
        <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
          <HeroSphere onReady={() => window.setTimeout(() => setReady(true), 120)} />
        </div>
      ) : null}
    </div>
  );
}
