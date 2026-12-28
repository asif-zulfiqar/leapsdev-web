"use client";

import { useId, useState } from "react";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import type { WhiteLabelPage } from "@/content/product-pages/types";

type Pricing = WhiteLabelPage["pricing"];
type Key = Pricing["editor"]["fields"][number]["key"];

const usd = (n: number, digits = 0) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits });

const input =
  "h-12 w-full min-w-0 rounded-control border border-input bg-foreground/5 px-4 text-body text-foreground tabular-nums transition-colors hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/**
 * The plan editor (price, included minutes, overage) and the margin it leaves on one client:
 * what the client pays you, minus the platform cost per minute (which the visitor sets).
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
  const range = p.margin.usageRange;
  const set = (key: Key, value: string) => setPlan((v) => ({ ...v, [key]: Math.max(0, Number(value) || 0) }));

  return (
    <div className="mt-visual grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
      {/* What you set */}
      <div className="flex flex-col gap-8 rounded-large border border-border bg-card p-6 sm:p-9">
        <h3 className="text-h3 text-foreground">{p.editor.title}</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {p.editor.fields.map((f, i) => (
            <Field key={f.key} id={`${id}-${f.key}`} label={f.label} prefix={f.prefix} suffix={f.suffix} className={i === 0 ? "sm:col-span-2" : undefined}>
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
            </Field>
          ))}
        </div>
        <div className="border-t border-border pt-8">
          <Field id={`${id}-cost`} label={p.margin.cost} prefix="$">
            <input id={`${id}-cost`} type="number" inputMode="decimal" min={0} step={0.01} value={cost} onChange={(e) => setCost(Math.max(0, Number(e.target.value) || 0))} className={input} />
          </Field>
          <p className="mt-3 text-small text-muted-foreground">{p.margin.costHint}</p>
        </div>
      </div>

      {/* What it leaves you */}
      <div className="relative isolate flex flex-col gap-8 overflow-hidden rounded-large p-6 sm:p-9">
        <AtmosphereBg image="aura-signal" fade="none" wash sizes="(min-width: 1024px) 600px, 100vw" />
        <div className="flex flex-col">
          <h3 className="text-h3 text-foreground">{p.margin.title}</h3>
          <p aria-live="polite" className="mt-6 font-display text-[clamp(4rem,8vw,7rem)] leading-[0.85] font-medium tracking-[-0.05em] text-foreground tabular-nums">
            {usd(margin)}
          </p>
        </div>
        <div className="mt-auto">
          <label htmlFor={`${id}-used`} className="flex items-baseline justify-between gap-4 text-body text-foreground">
            {p.margin.usage}
            <output htmlFor={`${id}-used`} className="text-foreground tabular-nums">
              {used.toLocaleString("en-US")}
            </output>
          </label>
          <input
            id={`${id}-used`}
            type="range"
            min={range.min}
            max={range.max}
            step={range.step}
            value={used}
            onChange={(e) => setUsed(Number(e.target.value))}
            // White on the signal panel, where a signal fill would not show
            className="range-signal mt-2 w-full [--border:color-mix(in_oklab,var(--color-white)_35%,transparent)] [--card:transparent] [--color-signal:var(--color-white)]"
            style={{ "--fill": ((used - range.min) / (range.max - range.min)).toFixed(4) } as React.CSSProperties}
          />
        </div>
        <dl className="flex flex-col text-body">
          {[
            [p.margin.rows.revenue, usd(revenue, 2)],
            [p.margin.rows.platform, `−${usd(platform, 2)}`],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-t border-white/25 py-3.5 last:pb-0">
              <dt className="text-foreground">{label}</dt>
              <dd className="text-foreground tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function Field({ id, label, prefix, suffix, className, children }: { id: string; label: string; prefix?: string; suffix?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-body text-muted-foreground">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-2.5 text-body text-muted-foreground">
        {prefix ? <span>{prefix}</span> : null}
        {children}
        {suffix ? <span className="shrink-0">{suffix}</span> : null}
      </div>
    </div>
  );
}
