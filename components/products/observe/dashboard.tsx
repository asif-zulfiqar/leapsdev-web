import { ChevronDown } from "lucide-react";
import type { ObservePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";
import { LatencyChart } from "./latency-chart";

type Hero = ObservePage["hero"];

/** A pass/fail pill. Fail is the one place a mockup uses the danger colour. */
export function Verdict({ pass, label, className }: { pass: boolean; label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-medium",
        pass ? "bg-brand-50 text-brand-700" : "bg-danger/10 text-danger",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", pass ? "bg-brand-600" : "bg-danger")} />
      {label}
    </span>
  );
}

/**
 * The hero's observability dashboard, a light app window on the dark hero (sample data): three KPIs,
 * p90 latency through the day and the latest calls. Phones keep every part, with fewer rows and columns.
 */
export function Dashboard({ h, sampleNote }: { h: Hero; sampleNote: string }) {
  return (
    <figure data-tone="white" className="overflow-hidden rounded-[1.25rem] bg-white text-foreground shadow-[0_50px_100px_-40px_rgb(0_0_0/0.75)] ring-1 ring-white/10">
      <figcaption className="sr-only">{h.label}</figcaption>
      <div aria-hidden>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3 sm:px-5">
          <span className="grid size-6 place-items-center rounded-md bg-ink-950">
            <span className="size-2 rounded-full bg-brand-300" />
          </span>
          <span className="text-[13px] font-semibold">{h.title}</span>
          <span className="flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand-600" />
            {h.env}
          </span>
          <span className="ml-auto flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[12px] text-muted-foreground">
            {h.range}
            <ChevronDown className="size-3.5" />
          </span>
        </div>

        <div className="flex flex-col gap-3 bg-paper p-3 sm:gap-4 sm:p-4">
          <dl className="grid grid-cols-3 gap-2 sm:gap-3">
            {h.kpis.map((k) => (
              <div key={k.label} className="rounded-xl border border-border bg-white px-3 py-2.5 sm:px-4 sm:py-3">
                <dt className="truncate text-[10px] text-muted-foreground sm:text-[11px]">{k.label}</dt>
                <dd className="mt-1 font-display text-[1.125rem] leading-none font-bold tracking-[-0.02em] sm:text-[1.625rem]">{k.value}</dd>
                <dd className="mt-1.5 hidden truncate text-[11px] text-muted-foreground sm:block">{k.delta}</dd>
              </div>
            ))}
          </dl>

          <div className="rounded-xl border border-border bg-white p-3 sm:p-4">
            <p className="mb-2 flex items-center justify-between text-[12px] font-semibold">
              {h.chart.title}
              <span className="font-mono text-[11px] font-normal text-muted-foreground">{h.chart.unit}</span>
            </p>
            <LatencyChart c={h.chart} />
          </div>

          <div className="overflow-hidden rounded-xl border border-border bg-white">
            <p className="border-b border-border px-3 py-2.5 text-[12px] font-semibold sm:px-4">{h.table.title}</p>
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="text-[11px] text-muted-foreground">
                  {h.table.columns.map((col, i) => (
                    <th key={col} className={cn("px-3 py-2 font-medium sm:px-4", i === 1 && "hidden sm:table-cell", i === 3 && "text-right")}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-mono">
                {h.table.rows.map((r, i) => (
                  <tr key={r.time} className={cn("border-t border-border", !r.pass && "bg-danger/[0.04]", i > 4 && "hidden sm:table-row")}>
                    <td className="px-3 py-2 text-muted-foreground tabular-nums sm:px-4">{r.time}</td>
                    <td className="hidden px-3 py-2 font-sans sm:table-cell sm:px-4">{r.agent}</td>
                    <td className="px-3 py-2 tabular-nums sm:px-4">{r.duration}</td>
                    <td className={cn("px-3 py-2 text-right tabular-nums sm:px-4", !r.pass && "text-danger")}>{r.score}</td>
                    <td className="px-3 py-2 sm:px-4">
                      <Verdict pass={r.pass} label={r.pass ? h.table.pass : h.table.fail} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-right text-[11px] text-muted-foreground">{sampleNote}</p>
        </div>
      </div>
    </figure>
  );
}
