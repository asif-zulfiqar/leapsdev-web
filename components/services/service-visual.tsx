import type { CSSProperties } from "react";
import type { ServiceVisualKey } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * The animated hero visual of a service: one per visual key (SVG + CSS keyframes from globals.css: no
 * client JS, no three.js, no words, no fake UI). Decorative: the page copy carries the meaning. Under
 * prefers-reduced-motion every animation stops (global rule) and travelling dots are hidden, leaving
 * a clean static diagram.
 */
export function ServiceVisual({ visual, className }: { visual: ServiceVisualKey; className?: string }) {
  const Diagram = DIAGRAMS[visual];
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
const FAINT = "color-mix(in oklab, var(--color-white) 8%, transparent)";
const PANEL = "color-mix(in oklab, var(--color-ink-800) 85%, transparent)";
const TINT = "color-mix(in oklab, var(--color-brand-600) 16%, transparent)";
const INK = "var(--color-ink-950)";
const center: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };
const left: CSSProperties = { transformBox: "fill-box", transformOrigin: "left" };
const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/** A dashed connector whose dashes flow along it. */
function Flow({ d, at = 0 }: { d: string; at?: number }) {
  return (
    <>
      <path d={d} stroke={DIM} strokeWidth={1.5} />
      <path d={d} stroke={STROKE} strokeWidth={1.5} strokeDasharray="6 18" strokeLinecap="round" className="animate-svc-flow" style={delay(at)} />
    </>
  );
}

/** A small dot travelling along a path (CSS offset-path); hidden under reduced motion. */
function Packet({ d, at = 0, r = 4 }: { d: string; at?: number; r?: number }) {
  return (
    <circle
      r={r}
      fill={STROKE}
      className="animate-svc-travel motion-reduce:hidden"
      style={{ offsetPath: `path("${d}")`, animationDelay: `${at}s`, filter: `drop-shadow(0 0 6px ${DEEP})` }}
    />
  );
}

function Node({ x, y, r = 30, strong = false }: { x: number; y: number; r?: number; strong?: boolean }) {
  return <circle cx={x} cy={y} r={r} fill={PANEL} stroke={strong ? STROKE : DIM} strokeWidth={strong ? 2 : 1.5} />;
}

/** The agent mark used across visuals: two offset corners. */
function AgentMark({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d={`M${x - 6 * s} ${y - 14 * s}h${20 * s}v${20 * s}M${x - 14 * s} ${y - 2 * s}h${20 * s}v${20 * s}`}
      stroke={STROKE}
      strokeWidth={3.5 * s}
      strokeLinecap="round"
    />
  );
}

/** Rounded rectangle with one sharper corner: a speech bubble's tail. */
function bubble(x: number, y: number, w: number, h: number, tail: "left" | "right") {
  const r = 16;
  const bl = tail === "left" ? 4 : r;
  const br = tail === "right" ? 4 : r;
  return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - br}A${br} ${br} 0 0 1 ${x + w - br} ${y + h}H${x + bl}A${bl} ${bl} 0 0 1 ${x} ${y + h - bl}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
}

