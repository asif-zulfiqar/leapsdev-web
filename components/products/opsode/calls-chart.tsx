"use client";

import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

/** Calls per day as a bar chart with a y axis (sample data). Bars grow in once when scrolled into view. */
export function CallsChart({ calls, days, axis }: { calls: number[]; days: string[]; axis: string }) {
  const { ref, play } = useReveal<HTMLDivElement>(0.4);
  const top = Math.ceil(Math.max(...calls) / 200) * 200;
  const ticks = Array.from({ length: top / 200 + 1 }, (_, i) => top - i * 200);

  return (
    <div ref={ref} aria-hidden className="mt-5 flex flex-1 flex-col">
      <div className="flex flex-1 gap-2">
        <div className="flex flex-col justify-between pb-0 font-mono text-[10px] text-muted-foreground tabular-nums">
          {ticks.map((t) => (
            <span key={t} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">
              {t}
            </span>
          ))}
        </div>
        <div className="relative h-36 flex-1 border-b border-l border-border">
          {ticks.slice(0, -1).map((t) => (
            <span key={t} style={{ top: `${((top - t) / top) * 100}%` }} className="absolute inset-x-0 border-t border-dashed border-border" />
          ))}
          <div className="absolute inset-0 flex items-end gap-[5%] px-[2%]">
            {calls.map((c, i) => (
              <span
                key={i}
                style={{ height: `${(c / top) * 100}%`, transitionDelay: `${i * 35}ms` }}
                className={cn(
                  "flex-1 origin-bottom rounded-t-[3px] transition-transform duration-700 ease-out-quart",
                  i === calls.length - 1 ? "bg-brand-600" : "bg-brand-600/35",
                  play ? "scale-y-100" : "scale-y-0",
                )}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-1.5 flex gap-[5%] pr-[2%] pl-[calc(2%+1.75rem)] font-mono text-[10px] text-muted-foreground">
        {days.map((d, i) => (
          <span key={d} className={cn("flex-1 text-center", i % 2 === 1 && "invisible")}>
            {d}
          </span>
        ))}
      </div>
      <p className="mt-1 text-right text-[11px] text-muted-foreground">{axis}</p>
    </div>
  );
}
