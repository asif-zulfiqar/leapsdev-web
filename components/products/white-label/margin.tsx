"use client";

import { useId, useState } from "react";
import type { WhiteLabelPage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type Pricing = WhiteLabelPage["pricing"];
type Key = Pricing["editor"]["fields"][number]["key"];

const usd = (n: number, digits = 0) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits });

/**
 * The plan editor (price, included minutes, overage) and the margin it leaves on one client:
 * what the client pays you, minus the platform cost per minute (an example the visitor sets).
 */
export function MarginCalculator({ p }: { p: Pricing }) {
  const [plan, setPlan] = useState(p.editor.initial);
  const [used, setUsed] = useState(p.margin.usageRange.initial);
  const [cost, setCost] = useState(p.margin.initialCost);
  const id = useId();

  const overage = Math.max(0, used - plan.minutes) * plan.overage;
  const revenue = plan.price + overage;
  const platform = used * cost;
  const margin = revenue - platform;
  const set = (key: Key, value: string) => setPlan((v) => ({ ...v, [key]: Math.max(0, Number(value) || 0) }));

  const input = "w-full rounded-lg border border-input bg-white/[0.04] px-3 py-2.5 font-mono text-[15px] text-white tabular-nums outline-none focus:border-brand-300";

  return (
    <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 lg:grid-cols-2">
      {/* Plan editor */}
      <div className="rounded-[1.25rem] border border-white/12 bg-ink-800/50 p-6 sm:p-7">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[1.25rem] font-bold text-white">{p.editor.title}</h3>
          <p className="truncate font-mono text-[12px] text-white/50">{p.editor.client}</p>
        </div>
        <div className="mt-6 flex flex-col gap-4">
          {p.editor.fields.map((f) => (
            <div key={f.key}>
              <label htmlFor={`${id}-${f.key}`} className="text-small text-white/65">
                {f.label}
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                {f.prefix ? <span className="font-mono text-white/50">{f.prefix}</span> : null}
                <input
                  id={`${id}-${f.key}`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={f.key === "overage" ? 0.01 : f.key === "minutes" ? 100 : 1}
                  value={plan[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  className={input}
                />
                <span className="w-16 shrink-0 text-[13px] text-white/50">{f.suffix}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[13px] text-white/45">{p.editor.note}</p>
      </div>

      {/* Margin */}
      <div className="flex flex-col rounded-[1.25rem] border border-brand-300/40 bg-brand-700/15 p-6 sm:p-7">
        <h3 className="text-[1.25rem] font-bold text-white">{p.margin.title}</h3>
        <label htmlFor={`${id}-used`} className="mt-6 flex items-baseline justify-between text-small text-white/65">
          {p.margin.usage}
          <output htmlFor={`${id}-used`} className="font-mono text-white tabular-nums">
            {used.toLocaleString("en-US")}
          </output>
        </label>
        <input
          id={`${id}-used`}
          type="range"
          min={p.margin.usageRange.min}
          max={p.margin.usageRange.max}
          step={p.margin.usageRange.step}
          value={used}
          onChange={(e) => setUsed(Number(e.target.value))}
          className="mt-3 h-2 w-full cursor-pointer accent-brand-300"
        />
        <label htmlFor={`${id}-cost`} className="mt-5 text-small text-white/65">
          {p.margin.cost}
        </label>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="font-mono text-white/50">$</span>
          <input id={`${id}-cost`} type="number" inputMode="decimal" min={0} step={0.01} value={cost} onChange={(e) => setCost(Math.max(0, Number(e.target.value) || 0))} className={input} />
        </div>
        <p className="mt-1.5 text-[12px] text-white/45">{p.margin.costHint}</p>

        <dl className="mt-auto flex flex-col pt-6" aria-live="polite">
          <div className="flex justify-between border-t border-white/10 py-2.5 text-small">
            <dt className="text-white/65">{p.margin.rows.revenue}</dt>
            <dd className="font-mono text-white tabular-nums">{usd(revenue, 2)}</dd>
          </div>
          <div className="flex justify-between border-t border-white/10 py-2.5 text-small">
            <dt className="text-white/65">{p.margin.rows.platform}</dt>
            <dd className="font-mono text-white tabular-nums">−{usd(platform, 2)}</dd>
          </div>
          <div className="flex items-baseline justify-between border-t border-white/25 pt-4">
            <dt className="font-semibold text-white">{p.margin.rows.margin}</dt>
            <dd className={cn("font-display text-[2.25rem] leading-none font-bold tracking-[-0.03em] tabular-nums", margin < 0 ? "text-danger" : "text-brand-300")}>{usd(margin)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