/* bubbles · Voice AI & Agents: a conversation, caller left, agent right ---------------------- */
function Bubbles() {
  const bars = [0.45, 0.8, 0.6, 1, 0.5, 0.9, 0.65, 0.4, 0.75, 0.55];
  return (
    <>
      {/* caller */}
      <g className="animate-svc-pop" style={{ ...center, ...delay(0) }}>
        <path d={bubble(36, 46, 216, 58, "left")} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
        <rect x={58} y={64} width={150} height={7} rx={3.5} fill={DIM} />
        <rect x={58} y={80} width={96} height={7} rx={3.5} fill={DIM} />
      </g>
      {/* agent, speaking */}
      <g className="animate-svc-pop" style={{ ...center, ...delay(1.6) }}>
        <path d={bubble(196, 122, 248, 58, "right")} fill={TINT} stroke={STROKE} strokeWidth={1.5} />
        {bars.map((h, i) => (
          <rect key={i} x={222 + i * 14} y={151 - 16 * h} width={6} height={32 * h} rx={3} fill={STROKE} className="animate-svc-bar" style={{ ...center, ...delay(-i * 0.13) }} />
        ))}
        <rect x={372} y={147} width={48} height={7} rx={3.5} fill={STROKE} opacity={0.5} />
      </g>
      {/* caller */}
      <g className="animate-svc-pop" style={{ ...center, ...delay(3.2) }}>
        <path d={bubble(36, 198, 184, 42, "left")} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
        <rect x={58} y={216} width={124} height={7} rx={3.5} fill={DIM} />
      </g>
      {/* agent, done: the action went through */}
      <g className="animate-svc-pop" style={{ ...center, ...delay(4.8) }}>
        <path d={bubble(220, 258, 224, 62, "right")} fill={TINT} stroke={STROKE} strokeWidth={1.5} />
        <rect x={244} y={277} width={120} height={7} rx={3.5} fill={STROKE} opacity={0.8} />
        <rect x={244} y={293} width={80} height={7} rx={3.5} fill={STROKE} opacity={0.5} />
        <circle cx={410} cy={289} r={13} fill={INK} stroke={STROKE} strokeWidth={1.8} />
        <path d="M404 289l4.5 4.5 8-9" stroke={STROKE} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

/* waveform · Speech & Model Engineering: a wave scanned and turned into text ----------------- */
function Waveform() {
  const bars = Array.from({ length: 34 }, (_, i) => 0.25 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31)) * 0.75);
  const rows = [
    [64, 92, 40, 70],
    [88, 54, 110],
    [48, 76, 60, 38],
  ];
  return (
    <>
      {bars.map((h, i) => (
        <rect key={i} x={44 + i * 11.8} y={120 - 52 * h} width={5} height={104 * h} rx={2.5} fill={STROKE} opacity={0.35 + h * 0.65} className="animate-svc-bar" style={{ ...center, ...delay(-i * 0.09) }} />
      ))}
      <g className="animate-svc-scan" style={{ ["--scan" as string]: "352px" } as CSSProperties}>
        <rect x={36} y={52} width={52} height={136} rx={12} fill={TINT} stroke={STROKE} strokeWidth={1.5} />
      </g>
      <path d="M40 212H440" stroke={DIM} strokeWidth={1.2} strokeDasharray="3 7" />
      {rows.map((words, r) => {
        let x = 40;
        return (
          <g key={r} className="animate-svc-reveal" style={{ ...left, ...delay(r * 0.5) }}>
            {words.map((w, i) => {
              const el = <rect key={i} x={x} y={238 + r * 30} width={w} height={10} rx={5} fill={STROKE} opacity={r === 0 ? 0.9 : 0.6} />;
              x += w + 10;
              return el;
            })}
          </g>
        );
      })}
    </>
  );
}

/* pipeline · Voice Platform Integrations: providers plugged into one bus ---------------------- */
function Pipeline() {
  const mods = [
    { x: 92, top: true, kind: "stt" },
    { x: 190, top: false, kind: "llm" },
    { x: 288, top: true, kind: "tts" },
    { x: 386, top: false, kind: "tools" },
  ] as const;
  const bus = "M34 180 H446";
  return (
    <>
      <Flow d={bus} />
      {[0, 1.1, 2.2].map((t) => (
        <Packet key={t} d={bus} at={t} />
      ))}
      <Node x={34} y={180} r={14} />
      <Node x={446} y={180} r={14} strong />
      {mods.map((m, i) => {
        const y = m.top ? 76 : 224;
        const stem = m.top ? `M${m.x} ${y + 60} V174` : `M${m.x} ${y} V186`;
        const cx = m.x;
        const cy = y + 30;
        return (
          <g key={m.kind}>
            <path d={stem} stroke={DIM} strokeWidth={1.5} />
            <rect x={m.x - 7} y={174} width={14} height={12} rx={3} fill={INK} stroke={STROKE} strokeWidth={1.5} />
            <rect x={m.x - 44} y={y} width={88} height={60} rx={14} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
            <rect x={m.x - 44} y={y} width={88} height={60} rx={14} stroke={STROKE} strokeWidth={2} className="animate-svc-blink" style={delay(-i * 0.6)} />
            {m.kind === "stt" &&
              [0.5, 1, 0.7, 0.9, 0.4].map((h, j) => <rect key={j} x={cx - 20 + j * 9} y={cy - 12 * h} width={4} height={24 * h} rx={2} fill={STROKE} />)}
            {m.kind === "llm" &&
              [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={cx - 12 + c * 12} cy={cy - 12 + r * 12} r={3} fill={r === c ? STROKE : DIM} />))}
            {m.kind === "tts" &&
              [8, 15, 22].map((r) => <path key={r} d={`M${cx - 10} ${cy - r} A${r} ${r} 0 0 1 ${cx - 10} ${cy + r}`} stroke={STROKE} strokeWidth={2} strokeLinecap="round" opacity={1 - r / 40} />)}
            {m.kind === "tools" && (
              <path d={`M${cx - 8} ${cy - 14}c-6 0-8 3-8 8v2c0 3-2 4-4 4 2 0 4 1 4 4v2c0 5 2 8 8 8M${cx + 8} ${cy - 14}c6 0 8 3 8 8v2c0 3 2 4 4 4-2 0-4 1-4 4v2c0 5-2 8-8 8`} stroke={STROKE} strokeWidth={2} strokeLinecap="round" />
            )}
          </g>
        );
      })}
    </>
  );
}

