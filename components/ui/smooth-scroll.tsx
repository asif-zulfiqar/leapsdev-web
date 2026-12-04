"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Root Lenis instance: subtle wheel smoothing (lerp 0.1), native scrolling on touch.
 * Not mounted at all under prefers-reduced-motion, so scrolling stays 1:1 and instant.
 * Renders nothing: with `root` and no children, ReactLenis only sets up the global instance.
 */
export function SmoothScroll() {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, syncTouch: false }}>
      <AnchorLinks />
    </ReactLenis>
  );
}

/**
 * In-page links (#products, #contact…) glide to their section. The navbar offset is the html
 * scroll-padding-top in globals.css, which Lenis reads (so native jumps and Lenis agree).
 * Lenis' own `anchors` option doesn't cancel the browser's jump, so we handle the click here.
 * Links that already handled the click (mobile menu) or opt out (skip link: focus must move) are left alone.
 */
function AnchorLinks() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!(a instanceof HTMLAnchorElement) || a.hasAttribute("data-native-anchor")) return;
      const hash = a.getAttribute("href")!;
      const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target);
      history.pushState(null, "", hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return null;
}
