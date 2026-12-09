"use client";

import { ArrowRight, Folder, FolderGit2, KeyRound } from "lucide-react";
import { motion } from "motion/react";
import { createRef, useMemo, useRef } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo-mark";
import { Marquee } from "@/components/ui/marquee";
import type { OwnershipVisual, StatusRowsVisual, WhyVisual as WhyVisualData } from "@/content/types";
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
    case "migration":
      return <Migration v={visual} />;
    case "status":
      return <StatusRows v={visual} />;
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
      className="flex w-full items-center justify-center rounded-control border border-white/10 bg-white/[0.04] px-2 py-2.5 text-[12px] font-medium whitespace-nowrap text-foreground sm:text-mock"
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

/* Migration: traffic shifts from the current platform to the new stack, calls never stop */
function Migration({ v }: { v: Extract<WhyVisualData, { kind: "migration" }> }) {
  const { ref, play, live, reduced } = useReveal<HTMLDivElement>(0.5);
  // Plays when it scrolls into view and resets off-screen, so it replays. Reduced motion: the finished cutover.
  const shifted = reduced || (play && live);
  const lanes = [
    { label: v.from, share: shifted ? 0.06 : 1, muted: true },
    { label: v.to, share: shifted ? 1 : 0.06, muted: false },
  ];
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        {lanes.map((lane) => (
          <div key={lane.label} className="flex flex-col gap-1.5">
            <span className={cn("text-mock font-medium", lane.muted ? "text-muted-foreground" : "text-foreground")}>{lane.label}</span>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.span
                className={cn(
                  "block h-full origin-left rounded-full",
                  lane.muted ? "bg-white/25" : "bg-linear-to-r from-brand-600 to-brand-300 shadow-[0_0_16px_-2px_var(--color-brand-600)]",
                )}
                initial={false}
                animate={{ scaleX: lane.share }}
                transition={{ duration: reduced ? 0 : 2.4, ease: EASE, delay: reduced ? 0 : 0.5 }}
              />
            </div>
          </div>
        ))}
      </div>
      <span className="inline-flex items-center gap-2 self-start rounded-full border border-brand-300/40 bg-brand-600/15 py-1 pr-3 pl-2 text-[11px] font-semibold text-brand-300">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-70 motion-safe:animate-ping" />
          <span className="relative inline-flex size-1.5 rounded-full bg-brand-300" />
        </span>
        {v.status}
        <ArrowRight className="size-3" />
      </span>
    </div>
  );
}

/* Status rows with live dots (products, operations) ----------------------------- */
export function StatusRows({ v }: { v: StatusRowsVisual }) {
  return (
    <ul aria-hidden className="flex flex-col gap-2">
      {v.rows.map((r, i) => (
        <li key={r.label} className="flex items-center gap-3 rounded-control border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <span className="relative flex size-2 shrink-0">
            <span
              className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-70 motion-safe:animate-ping"
              style={{ animationDelay: `${i * 450}ms`, animationDuration: "2s" }}
            />
            <span className="relative inline-flex size-2 rounded-full bg-brand-300" />
          </span>
          <span className="min-w-0 text-mock leading-snug font-medium text-foreground">{r.label}</span>
          <span className="ml-auto shrink-0 rounded-full border border-brand-300/40 bg-brand-600/15 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-brand-300">
            {r.status}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* Ownership: a mini folder tree with an ownership badge ----------------------------- */
export function Ownership({ v }: { v: OwnershipVisual }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.5);
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-4">
      <ul className="min-w-0 rounded-control border border-white/10 bg-ink-950/50 p-3.5 font-mono text-[12px] leading-7">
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
              <span className={cn("whitespace-nowrap", n.depth === 0 ? "text-foreground" : "text-muted-foreground")}>{n.name}</span>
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
