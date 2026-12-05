"use client";

import { CalendarCheck, CalendarDays, Check, Clock, Database, ListChecks, MessageSquareText } from "lucide-react";
import { motion } from "motion/react";
import { createRef, useMemo, useRef } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { LogoMark } from "@/components/ui/logo-mark";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import type { HowVisual as HowVisualData } from "@/content/types";
import { useReveal, useSequence } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** One small, self-playing visual per step (plays once in view; final state under reduced motion). */
export function HowVisual({ visual }: { visual: HowVisualData }) {
  switch (visual.kind) {
    case "booking":
      return <Booking v={visual} />;
    case "flow":
      return <Flow v={visual} />;
    case "connect":
      return <Connect v={visual} />;
    case "monitor":
      return <Monitor v={visual} />;
  }
}

/* 01 · booking card with a pulsing confirm chip ------------------------------ */
function Booking({ v }: { v: Extract<HowVisualData, { kind: "booking" }> }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.6);
  const confirmed = useSequence(play, reduced, 1, 0, 700) > 0;
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-control bg-brand-600/20 text-brand-300">
          <CalendarDays className="size-5" strokeWidth={1.75} />
        </span>
        <span className="text-small font-semibold text-foreground">{v.title}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-mock font-medium text-foreground">
          <Clock className="size-3.5 text-brand-300" />
          {v.slot}
        </span>
        <motion.span
          initial={false}
          animate={{ opacity: confirmed ? 1 : 0, scale: confirmed ? 1 : 0.9 }}
          transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-brand-300/50 bg-brand-600/20 py-1.5 pr-3 pl-2.5 text-mock font-semibold text-foreground shadow-[0_0_24px_-8px_var(--color-brand-600)]"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-70 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-brand-300" />
          </span>
          {v.confirm}
        </motion.span>
      </div>
    </div>
  );
}

/* 02 · three nodes that appear and connect --------------------------------- */
const FLOW_ICONS = [MessageSquareText, ListChecks, CalendarCheck];

function Flow({ v }: { v: Extract<HowVisualData, { kind: "flow" }> }) {
  const { ref, play, live, reduced } = useReveal<HTMLDivElement>(0.6);
  const shown = useSequence(play, reduced, v.nodes.length, 600);
  const boxRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useMemo(() => v.nodes.map(() => createRef<HTMLSpanElement>()), [v.nodes]);
  return (
    <div ref={ref} aria-hidden>
      <div ref={boxRef} className="relative flex items-start justify-between gap-3">
        {v.nodes.map((node, i) => {
          const Icon = FLOW_ICONS[i % FLOW_ICONS.length]!;
          const on = i < shown;
          return (
            <motion.div
              key={node}
              initial={false}
              animate={{ opacity: on ? 1 : 0.2, y: on ? 0 : 6 }}
              transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
              className="relative z-10 flex flex-col items-center gap-2"
            >
              <span
                ref={nodeRefs[i]}
                className={cn(
                  "grid size-11 place-items-center rounded-control border bg-ink-800 text-brand-300 transition-[border-color,box-shadow] duration-500",
                  on ? "border-brand-300/50 shadow-[0_0_26px_-8px_var(--color-brand-600)]" : "border-white/10",
                )}
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="text-mock font-medium text-foreground">{node}</span>
            </motion.div>
          );
        })}
        {live
          ? nodeRefs.slice(1).map((to, i) =>
              i + 1 < shown ? (
                <AnimatedBeam
                  key={v.nodes[i + 1]}
                  containerRef={boxRef}
                  fromRef={nodeRefs[i]!}
                  toRef={to}
                  pathOpacity={0.2}
                  duration={2.6}
                />
              ) : null,
            )
          : null}
      </div>
    </div>
  );
}

/* 03 · the LeapsDev mark wired to the client's tools ------------------------- */
function ToolGlyph({ icon }: { icon: "crm" | "whatsapp" | "calendar" }) {
  if (icon === "whatsapp") return <WhatsAppIcon className="size-4" />;
  if (icon === "calendar") return <CalendarCheck className="size-4" strokeWidth={1.75} />;
  return <Database className="size-4" strokeWidth={1.75} />;
}

