"use client";

import { Check, Minus } from "lucide-react";
import { useMemo, useState } from "react";
import type { InferencePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type C = InferencePage["catalog"];

/**
 * The planned model catalog as a table you can narrow: by layer (chips), streaming only (a toggle) and
 * where it runs (a segmented choice). The row count is announced as it changes.
 */
export function Catalog({ c, labelledBy }: { c: C; labelledBy: string }) {
  const layers = useMemo(() => [...new Set(c.rows.map((r) => r.layer))], [c.rows]);
  const [layer, setLayer] = useState<string | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [deploy, setDeploy] = useState<string | null>(null);

  const rows = c.rows.filter((r) => (!layer || r.layer === layer) && (!streaming || r.streaming) && (!deploy || r.deploy.includes(deploy)));

  return (
    <div className="flex flex-col gap-5">
      {/* Filters */}
      <div className="flex flex-col gap-4">
        <div role="group" aria-label={c.layerLabel} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
          <Chip on={layer === null} onClick={() => setLayer(null)}>
            {c.layerAll}
          </Chip>
          {layers.map((l) => (
            <Chip key={l} on={layer === l} onClick={() => setLayer(layer === l ? null : l)}>
              {l}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <button
            type="button"
            aria-pressed={streaming}
            onClick={() => setStreaming((s) => !s)}
            className="flex items-center gap-2.5 rounded-full py-1.5 pr-1 font-mono text-[12px] text-white/75 hover:text-white"
          >
            <span aria-hidden className={cn("relative h-4 w-7 rounded-full border transition-colors", streaming ? "border-brand-300 bg-brand-600" : "border-white/25 bg-white/5")}>
              <span className={cn("absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-white transition-[left] duration-200", streaming ? "left-[14px]" : "left-[2px]")} />
            </span>
            {c.streamingOnly}
          </button>
          <div role="group" aria-label={c.deployLabel} className="flex items-center rounded-full border border-white/12 p-0.5">
            {[null, ...c.deployOptions].map((d) => (
              <button
                key={d ?? "all"}
                type="button"
                aria-pressed={deploy === d}
                onClick={() => setDeploy(d)}
                className={cn("rounded-full px-3 py-1 font-mono text-[12px] transition-colors", deploy === d ? "bg-white text-ink-950" : "text-white/60 hover:text-white")}
              >
                {d ?? c.deployAll}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[12px] border border-white/12">
        <table aria-labelledby={labelledBy} className="w-full text-left">
          <thead className="bg-white/[0.03] font-mono text-[11px] text-white/45">
            <tr>
              <th scope="col" className="hidden px-5 py-3 font-normal sm:table-cell">
                {c.columns[0]}
              </th>
              <th scope="col" className="px-4 py-3 font-normal sm:px-5">
                {c.columns[1]}
              </th>
              <th scope="col" className="px-3 py-3 font-normal sm:px-5">
                {c.columns[2]}
              </th>
              <th scope="col" className="hidden px-5 py-3 font-normal sm:table-cell">
                {c.columns[3]}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.layer + r.type} className="border-t border-white/[0.08] motion-safe:animate-in motion-safe:fade-in">
                <td className="hidden px-5 py-3.5 font-mono text-[12.5px] text-white/50 sm:table-cell">{r.layer}</td>
                <td className="px-4 py-3.5 sm:px-5">
                  <span className="block font-mono text-[11px] text-white/45 sm:hidden">{r.layer}</span>
                  <span className="block text-[14px] font-medium text-white sm:text-[15px]">{r.type}</span>
                  <Runs on={r.deploy} all={c.deployOptions} className="mt-2 sm:hidden" />
                </td>
                <td className="px-3 py-3.5 sm:px-5">
                  {r.streaming ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-brand-300">
                      <Check aria-hidden className="size-3.5" />
                      {c.yes}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-white/40">
                      <Minus aria-hidden className="size-3.5" />
                      {c.no}
                    </span>
                  )}
                </td>
                <td className="hidden px-5 py-3.5 sm:table-cell">
                  <Runs on={r.deploy} all={c.deployOptions} />
                </td>
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr className="border-t border-white/[0.08]">
                <td colSpan={4} className="px-5 py-8 text-center text-small text-white/55">
                  {c.empty}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-1 font-mono text-[12px] text-white/45 sm:flex-row sm:justify-between">
        <p aria-live="polite">{c.count.replace("{n}", String(rows.length))}</p>
        <p>{c.note}</p>
      </div>
    </div>
  );
}

function Runs({ on, all, className }: { on: string[]; all: string[]; className?: string }) {
  return (
    <span className={cn("flex flex-wrap gap-1.5", className)}>
      {all.map((d) => (
        <span
          key={d}
          className={cn(
            "rounded-[5px] border px-1.5 py-0.5 font-mono text-[11px]",
            on.includes(d) ? "border-white/20 text-white/80" : "border-dashed border-white/10 text-white/20 line-through",
          )}
        >
          {d}
        </span>
      ))}
    </span>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] whitespace-nowrap transition-colors",
        on ? "border-brand-300 bg-brand-300 text-ink-950" : "border-white/15 text-white/70 hover:border-white/35 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}