/* packets · Real-Time Engineering: audio packets between caller, media server and agent ------- */
function Packets() {
  const a = "M80 250 C140 250 170 110 240 110";
  const b = "M240 110 C310 110 340 250 400 250";
  const there = "M80 250 C140 250 170 110 240 110 C310 110 340 250 400 250";
  const back = "M400 250 C340 250 310 110 240 110 C170 110 140 250 80 250";
  return (
    <>
      <path d={a} stroke={DIM} strokeWidth={1.5} />
      <path d={b} stroke={DIM} strokeWidth={1.5} />
      {[0, 0.9, 1.8].map((t) => (
        <Packet key={`a${t}`} d={there} at={t} />
      ))}
      {[0.45, 1.35, 2.25].map((t) => (
        <Packet key={`b${t}`} d={back} at={t} r={3} />
      ))}
      <Node x={80} y={250} />
      <circle cx={80} cy={242} r={7} stroke={STROKE} strokeWidth={2} />
      <path d="M66 264c3-7 25-7 28 0" stroke={STROKE} strokeWidth={2} strokeLinecap="round" />
      <rect x={200} y={78} width={80} height={64} rx={14} fill={PANEL} stroke={STROKE} strokeWidth={2} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={214} y={92 + i * 14} width={52} height={6} rx={3} fill={i === 1 ? STROKE : DIM} />
      ))}
      <Node x={400} y={250} strong />
      <AgentMark x={398} y={252} s={0.8} />
    </>
  );
}

/* callflow · Telephony & Integration: phone lines into the agent, the agent into your systems -- */
function Callflow() {
  const lines = [100, 180, 260];
  return (
    <>
      {lines.map((y, i) => (
        <g key={y}>
          <Flow d={`M110 ${y} C170 ${y} 180 180 230 180`} at={i * 0.3} />
          <Node x={86} y={y} r={24} />
          <path d={`M78 ${y - 8}c0 9 7 16 16 16l3-4-5-3-3 2c-3-2-5-4-7-7l2-3-3-5z`} stroke={STROKE} strokeWidth={1.8} strokeLinejoin="round" />
        </g>
      ))}
      {[0, 1].map((t) => (
        <circle key={t} cx={262} cy={180} r={34} stroke={STROKE} strokeWidth={1} className="animate-svc-ring" style={{ ...center, ...delay(t * 1.2) }} />
      ))}
      <Node x={262} y={180} r={34} strong />
      <AgentMark x={262} y={182} />
      <Flow d="M296 180 H352" at={0.6} />
      <rect x={352} y={130} width={92} height={100} rx={14} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={370} cy={156 + i * 24} r={4} fill={STROKE} className="animate-svc-blink" style={delay(-i * 0.8)} />
          <rect x={382} y={153 + i * 24} width={46} height={6} rx={3} fill={DIM} />
        </g>
      ))}
    </>
  );
}

/* migration · Migration: blocks move from the current platform to the new stack ------------- */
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

/* rack · On-Premises: an isometric server rack on your floor, one unit sliding out ----------- */
const X = 150; // rack width
const Y = 110; // rack depth
/** Isometric projection: x runs right-down, y runs left-down, z runs up. */
const iso = (x: number, y: number, z: number) => `${(228 + (x - y) * 0.866).toFixed(1)},${(204 + (x + y) * 0.5 - z).toFixed(1)}`;
const face = (...pts: [number, number, number][]) => pts.map((p) => iso(...p)).join(" ");

function Unit({ z, lit = false }: { z: number; lit?: boolean }) {
  const top = z + 22;
  const mid = z + 11;
  return (
    <g>
      <polygon points={face([0, 0, top], [X, 0, top], [X, Y, top], [0, Y, top])} fill="var(--color-ink-800)" stroke={lit ? STROKE : DIM} strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points={face([0, Y, z], [X, Y, z], [X, Y, top], [0, Y, top])} fill={PANEL} stroke={lit ? STROKE : DIM} strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points={face([X, 0, z], [X, Y, z], [X, Y, top], [X, 0, top])} fill={INK} stroke={lit ? STROKE : DIM} strokeWidth={1.2} strokeLinejoin="round" />
      {[14, 24, 34].map((x, i) => {
        const [cx, cy] = iso(x, Y, mid).split(",").map(Number) as [number, number];
        return <circle key={x} cx={cx} cy={cy} r={2.6} fill={lit || i === 0 ? STROKE : DIM} className={lit || i === 0 ? "animate-svc-blink" : undefined} style={delay(-(z / 26 + i) * 0.45)} />;
      })}
      {[0, 1, 2, 3].map((k) => (
        <polyline key={k} points={`${iso(58 + k * 22, Y, mid)} ${iso(72 + k * 22, Y, mid)}`} stroke={lit ? STROKE : DIM} strokeWidth={3} strokeLinecap="round" />
      ))}
    </g>
  );
}

