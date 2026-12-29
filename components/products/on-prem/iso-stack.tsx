import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/* Isometric plates (2:1), drawn bottom-up so each layer sits on the one below. One geometry, three
   compositions: the hero (wide, labelled, inside the building line), the hero on phones (narrow),
   and the switcher (mini, one layer highlighted). Thin orange lines on paper. */

type Geo = { cx: number; base: number; w: number; h: number; t: number; gap: number };

const top = (cx: number, cy: number, w: number, h: number) => `M${cx} ${cy - h} L${cx + w} ${cy} L${cx} ${cy + h} L${cx - w} ${cy} Z`;
const left = (cx: number, cy: number, w: number, h: number, t: number) => `M${cx - w} ${cy} L${cx} ${cy + h} L${cx} ${cy + h + t} L${cx - w} ${cy + t} Z`;
const right = (cx: number, cy: number, w: number, h: number, t: number) => `M${cx} ${cy + h} L${cx + w} ${cy} L${cx + w} ${cy + t} L${cx} ${cy + h + t} Z`;

/** Plates for `layers` (top first). Returns each plate's centre y, top first, for labels. */
function Plates({ g, layers, active, animate }: { g: Geo; layers: string[]; active?: number; animate?: boolean }) {
  const n = layers.length;
  return (
    <>
      {layers
        .map((name, k) => ({ name, k, cy: g.base - (n - 1 - k) * g.gap }))
        .reverse()
        .map(({ name, k, cy }, order) => {
          const on = active === k;
          const style: CSSProperties | undefined = animate ? { animationDelay: `${150 + order * 110}ms` } : undefined;
          return (
            <g key={name} style={style} className={cn(animate && "motion-safe:animate-op-drop", "transition-opacity duration-300", active !== undefined && !on && "opacity-55")}>
              <path d={left(g.cx, cy, g.w, g.h, g.t)} className={on ? "fill-brand-700" : "fill-brand-50"} />
              <path d={right(g.cx, cy, g.w, g.h, g.t)} className={on ? "fill-brand-700" : "fill-line"} />
              <path d={top(g.cx, cy, g.w, g.h)} className={cn(on ? "fill-brand-600" : "fill-white", "stroke-brand-600")} strokeWidth={1.25} strokeLinejoin="round" />
              <path d={`${left(g.cx, cy, g.w, g.h, g.t)} ${right(g.cx, cy, g.w, g.h, g.t)}`} fill="none" className="stroke-brand-600" strokeWidth={1.25} strokeLinejoin="round" />
            </g>
          );
        })}
    </>
  );
}

const centre = (g: Geo, n: number, k: number) => g.base - (n - 1 - k) * g.gap;

