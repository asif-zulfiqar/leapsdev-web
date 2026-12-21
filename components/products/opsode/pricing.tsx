"use client";

import { Check } from "lucide-react";
import { useId, useState } from "react";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { CtaLink } from "@/components/ui/cta-link";
import type { OpsodePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type Pricing = OpsodePage["pricing"];

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/**
 * Two plans side by side, then the calculator across the full width: call minutes × each plan's per-minute
 * rate = the Opsode fee. Rates come from the plans (prices as listed on opsode.com); provider usage is
 * billed separately.
 */
export function OpsodePricing({ p }: { p: Pricing }) {
  const [minutes, setMinutes] = useState(p.calculator.initial);
  const id = useId();
  const calc = p.calculator;
  const fill = (minutes - calc.min) / (calc.max - calc.min);

  return (
    <div className="mt-visual flex flex-col gap-4 lg:gap-5">
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
        {p.plans.map((plan) => (
          <li
            key={plan.name}
            className={cn(
              "relative isolate flex flex-col gap-10 overflow-hidden rounded-large p-6 sm:p-9",
              !plan.featured && "border border-border bg-card",
            )}
          >
            {plan.featured ? <AtmosphereBg image="aura-cobalt" fade="none" position="100% 100%" sizes="(min-width: 768px) 600px, 100vw" /> : null}
            <div>
              <h3 className="text-h3 text-foreground">{plan.name}</h3>
              <p className={cn("mt-2 max-w-[36ch] text-body", plan.featured ? "text-foreground" : "text-muted-foreground")}>{plan.body}</p>
            </div>
            <p className="flex items-baseline gap-3">
              <span className="font-display text-[clamp(4rem,7.5vw,6.5rem)] leading-[0.85] font-medium tracking-[-0.05em] text-foreground tabular-nums">{plan.price}</span>
              <span className={cn("text-body", plan.featured ? "text-foreground" : "text-muted-foreground")}>{plan.unit}</span>
            </p>
            <ul className="flex flex-1 flex-col gap-3">
              {plan.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-body text-foreground">
                  <Check aria-hidden className="mt-1 size-4.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <CtaLink cta={plan.cta} size="lg" className="w-full border-white/20 sm:w-fit" />
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-10 rounded-large border border-border bg-card p-6 sm:p-9 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col">
          <h3 className="text-h3 text-foreground">{calc.label}</h3>
          <label htmlFor={id} className="mt-8 flex items-baseline justify-between gap-4 text-body text-muted-foreground">
            {calc.minutes}
            <output htmlFor={id} className="font-display text-[2.5rem] leading-none font-medium tracking-[-0.035em] text-foreground tabular-nums">
              {minutes.toLocaleString("en-US")}
            </output>
          </label>
          <input
            id={id}
            type="range"
            min={calc.min}
            max={calc.max}
            step={calc.step}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="range-cobalt mt-3 w-full"
            style={{ "--fill": fill.toFixed(4) } as React.CSSProperties}
          />
          <div aria-hidden className="flex justify-between text-small text-muted-foreground tabular-nums">
            <span>{calc.min.toLocaleString("en-US")}</span>
            <span>{calc.max.toLocaleString("en-US")}</span>
          </div>
        </div>
        <dl className="flex flex-col justify-end" aria-live="polite">
          {p.plans.map((plan) => (
            <div key={plan.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-5 last:pb-0">
              <dt className="text-body text-muted-foreground">
                {calc.fee}, {plan.name}
              </dt>
              <dd className="font-display text-[2.5rem] leading-none font-medium tracking-[-0.035em] text-foreground tabular-nums">
                {usd(minutes * plan.rate)}
                <span className="ml-2 font-sans text-small font-normal tracking-normal text-muted-foreground">{calc.perMonth}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
