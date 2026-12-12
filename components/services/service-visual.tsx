import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * One abstract animated diagram per service group (SVG + CSS keyframes from globals.css: no client
 * JS, no three.js, no text, no fake UI). Decorative: the page copy carries the meaning. Every
 * animation stops under prefers-reduced-motion (global rule), leaving a clean static diagram.
 */
export function ServiceVisual({ group, className }: { group: string; className?: string }) {
  const Diagram = DIAGRAMS[group] ?? VoiceAgents;
  return (
    <div aria-hidden className={cn("relative aspect-[4/3] w-full", className)}>
      <svg viewBox="0 0 480 360" className="size-full overflow-visible" fill="none">
        <Diagram />
      </svg>
    </div>
  );
}

const STROKE = "var(--color-brand-300)";
const DEEP = "var(--color-brand-600)";
const DIM = "color-mix(in oklab, var(--color-white) 18%, transparent)";
const PANEL = "color-mix(in oklab, var(--color-ink-800) 85%, transparent)";
const fill: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };
const left: CSSProperties = { transformBox: "fill-box", transformOrigin: "left" };

/** A dashed connector whose dashes flow along it. */
function Flow({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <>
      <path d={d} stroke={DIM} strokeWidth={1.5} />
      <path
        d={d}
        stroke={STROKE}
        strokeWidth={1.5}
        strokeDasharray="6 18"
        strokeLinecap="round"
        className="animate-svc-flow"
        style={{ animationDelay: `${delay}s` }}
      />
    </>
  );
}

/** A small dot travelling along a path (CSS offset-path). */
function Packet({ d, delay = 0, r = 4 }: { d: string; delay?: number; r?: number }) {
  return (
    <circle
      r={r}
      fill={STROKE}
      className="animate-svc-travel"
      style={{ offsetPath: `path("${d}")`, animationDelay: `${delay}s`, filter: `drop-shadow(0 0 6px ${DEEP})` }}
    />
  );
}

function Node({ x, y, r = 30, strong = false }: { x: number; y: number; r?: number; strong?: boolean }) {
  return (
    <circle cx={x} cy={y} r={r} fill={PANEL} stroke={strong ? STROKE : DIM} strokeWidth={strong ? 2 : 1.5} />
  );
}

/* Voice AI Agents: a caller's voice reaches the agent, which reaches your systems ----------- */
function VoiceAgents() {
  const bars = [0.5, 0.9, 0.65, 1, 0.55, 0.85, 0.6];
  return (
    <>
      {[0, 0.8, 1.6].map((d) => (
        <circle key={d} cx={80} cy={180} r={30} stroke={STROKE} strokeWidth={1} className="animate-svc-ring" style={{ ...fill, animationDelay: `${d}s` }} />
      ))}
      <Node x={80} y={180} />
      <circle cx={80} cy={172} r={8} stroke={STROKE} strokeWidth={2} />
      <path d="M64 196c4-8 28-8 32 0" stroke={STROKE} strokeWidth={2} strokeLinecap="round" />
      {bars.map((h, i) => (
        <rect key={i} x={138 + i * 12} y={180 - 28 * h} width={5} height={56 * h} rx={2.5} fill={STROKE} className="animate-svc-bar" style={{ ...fill, animationDelay: `${-i * 0.15}s` }} />
      ))}
      <Node x={270} y={180} r={42} strong />
      <path d="M256 164h22v22M246 178h22v22" stroke={STROKE} strokeWidth={4} strokeLinecap="round" />
      <Flow d="M312 180 C350 180 360 90 400 90" />
      <Flow d="M312 180 H400" delay={0.4} />
      <Flow d="M312 180 C350 180 360 270 400 270" delay={0.8} />
      {[90, 180, 270].map((y) => (
        <rect key={y} x={400} y={y - 18} width={52} height={36} rx={10} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
      ))}
      {[90, 180, 270].map((y, i) => (
        <rect key={`l${y}`} x={412} y={y - 3} width={28} height={6} rx={3} fill={STROKE} opacity={0.75} className="animate-svc-reveal" style={{ ...left, animationDelay: `${i * 0.5}s` }} />
      ))}
    </>
  );
}

/* On-Premises: the stack inside your network boundary, servers running ----------------------- */
function OnPremises() {
  return (
    <>
      <rect x={70} y={40} width={340} height={280} rx={22} stroke={STROKE} strokeWidth={1.5} strokeDasharray="8 8" className="animate-svc-flow" />
      <rect x={92} y={24} width={36} height={32} rx={8} fill="var(--color-ink-950)" />
      <rect x={100} y={36} width={20} height={16} rx={3} stroke={STROKE} strokeWidth={2} />
      <path d="M104 36v-5a6 6 0 0112 0v5" stroke={STROKE} strokeWidth={2} />
      {[0, 1, 2].map((col) => (
        <g key={col}>
          {[0, 1, 2, 3].map((row) => {
            const x = 112 + col * 92;
            const y = 92 + row * 50;
            return (
              <g key={row}>
                <rect x={x} y={y} width={76} height={38} rx={8} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
                <rect x={x + 12} y={y + 16} width={30} height={6} rx={3} fill={DIM} />
                <circle cx={x + 60} cy={y + 19} r={4} fill={STROKE} className="animate-svc-blink" style={{ animationDelay: `${-(col * 4 + row) * 0.37}s` }} />
              </g>
            );
          })}
        </g>
      ))}
    </>
  );
}