function Connect({ v }: { v: Extract<HowVisualData, { kind: "connect" }> }) {
  const { ref, play, live, reduced } = useReveal<HTMLDivElement>(0.6);
  const connected = useSequence(play, reduced, v.tools.length, 600, 500);
  const boxRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLSpanElement>(null);
  const toolRefs = useMemo(() => v.tools.map(() => createRef<HTMLSpanElement>()), [v.tools]);
  return (
    <div ref={ref} aria-hidden>
      <div ref={boxRef} className="relative grid grid-cols-[auto_1fr] items-center gap-x-5 sm:gap-x-16">
        <div className="relative z-10 flex flex-col items-center gap-2">
          <span
            ref={centerRef}
            className="grid size-11 place-items-center rounded-full border border-brand-600/60 bg-ink-800 text-brand-300 shadow-[0_0_40px_-6px_color-mix(in_oklab,var(--color-brand-600)_75%,transparent)] sm:size-14"
          >
            <LogoMark className="size-6 sm:size-7" />
          </span>
          <span className="hidden text-[11px] font-semibold whitespace-nowrap text-foreground sm:block">{v.center}</span>
        </div>
        <ul className="relative z-10 flex flex-col items-end gap-3">
          {v.tools.map((t, i) => {
            const on = i < connected;
            return (
              <li key={t.name}>
                <span
                  ref={toolRefs[i]}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border bg-ink-800 py-1.5 pr-1.5 pl-2 text-[11px] font-medium whitespace-nowrap text-foreground transition-[border-color,box-shadow] duration-500 sm:gap-2 sm:pr-2 sm:pl-2.5 sm:text-mock",
                    on ? "border-brand-300/50 shadow-[0_0_22px_-8px_var(--color-brand-600)]" : "border-white/12",
                  )}
                >
                  <span className="text-brand-300">
                    <ToolGlyph icon={t.icon} />
                  </span>
                  {t.name}
                  <span
                    className={cn(
                      "grid size-4 place-items-center rounded-full bg-brand-600 text-ink-950 transition-[opacity,scale] duration-300",
                      on ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                  >
                    <Check className="size-2.5" strokeWidth={3.5} />
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        {live
          ? toolRefs.map((r, i) =>
              i < connected ? (
                <AnimatedBeam
                  key={v.tools[i]!.name}
                  containerRef={boxRef}
                  fromRef={centerRef}
                  toRef={r}
                  pathOpacity={0.18}
                  duration={3}
                  delay={i * 0.3}
                  curvature={i === 0 ? 24 : i === v.tools.length - 1 ? -24 : 0}
                />
              ) : null,
            )
          : null}
      </div>
    </div>
  );
}

/* 04 · conversation list with status pills + a sparkline (no numbers) -------- */
const STATUS_STYLE: Record<number, string> = {
  0: "border-brand-300/50 bg-brand-600/20 text-brand-300",
  1: "border-white/15 bg-white/[0.05] text-muted-foreground",
  2: "border-brand-600/60 bg-brand-600/35 text-foreground",
};
const SPARK = [14, 22, 18, 30, 27, 38, 46];

function Monitor({ v }: { v: Extract<HowVisualData, { kind: "monitor" }> }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.6);
  const shown = useSequence(play, reduced, v.rows.length, 450);
  const max = Math.max(...SPARK);
  const d = SPARK.map((y, i) => `${i ? "L" : "M"}${(4 + (i / (SPARK.length - 1)) * 392).toFixed(1)},${(52 - (y / max) * 44).toFixed(1)}`).join(" ");
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-4">
      <div>
        <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{v.title}</p>
        <ul className="mt-2.5 flex flex-col gap-2">
          {v.rows.map((r, i) => (
            <motion.li
              key={r.name}
              initial={false}
              animate={{ opacity: i < shown ? 1 : 0, x: i < shown ? 0 : -6 }}
              transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
              className="flex items-center gap-3 rounded-control border border-white/10 bg-white/[0.03] px-3 py-2"
            >
              <span className="min-w-0 truncate text-mock text-foreground">{r.name}</span>
              <span className={cn("ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold", STATUS_STYLE[i % 3])}>
                {i === 0 ? (
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-70 motion-safe:animate-ping" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-brand-300" />
                  </span>
                ) : null}
                {r.status}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
      <div>
        <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{v.trendLabel}</p>
        <svg viewBox="0 0 400 56" className="mt-2 h-auto max-h-16 w-full overflow-visible">
          <motion.path
            d={d}
            fill="none"
            style={{ stroke: "var(--color-brand-300)" }}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: play ? 1 : 0 }}
            transition={{ duration: reduced ? 0 : 1.4, ease: EASE, delay: reduced ? 0 : 0.6 }}
          />
        </svg>
      </div>
    </div>
  );
}
