"use client";

import {
  AudioLines,
  Check,
  FlaskConical,
  Lock,
  PhoneIncoming,
  PhoneOutgoing,
  Server,
  UserRound,
} from "lucide-react";
import { motion } from "motion/react";
import { Connect, Flow } from "@/components/mockups/how-visuals";
import { Waveform } from "@/components/mockups/waveform";
import type {
  BoundaryVisual,
  ServiceVisual as ServiceVisualData,
} from "@/content/types";
import { useReveal, useSequence } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Mini visual for a services bento cell. Final static state under reduced motion. */
export function ServiceVisual({ visual }: { visual: ServiceVisualData }) {
  switch (visual.kind) {
    case "calls":
      return <Calls v={visual} />;
    case "models":
      return <Models v={visual} />;
    case "stream":
      return <Stream v={visual} />;
    case "flow":
      return <Flow v={visual} />;
    case "boundary":
      return <Boundary {...visual} yours />;
    case "connect":
      return <Connect v={visual} />;
  }
}

/* Calls: live inbound / outbound calls and a passing test run ------------------- */
const DIRECTION = { in: PhoneIncoming, out: PhoneOutgoing, test: FlaskConical };

function Calls({ v }: { v: Extract<ServiceVisualData, { kind: "calls" }> }) {
  const { ref, play, live, reduced } = useReveal<HTMLUListElement>(0.5);
  const shown = useSequence(play, reduced, v.rows.length, 450);
  return (
    <ul ref={ref} aria-hidden className="flex flex-col gap-2">
      {v.rows.map((r, i) => {
        const Glyph = DIRECTION[r.direction];
        const talking = r.direction !== "test";
        return (
          <motion.li
            key={r.label}
            initial={false}
            animate={{ opacity: i < shown ? 1 : 0, y: i < shown ? 0 : 6 }}
            transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
            className="flex items-center gap-3 rounded-control border border-white/10 bg-white/[0.03] px-3 py-2.5"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-600/20 text-brand-300">
              <Glyph className="size-3.5" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 text-[12px] leading-snug font-medium text-foreground sm:text-mock">
              {r.label}
            </span>
            {talking ? <MiniWave active={live && !reduced} /> : null}
            <span
              className={cn(
                "shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap",
                talking ? "ml-auto sm:ml-0" : "ml-auto",
                i === 0
                  ? "border-brand-300/50 bg-brand-600/20 text-brand-300"
                  : "border-white/15 bg-white/[0.05] text-muted-foreground",
              )}
            >
              {r.status}
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}

/** Six-bar level meter; still (a low line) when inactive or under reduced motion. */
function MiniWave({ active }: { active: boolean }) {
  return (
    <span className="ml-auto hidden h-4 shrink-0 items-center gap-[2px] text-brand-300 sm:flex">
      {[0.5, 0.9, 0.65, 1, 0.55, 0.8].map((h, i) => (
        <span
          key={i}
          className={cn(
            "block w-[2px] rounded-full bg-current",
            active ? "animate-wave" : "scale-y-[0.3]",
          )}
          style={{
            height: `${h * 100}%`,
            animationDelay: `${-i * 170}ms`,
            animationDuration: `${620 + i * 70}ms`,
          }}
        />
      ))}
    </span>
  );
}

/* Models: each model trains (bar fills), then gets its tag ------------------------- */
function Models({ v }: { v: Extract<ServiceVisualData, { kind: "models" }> }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.5);
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-5">
      <Waveform speaker="agent" bars={36} className="h-10" />
      <ul className="flex flex-col gap-3.5">
        {v.rows.map((r, i) => (
          <li key={r.name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-mock font-medium text-foreground">
                {r.name}
              </span>
              <motion.span
                className="inline-flex items-center gap-1 rounded-full border border-brand-300/40 bg-brand-600/15 py-0.5 pr-2 pl-1.5 text-[11px] font-semibold text-brand-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: play ? 1 : 0 }}
                transition={{
                  duration: reduced ? 0 : 0.3,
                  delay: reduced ? 0 : 0.9 + i * 0.25,
                }}
              >
                <Check className="size-3" strokeWidth={3} />
                {r.tag}
              </motion.span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.span
                className="block h-full origin-left rounded-full bg-linear-to-r from-brand-600 to-brand-300"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: play ? 1 : 0 }}
                transition={{
                  duration: reduced ? 0 : 0.9,
                  ease: EASE,
                  delay: reduced ? 0 : 0.1 + i * 0.25,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Stream: caller ↔ media server ↔ agent, audio packets flowing both ways ----------- */
function Stream({ v }: { v: Extract<ServiceVisualData, { kind: "stream" }> }) {
  const { ref, live, reduced } = useReveal<HTMLDivElement>(0.3);
  const moving = live && !reduced;
  const nodes = [
    { label: v.from, Glyph: UserRound },
    { label: v.via, Glyph: Server },
    { label: v.to, Glyph: AudioLines },
  ];
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-4">
      <div className="flex items-start">
        {nodes.map(({ label, Glyph }, i) => (
          <div key={label} className="contents">
            <div className="flex w-16 shrink-0 flex-col items-center gap-2 text-center sm:w-20">
              <span
                className={cn(
                  "grid size-11 place-items-center rounded-control border bg-ink-800 text-brand-300",
                  i === 1
                    ? "border-brand-300/50 shadow-[0_0_26px_-8px_var(--color-brand-600)]"
                    : "border-white/12",
                )}
              >
                <Glyph className="size-5" strokeWidth={1.75} />
              </span>
              <span className="text-[12px] leading-tight font-medium text-foreground sm:text-mock">
                {label}
              </span>
            </div>
            {i < nodes.length - 1 ? <Lane moving={moving} /> : null}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {v.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** A thin lane with two packets travelling along it, one each way. */
function Lane({ moving }: { moving: boolean }) {
  return (
    <div className="relative mt-[21px] h-[2px] min-w-0 flex-1 rounded-full bg-white/10">
      {[0, 1].map((k) => (
        <span
          key={k}
          className={cn(
            "absolute inset-0",
            moving ? "animate-packet-x" : "hidden",
            k === 1 && "[animation-direction:reverse]",
          )}
          style={{ animationDelay: `${-k * 1.3}s` }}
        >
          <span className="absolute top-1/2 left-0 h-[3px] w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-r from-transparent via-brand-300 to-transparent shadow-[0_0_10px_var(--color-brand-300)]" />
        </span>
      ))}
    </div>
  );
}

/* Boundary: the stack's parts inside a dashed network / cloud boundary ------------ */
export function Boundary({
  label,
  parts,
  badge,
  yours,
  className,
}: Omit<BoundaryVisual, "kind"> & { yours: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn("flex flex-col gap-3", className)}>
      <div
        className={cn(
          "relative rounded-control border border-dashed p-3 pt-7",
          yours
            ? "border-brand-300/45 bg-brand-600/[0.06]"
            : "border-white/20 bg-white/[0.02]",
        )}
      >
        <span
          className={cn(
            "absolute top-2 left-3 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide uppercase",
            yours ? "text-brand-300" : "text-muted-foreground",
          )}
        >
          {yours ? <Lock className="size-3" /> : null}
          {label}
        </span>
        <ul className="grid grid-cols-2 gap-2">
          {parts.map((p) => (
            <li
              key={p}
              className="rounded-[0.5rem] border border-white/10 bg-ink-800 px-2.5 py-1.5 text-center text-[12px] font-medium whitespace-nowrap text-foreground"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>
      {badge ? (
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-brand-300/50 bg-brand-600/20 py-1 pr-3 pl-2 text-[11px] font-semibold text-foreground">
          <Lock className="size-3 text-brand-300" />
          {badge}
        </span>
      ) : null}
    </div>
  );
}
