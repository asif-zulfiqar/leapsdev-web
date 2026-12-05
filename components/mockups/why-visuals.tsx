"use client";

import { Folder, FolderGit2, KeyRound } from "lucide-react";
import { motion } from "motion/react";
import { createRef, useMemo, useRef } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo-mark";
import { Marquee } from "@/components/ui/marquee";
import type { WhyVisual as WhyVisualData } from "@/content/types";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Mini visual for a "Why LeapsDev" bento cell. Final static state under reduced motion. */
export function WhyVisual({ visual }: { visual: WhyVisualData }) {
  switch (visual.kind) {
    case "team":
      return <Team v={visual} />;
    case "tools":
      return <Tools v={visual} />;
    case "roi":
      return <Roi v={visual} />;
    case "support":
      return <Support v={visual} />;
    case "ownership":
      return <Ownership v={visual} />;
  }
}

/* Team: four role chips wired to the LeapsDev node ----------------------------- */
function Team({ v }: { v: Extract<WhyVisualData, { kind: "team" }> }) {
  const { ref, live } = useReveal<HTMLDivElement>(0.3);
  const boxRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLSpanElement>(null);
  const roleRefs = useMemo(() => v.roles.map(() => createRef<HTMLSpanElement>()), [v.roles]);
  const half = Math.ceil(v.roles.length / 2);
  // Phones: two chips on top, the node in the middle, two below. sm+: two | node | two.
  const PLACE = [
    "col-start-1 row-start-1 justify-self-start",
    "col-start-1 row-start-3 justify-self-start sm:row-start-2",
    "col-start-2 row-start-1 justify-self-end sm:col-start-3",
    "col-start-2 row-start-3 justify-self-end sm:col-start-3 sm:row-start-2",
  ];
  const chip = (i: number) => {
    const r = v.roles[i]!;
    return (
      <span
        key={r.label}
        ref={roleRefs[i]}
        className={cn(
          "relative z-10 inline-flex items-center gap-2 rounded-full border border-white/12 bg-ink-800 py-1.5 pr-3 pl-1.5 text-[12px] font-medium whitespace-nowrap text-foreground sm:text-mock",
          PLACE[i % PLACE.length],
        )}
      >
        <span className="grid size-6 place-items-center rounded-full bg-brand-600/20 text-brand-300">
          <Icon name={r.icon} className="size-3.5" />
        </span>
        {r.label}
      </span>
    );
  };
  return (
    <div ref={ref} aria-hidden>
      <div ref={boxRef} className="relative grid grid-cols-2 items-center gap-x-3 gap-y-7 sm:grid-cols-[1fr_auto_1fr] sm:gap-x-10 sm:gap-y-4">
        {v.roles.map((_, i) => chip(i))}
        <span className="relative z-10 col-span-2 row-start-2 flex flex-col items-center gap-2 justify-self-center sm:col-span-1 sm:col-start-2 sm:row-span-2 sm:row-start-1">
          <span
            ref={centerRef}
            className="grid size-14 place-items-center rounded-full border border-brand-600/60 bg-ink-800 text-brand-300 shadow-[0_0_44px_-6px_color-mix(in_oklab,var(--color-brand-600)_75%,transparent)] sm:size-16"
          >
            <LogoMark className="size-7 sm:size-8" />
          </span>
          <span className="text-[11px] font-semibold text-foreground">{v.center}</span>
        </span>
        {live
          ? roleRefs.map((r, i) => (
              <AnimatedBeam
                key={v.roles[i]!.label}
                containerRef={boxRef}
                fromRef={r}
                toRef={centerRef}
                pathOpacity={0.16}
                duration={3.4}
                delay={i * 0.45}
                reverse={i >= half}
              />
            ))
          : null}
      </div>
    </div>
  );
}

