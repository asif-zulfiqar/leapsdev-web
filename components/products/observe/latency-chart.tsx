"use client";

import { useReveal } from "@/hooks/use-reveal";
import type { ObservePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type Chart = ObservePage["hero"]["chart"];

const W = 600;
const H = 170;
const L = 42; // left axis (room for the larger labels on phones)
const T = 8;
const B = 142; // bottom of the plot

/** p90 latency through the day (sample data): axes, the alert threshold, and a line that draws in. */
export function LatencyChart({ c }: { c: Chart }) {
  const { ref, play } = useReveal<HTMLDivElement>(0.3);
  const x = (i: number) => L + (i / (c.points.length - 1)) * (W - L - 6);
  const y = (v: number) => B - (v / c.max) * (B - T);
  const line = c.points.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(c.points.length - 1)} ${B} L${L} ${B} Z`;
  const ty = y(c.threshold);

  return (
    <div ref={ref} aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        {c.yLabels.map((label) => {
          const yy = y(Number(label));
          return (
            <g key={label}>
              <path d={`M${L} ${yy} H${W - 4}`} className="stroke-line" strokeWidth={1} />
              <text x={L - 8} y={yy + 4} textAnchor="end" className="fill-ink-500 font-mono text-[11px] max-sm:text-[19px]">
                {label}
              </text>
            </g>
          );
        })}
        <path d={`M${L} ${B} H${W - 4}`} className="stroke-ink-500/40" strokeWidth={1} />
        <path d={area} className={cn("fill-brand-600/10 transition-opacity delay-500 duration-700", play ? "opacity-100" : "opacity-0")} />
        <path
          d={line}
          pathLength={1}
          fill="none"
          strokeWidth={2.25}
          strokeLinejoin="round"
          strokeDasharray="1"
          className="stroke-brand-600 transition-[stroke-dashoffset] duration-[1600ms] ease-out-quart"
          style={{ strokeDashoffset: play ? 0 : 1 }}
        />
        <path d={`M${L} ${ty} H${W - 4}`} className="stroke-danger" strokeWidth={1.25} strokeDasharray="5 4" />
        <text x={W - 6} y={ty - 6} textAnchor="end" className="fill-danger font-mono text-[11px] max-sm:text-[19px]">
          {c.thresholdLabel}
        </text>
        {c.points.map((v, i) =>
          v > c.threshold ? <circle key={i} cx={x(i)} cy={y(v)} r={3.5} className={cn("fill-danger transition-opacity delay-1000 duration-300", play ? "opacity-100" : "opacity-0")} /> : null,
        )}
        {c.xLabels.map((label, i) => (
          <text key={label} x={L + (i / (c.xLabels.length - 1)) * (W - L - 6)} y={H - 6} textAnchor={i === 0 ? "start" : i === c.xLabels.length - 1 ? "end" : "middle"} className="fill-ink-500 font-mono text-[11px] max-sm:text-[19px]">
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}
