"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, type CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import { home } from "@/content/home";
import type { CallScript } from "@/content/types";
import { useScriptPlayer, type PlayerState } from "@/hooks/use-script-player";
import type { IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

const ui = home.ui.call;
const BARS = 72;
const ORBIT_MS = 56_000; // one lap
const START = -0.4; // radians: first chip upper right

export type Speaker = "agent" | "caller" | null;

/**
 * Hero voice orb: a glowing sphere ringed by audio bars that react to the scripted
 * call (useScriptPlayer), with status chips orbiting on a tilted ellipse that pass
 * in front of and behind the orb. Decorative: the H1 and lede carry the meaning.
 */
export function VoiceOrb({
  script,
  chips,
  className,
}: {
  script: CallScript;
  chips: { label: string; icon: IconKey }[];
  className?: string;
}) {
  const { ref, state } = useScriptPlayer<HTMLDivElement>(script, { startAtLine: 1 });
  const speaking: Speaker = state.phase === "live" ? state.speaking : null;

  return (
    <div ref={ref} aria-hidden className={cn("w-full", className)}>
      <div
        data-speaking={speaking ?? "none"}
        className="group/orb relative mx-auto h-[19rem] w-full max-w-3xl [--chip-x:4.5rem] [--chip-y:1.25rem] [--orb:7rem] sm:h-[21rem] sm:[--chip-x:5.75rem] lg:h-[18.5rem] sm:[--orb:9.5rem]"
      >
        <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <Orb speaking={speaking} />
        </div>
        <OrbitChips chips={chips} />
      </div>
      <Caption script={script} state={state} />
    </div>
  );
}

/* ------------------------------------------------------------------------- */

/** The sphere + audio ring. Size comes from the --orb CSS variable on a parent. */
export function Orb({ speaking }: { speaking: Speaker }) {
  const scale = speaking === "agent" ? 1.07 : speaking === "caller" ? 1.035 : 1;
  return (
    <div className="relative grid size-(--orb) place-items-center">
      {/* Glow: brightest while the agent talks */}
      <div
        className={cn(
          "absolute -inset-[70%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-brand-600)_55%,transparent),transparent)] blur-2xl transition-opacity duration-700",
          speaking === "agent" ? "opacity-100" : speaking === "caller" ? "opacity-70" : "opacity-45",
        )}
      />

      {/* Audio ring */}
      <div className="absolute inset-0">
        {Array.from({ length: BARS }, (_, i) => (
          <span key={i} className="absolute top-1/2 left-1/2 size-0" style={{ transform: `rotate(${(i * 360) / BARS}deg)` }}>
            <span
              className={cn(
                "absolute bottom-[calc(var(--orb)/2+0.55rem)] -left-px w-[2px] origin-bottom rounded-full transition-[background-color,scale] duration-300",
                speaking ? "animate-wave scale-y-100" : "scale-y-[0.18]",
                speaking === "caller" ? "bg-white/55" : "bg-brand-300/85",
              )}
              style={barStyle(i)}
            />
          </span>
        ))}
      </div>

      {/* Sphere */}
      <div
        className="relative size-full transition-transform duration-500 ease-out-quart"
        style={{ transform: `scale(${scale})` }}
      >
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_34%_28%,var(--color-brand-300),var(--color-brand-600)_42%,var(--color-ink-800)_80%)] shadow-[inset_0_-14px_30px_color-mix(in_oklab,var(--color-ink-950)_65%,transparent),inset_0_6px_18px_color-mix(in_oklab,var(--color-white)_30%,transparent),0_0_70px_color-mix(in_oklab,var(--color-brand-600)_65%,transparent)] motion-safe:animate-orb-breathe" />
        <div className="absolute inset-[10%] rounded-full bg-[conic-gradient(from_0deg,transparent,color-mix(in_oklab,var(--color-brand-300)_75%,transparent)_22%,transparent_48%,color-mix(in_oklab,var(--color-white)_40%,transparent)_74%,transparent)] opacity-60 mix-blend-screen blur-md motion-safe:animate-orb-spin" />
        <div className="absolute inset-0 rounded-full ring-1 ring-white/20 ring-inset" />
      </div>
    </div>
  );
}