/* Tools: a slow vertical marquee of tool chips --------------------------------- */
function Tools({ v }: { v: Extract<WhyVisualData, { kind: "tools" }> }) {
  const { ref, live } = useReveal<HTMLDivElement>(0.2);
  const chips = v.tools.map((t) => (
    <span
      key={t}
      className="flex w-full items-center justify-center rounded-control border border-white/10 bg-white/[0.04] px-3 py-2.5 text-mock font-medium text-foreground"
    >
      {t}
    </span>
  ));
  return (
    // The marquee is absolutely positioned so its (long) content never sets the cell's height:
    // the cell takes its height from the grid, the marquee just fills it.
    <div ref={ref} aria-hidden className="relative min-h-[13rem] flex-1">
      <div
        className={cn(
          "absolute inset-0 grid grid-cols-2 gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]",
          !live && "[&_.animate-marquee-vertical]:[animation-play-state:paused]",
        )}
      >
        <Marquee vertical pauseOnHover repeat={5} className="h-full p-0 [--duration:30s] [--gap:0.75rem]">
          {chips}
        </Marquee>
        <Marquee vertical reverse pauseOnHover repeat={5} className="h-full p-0 [--duration:36s] [--gap:0.75rem]">
          {chips}
        </Marquee>
      </div>
    </div>
  );
}

/* ROI: three labelled bars rising (no numbers) --------------------------------- */
const BAR_HEIGHTS = ["62%", "78%", "92%"];

function Roi({ v }: { v: Extract<WhyVisualData, { kind: "roi" }> }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.5);
  return (
    <div ref={ref} aria-hidden className="flex min-h-[11rem] flex-1 flex-col">
      <div className="relative flex flex-1 items-end justify-between gap-3 border-b border-white/10 pb-0">
        {v.bars.map((label, i) => (
          <div key={label} className="flex h-full flex-1 items-end justify-center">
            <motion.span
              className="block w-full max-w-12 origin-bottom rounded-t-md bg-linear-to-t from-brand-600/60 to-brand-300 shadow-[0_0_24px_-8px_var(--color-brand-600)]"
              style={{ height: BAR_HEIGHTS[i % BAR_HEIGHTS.length] }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: play ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.9, ease: EASE, delay: reduced ? 0 : 0.15 + i * 0.18 }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex justify-between gap-3">
        {v.bars.map((label) => (
          <span key={label} className="flex-1 text-center text-[11px] leading-tight font-medium text-muted-foreground">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* Support: status rows with live dots ------------------------------------------ */
function Support({ v }: { v: Extract<WhyVisualData, { kind: "support" }> }) {
  return (
    <ul aria-hidden className="flex flex-col gap-2">
      {v.rows.map((r, i) => (
        <li key={r.label} className="flex items-center gap-3 rounded-control border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <span className="relative flex size-2">
            <span
              className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-70 motion-safe:animate-ping"
              style={{ animationDelay: `${i * 450}ms`, animationDuration: "2s" }}
            />
            <span className="relative inline-flex size-2 rounded-full bg-brand-300" />
          </span>
          <span className="text-mock font-medium text-foreground">{r.label}</span>
          <span className="ml-auto rounded-full border border-brand-300/40 bg-brand-600/15 px-2 py-0.5 text-[11px] font-semibold text-brand-300">
            {r.status}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* Ownership: a mini repo card with an ownership badge ------------------------------ */
function Ownership({ v }: { v: Extract<WhyVisualData, { kind: "ownership" }> }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.5);
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-4 sm:flex-row sm:items-start">
      <ul className="min-w-0 flex-1 rounded-control border border-white/10 bg-ink-950/50 p-3.5 font-mono text-[12px] leading-7">
        {v.tree.map((n, i) => {
          const Glyph = n.depth === 0 ? FolderGit2 : Folder;
          return (
            <motion.li
              key={n.name}
              className="flex items-center gap-2"
              style={{ paddingLeft: `${n.depth * 18}px` }}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: play ? 1 : 0, x: play ? 0 : -4 }}
              transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : i * 0.12 }}
            >
              <Glyph className="size-3.5 text-brand-300" strokeWidth={1.75} />
              <span className={n.depth === 0 ? "text-foreground" : "text-muted-foreground"}>{n.name}</span>
            </motion.li>
          );
        })}
      </ul>
      <motion.span
        className="inline-flex items-center gap-2 self-start rounded-full border border-brand-300/50 bg-brand-600/20 py-1.5 pr-3.5 pl-2 text-mock font-semibold whitespace-nowrap text-foreground shadow-[0_0_26px_-8px_var(--color-brand-600)]"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: play ? 1 : 0, scale: play ? 1 : 0.92 }}
        transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.7 }}
      >
        <span className="grid size-6 place-items-center rounded-full bg-brand-600/30 text-brand-300">
          <KeyRound className="size-3.5" />
        </span>
        {v.badge}
      </motion.span>
    </div>
  );
}