/* Speech & AI Engineering: sound becomes text ------------------------------------------------- */
function SpeechAi() {
  const bars = [0.35, 0.7, 0.5, 0.95, 0.6, 1, 0.45, 0.8, 0.55, 0.9, 0.4, 0.65];
  const lines = [150, 118, 136, 96];
  return (
    <>
      {bars.map((h, i) => (
        <rect key={i} x={50 + i * 14} y={180 - 70 * h} width={7} height={140 * h} rx={3.5} fill={STROKE} opacity={0.35 + (i / bars.length) * 0.65} className="animate-svc-bar" style={{ ...fill, animationDelay: `${-i * 0.12}s` }} />
      ))}
      <Flow d="M226 180 H272" />
      <Node x={300} y={180} r={26} strong />
      <path d="M290 172h20M290 180h14M290 188h20" stroke={STROKE} strokeWidth={2.5} strokeLinecap="round" />
      <rect x={338} y={110} width={112} height={140} rx={14} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
      {lines.map((w, i) => (
        <rect key={i} x={354} y={134 + i * 26} width={w * 0.55} height={8} rx={4} fill={STROKE} opacity={0.8} className="animate-svc-reveal" style={{ ...left, animationDelay: `${i * 0.35}s` }} />
      ))}
    </>
  );
}

/* Real-Time Engineering: audio packets between caller, media server and agent ----------------- */
function RealTime() {
  const a = "M80 250 C140 250 170 110 240 110";
  const b = "M240 110 C310 110 340 250 400 250";
  const there = "M80 250 C140 250 170 110 240 110 C310 110 340 250 400 250";
  const back = "M400 250 C340 250 310 110 240 110 C170 110 140 250 80 250";
  return (
    <>
      <path d={a} stroke={DIM} strokeWidth={1.5} />
      <path d={b} stroke={DIM} strokeWidth={1.5} />
      {[0, 0.9, 1.8].map((d) => (
        <Packet key={`a${d}`} d={there} delay={d} />
      ))}
      {[0.45, 1.35, 2.25].map((d) => (
        <Packet key={`b${d}`} d={back} delay={d} r={3} />
      ))}
      <Node x={80} y={250} />
      <circle cx={80} cy={242} r={7} stroke={STROKE} strokeWidth={2} />
      <path d="M66 264c3-7 25-7 28 0" stroke={STROKE} strokeWidth={2} strokeLinecap="round" />
      <rect x={200} y={78} width={80} height={64} rx={14} fill={PANEL} stroke={STROKE} strokeWidth={2} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={214} y={92 + i * 14} width={52} height={6} rx={3} fill={i === 1 ? STROKE : DIM} />
      ))}
      <Node x={400} y={250} strong />
      <path d="M388 242h16v16M382 252h16v16" stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </>
  );
}

/* Telephony & Integration: phone lines into the agent, the agent into your systems ----------- */
function Telephony() {
  const lines = [100, 180, 260];
  return (
    <>
      {lines.map((y, i) => (
        <g key={y}>
          <Flow d={`M110 ${y} C170 ${y} 180 180 230 180`} delay={i * 0.3} />
          <Node x={86} y={y} r={24} />
          <path
            d={`M${78} ${y - 8}c0 9 7 16 16 16l3-4-5-3-3 2c-3-2-5-4-7-7l2-3-3-5z`}
            stroke={STROKE}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </g>
      ))}
      {[0, 1].map((d) => (
        <circle key={d} cx={262} cy={180} r={34} stroke={STROKE} strokeWidth={1} className="animate-svc-ring" style={{ ...fill, animationDelay: `${d * 1.2}s` }} />
      ))}
      <Node x={262} y={180} r={34} strong />
      <path d="M250 166h20v20M242 178h20v20" stroke={STROKE} strokeWidth={3.5} strokeLinecap="round" />
      <Flow d="M296 180 H352" delay={0.6} />
      <rect x={352} y={130} width={92} height={100} rx={14} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={370} cy={156 + i * 24} r={4} fill={STROKE} className="animate-svc-blink" style={{ animationDelay: `${-i * 0.8}s` }} />
          <rect x={382} y={153 + i * 24} width={46} height={6} rx={3} fill={DIM} />
        </g>
      ))}
    </>
  );
}

/* Migration: blocks move from the current platform to the new stack, one at a time ----------- */
function Migration() {
  const rows = [0, 1, 2, 3];
  return (
    <>
      <rect x={50} y={70} width={130} height={220} rx={18} stroke={DIM} strokeWidth={1.5} strokeDasharray="6 6" />
      <rect x={300} y={70} width={130} height={220} rx={18} stroke={STROKE} strokeWidth={1.5} />
      {rows.map((r) => (
        <rect key={`old${r}`} x={68} y={92 + r * 48} width={94} height={34} rx={8} fill={PANEL} stroke={DIM} strokeWidth={1.2} opacity={0.5} />
      ))}
      {rows.map((r) => (
        <rect
          key={`move${r}`}
          x={68}
          y={92 + r * 48}
          width={94}
          height={34}
          rx={8}
          fill={PANEL}
          stroke={STROKE}
          strokeWidth={1.5}
          className="animate-svc-shift"
          style={{ ["--shift" as string]: "250px", animationDelay: `${r * 0.4}s` } as CSSProperties}
        />
      ))}
      <Flow d="M196 180 H284" />
      <path d="M276 172l10 8-10 8" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const DIAGRAMS: Record<string, () => React.JSX.Element> = {
  "voice-ai-agents": VoiceAgents,
  "on-premises": OnPremises,
  "speech-ai": SpeechAi,
  "real-time": RealTime,
  telephony: Telephony,
  migration: Migration,
};
