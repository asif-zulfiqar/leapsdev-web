"use client";

import { useId, useState } from "react";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { SmartLink } from "@/components/ui/smart-link";
import { pricingSection as copy } from "@/content/landing";
import { cn } from "@/lib/utils";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const count = new Intl.NumberFormat("en-US");
const rate = (r: number) => `$${r.toFixed(Math.round(r * 1000) % 10 === 0 ? 2 : 3)}`;

/**
 * Pricing you can check (REDESIGN-V2: split). Left: the heading, then the monthly minutes as the big number
 * over its slider. Right: each platform's fee at that volume in one white card, with a bar on one linear
 * scale (the highest fee at the slider's maximum), so all three grow as you drag. Opsode's bar is the cobalt
 * fill and its number the only one in ink. Under it, Opsode's two plan prices. Platform fee only, rates as
 * published; the note says so. Light section, with a hairline where it meets the light section above.
 */
export function Pricing() {
  const [minutes, setMinutes] = useState(copy.initial);
  const sliderId = useId();
  if (copy.rows.length === 0) return null;
  const titleId = `${copy.id}-title`;
  const scale = copy.max * Math.max(...copy.rows.map((r) => r.rate));
  const fill = ((minutes - copy.min) / (copy.max - copy.min)) * 100;

  return (
    <section id={copy.id} data-tone="paper" aria-labelledby={titleId} className="cv-auto relative isolate border-t border-border">
      <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 xl:gap-24">
        <div className="flex flex-col justify-between gap-12">
          <div className="flex flex-col gap-head">
            <h2 id={titleId} className="text-h2 text-foreground">
              {copy.title}
            </h2>
            <p className="max-w-[32rem] text-body text-muted-foreground">{copy.lede}</p>
          </div>

          {/* The slider */}
          <div className="flex flex-col">
            <label htmlFor={sliderId} className="text-small text-muted-foreground">
              {copy.minutesLabel}
            </label>
            <output
              htmlFor={sliderId}
              className="mt-3 font-display text-[clamp(4rem,7.5vw,6.5rem)] leading-none font-medium tracking-[-0.05em] text-foreground tabular-nums"
            >
              {count.format(minutes)}
            </output>
            <input
              id={sliderId}
              type="range"
              min={copy.min}
              max={copy.max}
              step={copy.step}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              aria-valuetext={`${count.format(minutes)} minutes`}
              className="range-cobalt mt-5 w-full"
              style={{ "--fill": (fill / 100).toFixed(4) } as React.CSSProperties}
            />
            <div aria-hidden className="mt-1 flex justify-between text-small text-muted-foreground tabular-nums">
              <span>{count.format(copy.min)}</span>
              <span>{count.format(copy.max)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* The fees */}
          <div className="rounded-large border border-border bg-white p-6 sm:p-8">
            <ul aria-live="polite" className="flex flex-col gap-8">
              {copy.rows.map((row) => {
                const fee = minutes * row.rate;
                return (
                  <li key={row.name} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <p className="flex items-baseline justify-between gap-6 font-display">
                        <span className="text-h3 text-foreground">{row.name}</span>
                        <span
                          className={cn(
                            "text-[2rem] leading-none font-medium tracking-[-0.035em] tabular-nums sm:text-[2.5rem]",
                            row.ours ? "text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {money.format(fee)}
                        </span>
                      </p>
                      <p className="flex items-baseline justify-between gap-3 text-[0.8125rem] text-muted-foreground sm:text-small">
                        <span>
                          {rate(row.rate)} {copy.perMinute} {row.basis}
                        </span>
                        <span className="shrink-0">{copy.perMonth}</span>
                      </p>
                    </div>
                    <div aria-hidden className="h-3 rounded-full bg-linen/60">
                      <div
                        className={cn(
                          "h-full rounded-full transition-[width] duration-300 ease-out-quart motion-reduce:transition-none",
                          row.ours ? "bg-highlight" : "bg-fog",
                        )}
                        style={{ width: `${Math.max(2.5, (fee / scale) * 100)}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-small text-muted-foreground">{copy.note}</p>
              <SmartLink
                href={copy.link.href}
                className="w-fit shrink-0 text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] transition-colors hover:decoration-current"
              >
                {copy.link.label}
              </SmartLink>
            </div>
          </div>

          {/* The two plans */}
          <ul className="grid grid-cols-2 gap-4">
            {copy.plans.map((plan) => (
              <li
                key={plan.name}
                data-tone={plan.featured ? "dark" : undefined}
                className={cn(
                  "relative isolate flex flex-col gap-5 overflow-hidden rounded-card p-5 sm:p-6",
                  plan.featured ? "text-white" : "border border-border bg-white text-foreground",
                )}
              >
                {plan.featured ? <AtmosphereBg image="aura-cobalt" fade="none" position="100% 80%" sizes="(min-width: 1024px) 310px, 50vw" /> : null}
                <span className="text-small">{plan.name}</span>
                <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="font-display text-[2rem] leading-none font-medium tracking-[-0.035em] tabular-nums sm:text-[2.5rem]">{plan.price}</span>
                  <span className={cn("text-small", plan.featured ? "text-white" : "text-muted-foreground")}>{plan.unit}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