function Rack() {
  const units = [0, 1, 2, 3, 4, 5];
  const slid = 3;
  return (
    <>
      {/* your floor */}
      <polygon points={face([-34, -34, 0], [X + 34, -34, 0], [X + 34, Y + 34, 0], [-34, Y + 34, 0])} stroke={STROKE} strokeWidth={1.2} strokeDasharray="6 7" fill={FAINT} className="animate-svc-flow" />
      {units.map((i) =>
        i === slid ? (
          <g key={i} className="animate-svc-slide" style={{ ["--sx" as string]: "-29px", ["--sy" as string]: "17px" } as CSSProperties}>
            <Unit z={8 + i * 26} lit />
          </g>
        ) : (
          <Unit key={i} z={8 + i * 26} />
        ),
      )}
    </>
  );
}

/* audit · Advisory & Audits: a call trace scanned, findings checked hop by hop --------------- */
function Audit() {
  const trace = "M48 150 L96 150 L108 120 L120 168 L132 142 L176 142 L188 96 L200 186 L212 140 L276 140 L288 128 L300 152 L312 140 L360 140 L372 104 L384 170 L396 138 L432 138";
  const marks = [120, 200, 384];
  const hops = [72, 156, 240, 324, 408];
  return (
    <>
      <rect x={30} y={52} width={420} height={176} rx={18} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
      <path d="M48 140H432" stroke={FAINT} strokeWidth={1} strokeDasharray="2 6" />
      <path d={trace} stroke={STROKE} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      <g className="animate-svc-scan" style={{ ["--scan" as string]: "372px" } as CSSProperties}>
        <rect x={44} y={64} width={14} height={152} rx={7} fill={TINT} />
        <path d="M51 64V216" stroke={STROKE} strokeWidth={1.5} />
      </g>
      {marks.map((x, i) => (
        <g key={x} className="animate-svc-blink" style={delay(-i * 0.8)}>
          <circle cx={x} cy={78} r={11} fill={INK} stroke={STROKE} strokeWidth={1.6} />
          <path d={`M${x - 5} 78l3.5 3.5 6.5-7`} stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${x} 89V100`} stroke={STROKE} strokeWidth={1} strokeDasharray="2 3" />
        </g>
      ))}
      <Flow d="M72 296 H408" />
      {hops.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={296} r={17} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
          <circle cx={x} cy={296} r={17} stroke={STROKE} strokeWidth={2} className="animate-svc-blink" style={delay(-(4 - i) * 0.48)} />
          <circle cx={x} cy={296} r={4} fill={STROKE} />
        </g>
      ))}
    </>
  );
}

/* pulse · Operate & Scale: live calls watched over time, feeding a tuning loop -------------- */
function Pulse() {
  const lanes = [
    { y: 96, d: "M40 96H112l8-22 10 40 8-18H236l8-28 10 46 8-18H340" },
    { y: 180, d: "M40 180H74l8-18 10 34 8-16H190l8-30 10 48 8-18H300l6-14 8 24 6-10H340" },
    { y: 264, d: "M40 264H150l8-24 10 42 8-18H262l8-20 10 36 8-16H340" },
  ];
  return (
    <>
      {lanes.map((l, i) => (
        <g key={l.y}>
          <path d={`M40 ${l.y}H340`} stroke={FAINT} strokeWidth={1} />
          <path d={l.d} stroke={DIM} strokeWidth={1.5} strokeLinejoin="round" />
          <path
            d={l.d}
            stroke={STROKE}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray="70 420"
            className="animate-svc-dash"
            style={{ ["--dash" as string]: "-490", animationDelay: `${-i * 1.1}s` } as CSSProperties}
          />
          <circle cx={340} cy={l.y} r={5} fill={STROKE} />
          <circle cx={340} cy={l.y} r={5} stroke={STROKE} className="animate-svc-ring" style={{ ...center, ...delay(i * 0.7) }} />
          <Flow d={`M346 ${l.y} C380 ${l.y} 384 180 400 180`} at={i * 0.4} />
        </g>
      ))}
      <path d="M340 70V290" stroke={DIM} strokeWidth={1} strokeDasharray="3 5" />
      {/* the tuning loop */}
      <circle cx={430} cy={180} r={30} fill={PANEL} stroke={DIM} strokeWidth={1.5} />
      <circle cx={430} cy={180} r={30} stroke={STROKE} strokeWidth={2} strokeDasharray="40 148" strokeLinecap="round" className="animate-svc-dash" style={{ ["--dash" as string]: "-188" } as CSSProperties} />
      <path d="M420 172a12 12 0 1 1 -2 14" stroke={STROKE} strokeWidth={2} strokeLinecap="round" />
      <path d="M416 166l2 7 7-2" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/* layers · White-label: your brand on a plate lifted above our stack ------------------------- */
const P = 150; // plate size
/** Same isometric projection as the rack, centred for a square plate. */
const lv = (x: number, y: number, z: number) => `${(240 + (x - y) * 0.866).toFixed(1)},${(190 + (x + y) * 0.5 - z).toFixed(1)}`;
const lface = (...pts: [number, number, number][]) => pts.map((p) => lv(...p)).join(" ");

function Plate({ z, top = false }: { z: number; top?: boolean }) {
  const t = 8; // thickness
  const line = top ? STROKE : DIM;
  return (
    <g>
      <polygon points={lface([0, P, z - t], [P, P, z - t], [P, P, z], [0, P, z])} fill={PANEL} stroke={line} strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points={lface([P, 0, z - t], [P, P, z - t], [P, P, z], [P, 0, z])} fill={INK} stroke={line} strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points={lface([0, 0, z], [P, 0, z], [P, P, z], [0, P, z])} fill={top ? "var(--color-ink-800)" : INK} stroke={line} strokeWidth={1.2} strokeLinejoin="round" />
      {top && <polygon points={lface([0, 0, z], [P, 0, z], [P, P, z], [0, P, z])} fill={TINT} />}
    </g>
  );
}

function Layers() {
  const stack = [0, 28, 56, 84];
  const brand = 148;
  // three client spaces on the brand plate; one is lit at a time
  const spaces: [number, number][] = [
    [18, 18],
    [84, 18],
    [18, 84],
  ];
  return (
    <>
      {stack.map((z, i) => (
        <g key={z}>
          <Plate z={z} />
          {/* a signal climbing the stack, layer by layer */}
          <polygon
            points={lface([0, 0, z], [P, 0, z], [P, P, z], [0, P, z])}
            stroke={STROKE}
            strokeWidth={1.4}
            strokeLinejoin="round"
            className="animate-svc-blink"
            style={delay(-(3 - i) * 0.6)}
          />
        </g>
      ))}
      {/* corner rails between our stack and your plate */}
      {([
        [0, 0],
        [P, 0],
        [0, P],
        [P, P],
      ] as [number, number][]).map(([x, y]) => (
        <polyline key={`${x}-${y}`} points={`${lv(x, y, 84)} ${lv(x, y, brand - 8)}`} stroke={DIM} strokeWidth={1} strokeDasharray="3 5" />
      ))}
      <g className="animate-svc-slide" style={{ ["--sx" as string]: "0px", ["--sy" as string]: "-12px" } as CSSProperties}>
        <Plate z={brand} top />
        {spaces.map(([x, y], i) => (
          <polygon
            key={`${x}-${y}`}
            points={lface([x, y, brand], [x + 48, y, brand], [x + 48, y + 48, brand], [x, y + 48, brand])}
            fill={i === 0 ? STROKE : "none"}
            fillOpacity={i === 0 ? 0.25 : undefined}
            stroke={STROKE}
            strokeWidth={1.4}
            strokeLinejoin="round"
            className="animate-svc-blink"
            style={delay(-i * 0.8)}
          />
        ))}
        {/* your mark, in the free corner */}
        <polygon points={lface([96, 96, brand], [126, 96, brand], [126, 126, brand], [96, 126, brand])} stroke={STROKE} strokeWidth={2.4} strokeLinejoin="round" />
      </g>
    </>
  );
}

const DIAGRAMS: Record<ServiceVisualKey, () => React.JSX.Element> = {
  bubbles: Bubbles,
  waveform: Waveform,
  pipeline: Pipeline,
  packets: Packets,
  callflow: Callflow,
  migration: Migration,
  rack: Rack,
  audit: Audit,
  pulse: Pulse,
  layers: Layers,
};
