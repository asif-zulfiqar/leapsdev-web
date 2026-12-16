"use client";

import { Check } from "lucide-react";
import { useId, useState } from "react";
import { CtaLink } from "@/components/ui/cta-link";
import type { OpsodePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type Pricing = OpsodePage["pricing"];

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/**
 * Two plans side by side and a calculator: call minutes × each plan's per-minute rate = the Opsode fee.
 * Rates come from the plans (prices as listed on opsode.com); provider usage is billed separately.
 */
export function OpsodePricing({ p }: { p: Pricing }) {
  const [minutes, setMinutes] = useState(p.calculator.initial);
  const id = useId();

  return (
    <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-6">
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {p.plans.map((plan) => (
          <li
            key={plan.name}
            className={cn(
              "flex flex-col rounded-[1.25rem] border p-6 sm:p-7",
              plan.featured ? "border-brand-300/50 bg-brand-700/15" : "border-white/12 bg-white/[0.03]",
            )}
          >
            <h3 className="text-[1.25rem] font-bold tracking-[-0.01em] text-white">{plan.name}</h3>
            <p className="mt-1.5 min-h-[2.8em] text-small text-white/60">{plan.body}</p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-[clamp(3rem,5vw,4rem)] leading-none font-bold tracking-[-0.045em] text-white">{plan.price}</span>
              <span className="text-small text-white/60">{plan.unit}</span>
            </p>
            <ul className="mt-6 flex flex-1 flex-col gap-2.5 border-t border-white/10 pt-6">
              {plan.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-small text-white/85">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-300" />
                  {item}
                </li>
              ))}
            </ul>
            <CtaLink cta={plan.cta} size="lg" className="mt-7 w-full rounded-full" />
          </li>
        ))}
      </ul>

      <div className="flex flex-col rounded-[1.25rem] border border-white/12 bg-ink-800/60 p-6 sm:p-7">
        <h3 className="text-[1.25rem] font-bold tracking-[-0.01em] text-white">{p.calculator.label}</h3>
        <label htmlFor={id} className="mt-6 flex items-baseline justify-between gap-3 text-small text-white/60">
          {p.calculator.minutes}
          <output htmlFor={id} className="font-mono text-[1.125rem] text-white tabular-nums">
            {minutes.toLocaleString("en-US")}
          </output>
        </label>
        <input
          id={id}
          type="range"
          min={p.calculator.min}
          max={p.calculator.max}
          step={p.calculator.step}
          value={minutes}
          onChange={(e) => setMinutes(Number(e.target.value))}
          className="mt-4 h-2 w-full cursor-pointer accent-brand-300"
        />
        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-white/40">
          <span>{p.calculator.min.toLocaleString("en-US")}</span>
          <span>{p.calculator.max.toLocaleString("en-US")}</span>
        </div>
        <dl className="mt-auto flex flex-col gap-3 pt-8" aria-live="polite">
          {p.plans.map((plan) => (
            <div key={plan.name} className="flex items-baseline justify-between gap-3 border-t border-white/10 pt-3">
              <dt className="text-small text-white/70">
                {p.calculator.fee}, {plan.name}
              </dt>
              <dd className="font-display text-[1.5rem] font-bold text-white tabular-nums">
                {usd(minutes * plan.rate)}
                <span className="ml-1 font-sans text-[12px] font-normal text-white/50">{p.calculator.perMonth}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