/** Hero drawing: wide (md+) and narrow (phones) compositions of the same building. */
export function IsoHero({ boundary, perimeter, layers, outside, label }: { boundary: string; perimeter: string; layers: string[]; outside: string; label: string }) {
  const wide: Geo = { cx: 470, base: 425, w: 170, h: 85, t: 10, gap: 60 };
  const narrow: Geo = { cx: 170, base: 650, w: 150, h: 75, t: 8, gap: 64 };
  const n = layers.length;
  const mid = centre(wide, n, 2) + 39; // the outbound path leaves beside the language model

  return (
    <figure className="w-full">
      <svg viewBox="0 0 1200 560" role="img" aria-label={label} className="hidden h-auto w-full md:block">
        {/* the building line */}
        <rect x={200} y={16} width={980} height={520} rx={24} fill="none" className="stroke-brand-600" strokeWidth={1.5} strokeDasharray="8 7" />
        <rect x={222} y={4} width={boundary.length * 9.6 + 28} height={24} className="fill-paper" />
        <text x={236} y={21} className="fill-brand-700 font-mono text-[14px] uppercase" letterSpacing="0.12em">
          {boundary}
        </text>
        <rect x={690 - perimeter.length * 4.9 - 16} y={524} width={perimeter.length * 9.8 + 32} height={24} className="fill-paper" />
        <text x={690} y={541} textAnchor="middle" className="fill-brand-700 font-mono text-[14px] uppercase" letterSpacing="0.12em">
          {perimeter}
        </text>

        <Plates g={wide} layers={layers} animate />

        {/* labels */}
        {layers.map((name, k) => {
          const cy = centre(wide, n, k);
          return (
            <g key={name}>
              <path d={`M${wide.cx + wide.w + 8} ${cy} H700`} className="stroke-ink-500/50" strokeWidth={1} />
              <circle cx={700} cy={cy} r={3.5} className="fill-brand-600" />
              <text x={718} y={cy + 7} className="fill-ink-950 font-sans text-[21px] font-semibold">
                {name}
              </text>
              <text x={1140} y={cy + 6} textAnchor="end" className="fill-ink-500 font-mono text-[13px]">
                L{n - k}
              </text>
            </g>
          );
        })}

        {/* a path out of the building that stops at the line */}
        <rect x={16} y={mid - 30} width={150} height={60} rx={12} fill="none" className="stroke-ink-500/60" strokeWidth={1.25} strokeDasharray="4 4" />
        <text x={91} y={mid + 5} textAnchor="middle" className="fill-ink-500 font-sans text-[14px]">
          {outside}
        </text>
        <path d={`M292 ${mid} H212`} className="stroke-brand-600" strokeWidth={1.5} strokeDasharray="3 5" />
        <circle cx={292} cy={mid} r={4.5} style={{ "--dx": "-80px" } as CSSProperties} className="fill-brand-600 motion-safe:animate-op-packet" />
        <path d={`M193 ${mid - 9} l14 18 m0 -18 l-14 18`} className="stroke-danger" strokeWidth={2.25} strokeLinecap="round" />
      </svg>

      <svg viewBox="0 0 600 760" role="img" aria-label={label} className="h-auto w-full md:hidden">
        <rect x={16} y={200} width={568} height={544} rx={22} fill="none" className="stroke-brand-600" strokeWidth={2} strokeDasharray="10 8" />
        <rect x={566 - boundary.length * 13 - 28} y={186} width={boundary.length * 13 + 28} height={28} className="fill-paper" />
        <text x={552} y={207} textAnchor="end" className="fill-brand-700 font-mono text-[19px] uppercase" letterSpacing="0.08em">
          {boundary}
        </text>
        <rect x={300 - perimeter.length * 6.6 - 14} y={730} width={perimeter.length * 13.2 + 28} height={28} className="fill-paper" />
        <text x={300} y={751} textAnchor="middle" className="fill-brand-700 font-mono text-[19px] uppercase" letterSpacing="0.08em">
          {perimeter}
        </text>

        <Plates g={narrow} layers={layers} animate />

        {layers.map((name, k) => {
          const cy = centre(narrow, n, k);
          return (
            <g key={name}>
              <path d={`M${narrow.cx + narrow.w + 6} ${cy} H344`} className="stroke-ink-500/50" strokeWidth={1.5} />
              <circle cx={344} cy={cy} r={4.5} className="fill-brand-600" />
              <text x={358} y={cy + 8} className="fill-ink-950 font-sans text-[22px] font-semibold">
                {name}
              </text>
            </g>
          );
        })}

        <rect x={180} y={60} width={240} height={64} rx={14} fill="none" className="stroke-ink-500/60" strokeWidth={1.5} strokeDasharray="5 5" />
        <text x={300} y={99} textAnchor="middle" className="fill-ink-500 font-sans text-[20px]">
          {outside}
        </text>
        <path d={`M${narrow.cx} ${centre(narrow, n, 0) - narrow.h - 6} V212`} className="stroke-brand-600" strokeWidth={2} strokeDasharray="4 6" />
        <path d={`M${narrow.cx - 11} 189 l22 22 m0 -22 l-22 22`} className="stroke-danger" strokeWidth={3} strokeLinecap="round" />
      </svg>
    </figure>
  );
}

/** The switcher's drawing: plates only, the selected layer filled orange. */
export function IsoMini({ layers, active }: { layers: string[]; active: number }) {
  const g: Geo = { cx: 200, base: 335, w: 150, h: 75, t: 10, gap: 52 };
  return (
    <svg viewBox="0 0 400 430" aria-hidden className="h-auto w-full max-w-[22rem]">
      <Plates g={g} layers={layers} active={active} />
    </svg>
  );
}
