"use client";

import { LoaderCircle } from "lucide-react";
import { useReveal, useSequence } from "@/hooks/use-reveal";
import type { ObservePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";
import { Verdict } from "./dashboard";

type Run = ObservePage["simulate"]["run"];

/**
 * A test run (sample data): simulated callers run one after another, each with a progress bar, and
 * the result lands when it finishes. Starts when scrolled into view; complete at once under reduced motion.
 */
export function TestRun({ run }: { run: Run }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.35);
  const done = useSequence(play, reduced, run.callers.length, 900, 500);
  const passed = run.callers.slice(0, done).filter((c) => c.pass).length;
  const summary = run.summary.replace("{passed}", String(passed)).replace("{total}", String(run.callers.length));

  return (
    <div ref={ref} className="overflow-hidden rounded-[1.25rem] border border-border bg-white shadow-card">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border px-4 py-3.5 sm:px-5">
        <p className="text-[14px] font-semibold text-foreground">{run.title}</p>
        <p className="font-mono text-[12px] text-muted-foreground">{run.meta}</p>
        <p aria-live="polite" className="ml-auto font-mono text-[12px] text-foreground tabular-nums">
          {summary}
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] sm:min-w-[40rem]">
          <thead>
            <tr className="font-mono text-[11px] text-muted-foreground uppercase">
              {run.columns.map((col, i) => (
                <th key={col} scope="col" className={cn("px-4 py-2.5 font-medium sm:px-5", i === run.columns.length - 1 && "w-[55%] sm:w-[38%]", i > 0 && i < run.columns.length - 1 && "hidden sm:table-cell")}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {run.callers.map((c, i) => {
              const finished = i < done;
              const running = i === done;
              return (
                <tr key={c.name} className={cn("border-t border-border transition-colors", finished && !c.pass && "bg-danger/[0.04]")}>
                  <th scope="row" className="px-4 py-3 font-medium text-foreground sm:px-5">
                    {c.name}
                    <span className="mt-0.5 block font-mono text-[11px] font-normal text-muted-foreground sm:hidden">{c.accent}</span>
                  </th>
                  <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell sm:px-5">{c.accent}</td>
                  <td className="hidden px-4 py-3 font-mono text-[12px] text-muted-foreground sm:table-cell sm:px-5">{c.patience}</td>
                  <td className="hidden px-4 py-3 font-mono text-[12px] text-muted-foreground sm:table-cell sm:px-5">{c.interrupts}</td>
                  <td className="px-4 py-3 sm:px-5">
                    {finished ? (
                      <span className="flex items-center gap-3 motion-safe:animate-in motion-safe:fade-in">
                        <Verdict pass={c.pass} label={c.pass ? run.pass : run.fail} />
                        <span className={cn("hidden truncate text-[12px] sm:inline", c.pass ? "text-muted-foreground" : "text-foreground")}>{c.note}</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-3">
                        {running ? <LoaderCircle aria-hidden className="size-3.5 shrink-0 text-brand-600 motion-safe:animate-spin" /> : <span className="size-3.5 shrink-0" />}
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-brand-50">
                          <span
                            className={cn("block h-full origin-left rounded-full bg-brand-600 transition-transform duration-[850ms] ease-linear", running && play ? "scale-x-100" : "scale-x-0")}
                          />
                        </span>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
