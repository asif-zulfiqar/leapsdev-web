"use client";

import { PhoneIncoming } from "lucide-react";
import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import type { OpsodePage } from "@/content/product-pages/types";

type Live = OpsodePage["hero"]["workspace"]["live"];

/** Bar heights (0–1) for the call waveform: a fixed pattern, so server and client render alike. */
const BARS = [0.35, 0.6, 0.9, 0.55, 0.75, 0.4, 0.95, 0.65, 0.3, 0.8, 0.5, 0.7, 0.45, 0.85, 0.6, 0.35, 0.75, 0.55, 0.9, 0.4, 0.65, 0.5, 0.8, 0.3];

const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/** The workspace's live call strip: waveform and a running timer (ticks only while on screen). */
export function LiveCall({ live }: { live: Live }) {
  const { ref, live: onScreen, reduced } = useReveal<HTMLDivElement>(0);
  const [seconds, setSeconds] = useState(live.start);

  useEffect(() => {
    if (!onScreen || reduced) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [onScreen, reduced]);

  return (
    <div ref={ref} aria-hidden className="flex items-center gap-3 border-t border-white/10 bg-ink-800/50 px-4 py-3 sm:gap-4 sm:px-5">
      <span className="flex items-center gap-2 rounded-full bg-brand-300/15 px-2.5 py-1 text-[11px] font-semibold text-brand-300">
        <span className="size-1.5 rounded-full bg-brand-300 motion-safe:animate-pulse" />
        {live.label}
      </span>
      <span className="hidden items-center gap-1.5 text-[12px] text-white/70 sm:flex">
        <PhoneIncoming className="size-3.5 text-white/40" />
        {live.number}
      </span>
      <span className="hidden text-[12px] text-white/45 lg:inline">{live.direction}</span>
      <span className="hidden text-[12px] text-white/45 lg:inline">
        <span className="text-white/30">at </span>
        {live.node}
      </span>
      <span className="ml-auto flex h-6 items-center gap-[3px]">
        {BARS.map((h, i) => (
          <span
            key={i}
            style={{ height: `${h * 100}%`, animationDelay: `${(i % 7) * 120}ms`, animationDuration: `${900 + (i % 5) * 140}ms` }}
            className="w-[3px] origin-center rounded-full bg-brand-300/80 motion-safe:animate-wave"
          />
        ))}
      </span>
      <span className="w-12 text-right font-mono text-[12px] text-white tabular-nums">{clock(seconds)}</span>
    </div>
  );
}
