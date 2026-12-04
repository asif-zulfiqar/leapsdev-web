"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

import { cn } from "@/lib/utils";

/**
 * Aceternity container-scroll-animation, adapted:
 * - the frame is flat once the section is centred (offset "start end" → "center center"),
 *   instead of only when it leaves the viewport
 * - auto height (fits a real mockup instead of a fixed 40rem screenshot)
 * - brand tokens for the frame + a teal glow instead of grey hex shadows
 * - reduced motion: flat, no scroll-linked transforms
 */
export function ContainerScroll({
  titleComponent,
  children,
  className,
  frameClassName,
  frameChildren,
}: {
  titleComponent: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  frameClassName?: string;
  /** Extra layers drawn on the frame itself (e.g. a BorderBeam). */
  frameChildren?: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "center center"] });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const rotate = useTransform(scrollYProgress, [0, 1], [isMobile ? 12 : 20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.94, 1] : [1.05, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -24 : -60]);

  return (
    <div ref={containerRef} className={cn("relative flex flex-col items-center", className)}>
      <div className="w-full" style={{ perspective: "1000px" }}>
        <Header translate={reduced ? undefined : translate}>{titleComponent}</Header>
        <Card rotate={reduced ? undefined : rotate} scale={reduced ? undefined : scale} className={frameClassName} extra={frameChildren}>
          {children}
        </Card>
      </div>
    </div>
  );
}

function Header({ translate, children }: { translate?: MotionValue<number>; children: React.ReactNode }) {
  return (
    <motion.div style={translate ? { translateY: translate } : undefined} className="mx-auto max-w-5xl text-center">
      {children}
    </motion.div>
  );
}

function Card({
  rotate,
  scale,
  className,
  extra,
  children,
}: {
  rotate?: MotionValue<number>;
  scale?: MotionValue<number>;
  className?: string;
  extra?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      style={{
        ...(rotate && scale ? { rotateX: rotate, scale } : {}),
        boxShadow:
          "0 0 0 1px color-mix(in oklab, var(--color-white) 4%, transparent), 0 40px 120px -30px color-mix(in oklab, var(--color-brand-600) 50%, transparent), 0 24px 48px -24px color-mix(in oklab, var(--color-ink-950) 80%, transparent)",
      }}
      className={cn(
        "relative mx-auto w-full max-w-5xl rounded-[1.75rem] border border-white/12 bg-ink-800/70 p-1.5 backdrop-blur-sm will-change-transform md:rounded-[2rem] md:p-2.5",
        className,
      )}
    >
      {extra}
      {children}
    </motion.div>
  );
}
