"use client";

import { Check, Minus } from "lucide-react";
import { useMemo, useState } from "react";
import type { InferencePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type C = InferencePage["catalog"];

/**
 * The planned model catalog as a hairline table you can narrow: by layer (chips), streaming only (a switch)
 * and where it runs (a segmented choice). The row count is announced as it changes.
 */
export function Catalog({ c, labelledBy }: { c: C; labelledBy: string }) {
  const layers = useMemo(() => [...new Set(c.rows.map((r) => r.layer))], [c.rows]);
  const [layer, setLayer] = useState<string | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [deploy, setDeploy] = useState<string | null>(null);

  const rows = c.rows.filter((r) => (!layer || r.layer === layer) && (!streaming || r.streaming) && (!deploy || r.deploy.includes(deploy)));

  return (
    <div className="mt-visual">
      {/* Filters: the layers on one row, the two narrower choices under them */}
      <div className="flex flex-col gap-5">
        <div role="group" aria-label={c.layerLabel} className="-mx-gutter flex gap-1.5 overflow-x-auto px-gutter py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          <Chip on={layer === null} onClick={() => setLayer(null)}>
            {c.layerAll}
          </Chip>
          {layers.map((l) => (
            <Chip key={l} on={layer === l} onClick={() => setLayer(layer === l ? null : l)}>
              {l}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 sm:flex-row-reverse sm:justify-end">
          <button
            type="button"
            aria-pressed={streaming}
            onClick={() => setStreaming((s) => !s)}
            className="flex h-11 items-center gap-3 text-small font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span aria-hidden className={cn("relative h-6 w-10 rounded-full transition-colors duration-200", streaming ? "bg-highlight" : "bg-foreground/20")}>
              <span className={cn("absolute top-1 size-4 rounded-full bg-white transition-[left] duration-200", streaming ? "left-5" : "left-1")} />
            </span>
            {c.streamingOnly}
          </button>
          <div role="group" aria-label={c.deployLabel} className="flex items-center rounded-full bg-carbon p-1">
            {[null, ...c.deployOptions].map((d) => (
              <button
                key={d ?? "all"}
                type="button"
                aria-pressed={deploy === d}
                onClick={() => setDeploy(d)}
                className={cn(
                  "h-9 rounded-full px-4 text-small font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  deploy === d ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {d ?? c.deployAll}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table: the model type is the row's title */}
      <table aria-labelledby={labelledBy} className="mt-10 w-full border-b border-border text-left">
        <thead className="text-small text-muted-foreground">
          <tr>
            <th scope="col" className="pb-4 font-normal">
              {c.columns[1]}
            </th>
            <th scope="col" className="hidden pb-4 font-normal sm:table-cell">
              {c.columns[0]}
            </th>
            <th scope="col" className="pb-4 font-normal">
              {c.columns[2]}
            </th>
            <th scope="col" className="hidden pb-4 font-normal sm:table-cell">
              {c.columns[3]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.layer + r.type} className="border-t border-border">
              <td className="py-4 pr-4 font-display text-[1.25rem] leading-snug font-medium tracking-[-0.015em] text-foreground">
                {r.type}
                <span className="mt-1 block font-sans text-small font-normal tracking-normal text-muted-foreground sm:hidden">
                  {r.layer}, <span className="inline-block whitespace-nowrap">{r.deploy.join(" / ")}</span>
                </span>
              </td>
              <td className="hidden py-4 pr-4 text-body text-muted-foreground sm:table-cell">{r.layer}</td>
              <td className="w-28 py-4 pr-4 text-body sm:w-40">
                <span className={cn("inline-flex items-center gap-2", r.streaming ? "text-foreground" : "text-muted-foreground")}>
                  {r.streaming ? <Check aria-hidden className="size-4" /> : <Minus aria-hidden className="size-4" />}
                  {r.streaming ? c.yes : c.no}
                </span>
              </td>
              <td className="hidden w-52 py-4 text-body text-foreground sm:table-cell">{r.deploy.join(" / ")}</td>
            </tr>
          ))}
          {rows.length === 0 ? (
            <tr className="border-t border-border">
              <td colSpan={4} className="py-14 text-center text-body text-muted-foreground">
                {c.empty}
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
      <div className="mt-6 flex flex-col gap-1 text-small text-muted-foreground sm:flex-row sm:justify-between">
        <p aria-live="polite">{c.count.replace("{n}", String(rows.length))}</p>
        <p>{c.note}</p>
      </div>
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "h-10 shrink-0 rounded-full px-4 text-small font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        on ? "bg-highlight text-highlight-foreground" : "bg-carbon text-foreground/80 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
