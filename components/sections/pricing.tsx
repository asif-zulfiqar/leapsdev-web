"use client";

import { useId, useState } from "react";
import { Container } from "@/components/ui/container";
import { SmartLink } from "@/components/ui/smart-link";
import { pricingSection as copy } from "@/content/landing";
import { cn } from "@/lib/utils";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const count = new Intl.NumberFormat("en-US");
const rate = (r: number) => `$${r.toFixed(Math.round(r * 1000) % 10 === 0 ? 2 : 3)}`;

/**
 * Pricing you can check (DESIGN-BRIEF §7.11). Left: the heading and one slider for monthly minutes. Right:
 * each platform's fee at that volume, with a bar on one linear scale (the highest fee at the slider's
 * maximum), so all three grow as you drag. Opsode's bar is the cobalt fill. Platform fee only, rates as
 * published; the note says so. Bars resize with a short transition (none under reduced motion).
 */
export function Pricing() {
  const [minutes, setMinutes] = useState(copy.initial);
  const sliderId = useId();
  if (copy.rows.length === 0) return null;
  const titleId = `${copy.id}-title`;
  const scale = copy.max * Math.max(...copy.rows.map((r) => r.rate));
  const fill = ((minutes - copy.min) / (copy.max - copy.min)) * 100;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 xl:gap-24">
        <div className="flex flex-col">
          <h2 id={titleId} className="text-h2 text-balance text-foreground">
            {copy.title}
          </h2>
          <p className="mt-6 max-w-[32rem] text-lede text-muted-foreground">{copy.lede}</p>

          {/* The slider */}
          <div className="mt-12 flex flex-col gap-4">
            <div className="flex items-end justify-between gap-4">
              <label htmlFor={sliderId} className="text-small font-medium text-muted-foreground">
                {copy.minutesLabel}
              </label>
              <output
                htmlFor={sliderId}
                className="font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-none font-semibold tracking-[-0.04em] text-foreground tabular-nums"
              >
                {count.format(minutes)}
              </output>
            </div>
            <input
              id={sliderId}
              type="range"
              min={copy.min}
              max={copy.max}
              step={copy.step}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              aria-valuetext={`${count.format(minutes)} minutes`}
              className="range-cobalt w-full"
              style={{ "--fill": (fill / 100).toFixed(4) } as React.CSSProperties}
            />
            <div aria-hidden className="flex justify-between font-mono text-[0.75rem] text-muted-foreground tabular-nums">
              <span>{count.format(copy.min)}</span>
              <span>{count.format(copy.max)}</span>
            </div>
          </div>
        </div>

        {/* The fees */}
        <div className="flex flex-col rounded-frame bg-carbon p-6 ring-1 ring-graphite sm:p-8">
          <ul aria-live="polite" className="flex flex-col">
            {copy.rows.map((row, i) => {
              const fee = minutes * row.rate;
              return (
                <li key={row.name} className={cn("flex flex-col gap-4 py-6", i > 0 && "border-t border-graphite", i === 0 && "pt-0")}>
                  <div className="flex items-end justify-between gap-6">
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.02em] text-foreground">{row.name}</span>
                      <span className="font-mono text-[0.75rem] text-muted-foreground">
                        {rate(row.rate)} {copy.perMinute} {row.basis}
                      </span>
                    </div>
                    <p className="shrink-0 text-right">
                      <span className="block font-display text-[1.75rem] leading-none font-semibold tracking-[-0.035em] text-foreground tabular-nums sm:text-[2.125rem]">
                        {money.format(fee)}
                      </span>
                      <span className="mt-1.5 block text-[0.8125rem] text-muted-foreground">{copy.perMonth}</span>
                    </p>
                  </div>
                  <div aria-hidden className="h-2.5 rounded-full bg-ink">
                    <div
                      className={cn(
                        "h-full rounded-full transition-[width] duration-300 ease-out-quart motion-reduce:transition-none",
                        row.ours ? "bg-highlight" : "bg-stone/45",
                      )}
                      style={{ width: `${Math.max(1.5, (fee / scale) * 100)}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-col gap-3 border-t border-graphite pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.8125rem] text-muted-foreground">{copy.note}</p>
            <SmartLink
              href={copy.link.href}
              className="w-fit text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] transition-colors hover:decoration-current"
            >
              {copy.link.label}
            </SmartLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