/** Deterministic per-bar height and timing, so server and client render the same ring. */
function barStyle(i: number): CSSProperties {
  const n = (i * 7919) % 101; // 0..100, scrambled
  return {
    height: `${0.5 + (n / 100) * 1.1}rem`,
    animationDelay: `-${(i * 137) % 1100}ms`,
    animationDuration: `${700 + ((i * 53) % 50) * 10}ms`,
  };
}

/* ------------------------------------------------------------------------- */

/** Position on a tilted ellipse; sin > 0 is the near side (in front of the orb). */
function chipStyle(angle: number) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const depth = (s + 1) / 2;
  return {
    left: `calc(50% + ${c.toFixed(4)} * (50% - var(--chip-x)))`,
    top: `calc(50% + ${s.toFixed(4)} * (50% - var(--chip-y)))`,
    opacity: (0.4 + 0.6 * depth).toFixed(3),
    transform: `translate(-50%, -50%) scale(${(0.86 + 0.14 * depth).toFixed(3)})`,
    zIndex: depth > 0.5 ? "20" : "5",
  };
}

function OrbitChips({ chips }: { chips: { label: string; icon: IconKey }[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const chipRefs = useRef<(HTMLLIElement | null)[]>([]);
  const angle = useRef(START);
  const reduced = useReducedMotion();
  const inView = useInView(listRef);
  const step = (Math.PI * 2) / Math.max(chips.length, 1);

  useEffect(() => {
    if (reduced || !inView) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      angle.current += (Math.min(now - last, 100) / ORBIT_MS) * Math.PI * 2;
      last = now;
      chipRefs.current.forEach((el, i) => {
        if (el) Object.assign(el.style, chipStyle(angle.current + i * step));
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, inView, step]);

  return (
    <ul ref={listRef} className="absolute inset-0">
      {chips.map((chip, i) => {
        const s = chipStyle(START + i * step);
        return (
          <li
            key={chip.label}
            ref={(el) => {
              chipRefs.current[i] = el;
            }}
            style={{ ...s, opacity: Number(s.opacity), zIndex: Number(s.zIndex) }}
            className="absolute flex items-center gap-2 rounded-full border border-white/12 bg-ink-800/70 py-1.5 pr-3.5 pl-2 text-mock font-medium whitespace-nowrap text-foreground shadow-[0_10px_30px_-12px_color-mix(in_oklab,var(--color-ink-950)_90%,transparent)] backdrop-blur-md will-change-[left,top,transform] sm:text-small"
          >
            <span className="grid size-6 place-items-center rounded-full bg-brand-600/20 text-brand-300">
              <Icon name={chip.icon} className="size-3.5" />
            </span>
            {chip.label}
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------------- */

/** Live caption under the orb: the line being spoken right now. */
export function Caption({ script, state }: { script: CallScript; state: PlayerState }) {
  const line = state.lineCount > 0 ? script.lines[state.lineCount - 1] : undefined;
  let who = ui.connecting;
  let text = "";
  if (state.phase === "done") {
    who = ui.ended;
    text = `${script.outcome.label} · ${script.outcome.detail}`;
  } else if (line) {
    who = line.speaker === "agent" ? ui.agent : script.contact.name;
    text = line.text.split(" ").slice(0, state.wordCount).join(" ");
  }
  return (
    <div className="mx-auto mt-1 flex h-[4.75rem] max-w-md flex-col items-center gap-1.5 px-4 text-center">
      <span className="font-mono text-[11px] font-medium tracking-wide text-brand-300 uppercase">{who}</span>
      <p className="line-clamp-2 text-small text-muted-foreground">{text}</p>
    </div>
  );
}
