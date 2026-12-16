"use client";

import { Lock, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { ClientStatus, WhiteLabelPage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";
import { BrandMark, THEME } from "./theme";

type Hero = WhiteLabelPage["hero"];

const STATUS: Record<ClientStatus, string> = {
  Active: "bg-brand-50 text-brand-700",
  Trial: "bg-paper text-ink-500 ring-1 ring-border",
  "Over plan": "bg-danger/10 text-danger",
};

/**
 * The agency console under a brand you pick (sample data). Swatches re-theme it at once: name, domain,
 * logo mark and colours. It cycles through the brands every 4 s while nobody is interacting with it
 * and it's on screen; never under reduced motion.
 */
export function BrandConsole({ h }: { h: Hero }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const onScreen = useInView(root, { amount: 0.3 });
  const reduced = usePrefersReducedMotion();
  const theme = h.themes[active]!;
  const t = THEME[theme.swatch];
  const c = h.console;

  useEffect(() => {
    if (reduced || held || touched || !onScreen) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % h.themes.length), 4000);
    return () => clearTimeout(id);
  }, [active, reduced, held, touched, onScreen, h.themes.length]);

  const maxBar = Math.max(...c.revenue.bars);

  return (
    <div ref={root} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-small text-white/60">{h.pickLabel}</span>
        <div className="flex gap-1 rounded-full border border-white/12 bg-white/[0.04] p-1 sm:gap-2 sm:p-1.5">
          {h.themes.map((th, i) => (
            <button
              key={th.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setTouched(true);
              }}
              className={cn(
                "flex items-center gap-1.5 rounded-full py-1.5 pr-2.5 pl-1.5 text-[12px] font-medium whitespace-nowrap transition-colors sm:gap-2 sm:pr-3.5 sm:text-[13px]",
                i === active ? "bg-white text-ink-950" : "text-white/70 hover:text-white",
              )}
            >
              <span aria-hidden className={cn("size-4 shrink-0 rounded-full ring-2 ring-white/40 sm:size-5", THEME[th.swatch].swatch)} />
              {th.name}
            </button>
          ))}
        </div>
      </div>

      <figure data-tone="white" className="mt-8 overflow-hidden rounded-[1.25rem] bg-white text-left text-foreground shadow-[0_60px_120px_-40px_rgb(0_0_0/0.8)] ring-1 ring-white/10">
        <figcaption className="sr-only">{`${h.label} ${theme.name}, ${theme.domain}.`}</figcaption>
        <div aria-hidden>
          {/* Browser bar with the brand's own domain */}
          <div className="flex items-center gap-3 border-b border-border bg-paper px-4 py-2.5">
            <span className="hidden gap-1.5 sm:flex">
              <span className="size-2.5 rounded-full bg-line" />
              <span className="size-2.5 rounded-full bg-line" />
              <span className="size-2.5 rounded-full bg-line" />
            </span>
            <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md bg-white px-4 py-1 font-mono text-[11px] text-ink-500 ring-1 ring-border sm:px-12">
              <Lock className="size-3 shrink-0" />
              <span key={theme.domain} className="truncate motion-safe:animate-in motion-safe:fade-in">
                {theme.domain}/clients
              </span>
            </span>
            <span className="hidden w-12 sm:block" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[12.5rem_minmax(0,1fr)]">
            {/* Sidebar */}
            <div className={cn("flex items-center gap-2.5 border-r px-4 py-3 transition-colors duration-500 md:flex-col md:items-stretch md:gap-1 md:py-4", t.side)}>
              <span className="flex items-center gap-2.5 md:mb-4 md:px-2">
                <BrandMark mark={theme.mark} className={t.mark} />
                <span key={theme.name} className={cn("font-display text-[15px] font-bold tracking-[-0.01em] transition-colors duration-500 motion-safe:animate-in motion-safe:fade-in", t.name)}>
                  {theme.name}
                </span>
              </span>
              {c.nav.map((n, i) => (
                <span key={n} className={cn("hidden rounded-lg px-2.5 py-1.5 text-[13px] transition-colors duration-500 md:block", i === 0 && t.sideActive)}>
                  {n}
                </span>
              ))}
            </div>

            {/* Main */}
            <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-[1.25rem] font-bold">{c.title}</span>
                <span className={cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors duration-500", t.button)}>
                  <Plus className="size-3.5" />
                  {c.action}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 lg:grid-cols-[1fr_1fr_1fr_1.5fr] lg:gap-3">
                {c.stats.map((s) => (
                  <div key={s.label} className="rounded-xl border border-border px-3 py-2.5">
                    <p className="truncate text-[10px] text-ink-500 sm:text-[11px]">{s.label}</p>
                    <p className="mt-1 font-display text-[1.125rem] font-bold sm:text-[1.5rem]">{s.value}</p>
                  </div>
                ))}
                <div className="col-span-3 flex items-end justify-between gap-4 rounded-xl border border-border px-3 py-2.5 lg:col-span-1">
                  <div>
                    <p className="text-[11px] text-ink-500">{c.revenue.label}</p>
                    <p className="mt-1 font-display text-[1.5rem] font-bold">{c.revenue.value}</p>
                    <p className="text-[11px] text-ink-500">{c.revenue.delta}</p>
                  </div>
                  <div className="flex h-12 items-end gap-1">
                    {c.revenue.bars.map((b, i) => (
                      <span
                        key={i}
                        style={{ height: `${(b / maxBar) * 100}%` }}
                        className={cn("w-2 rounded-t-[2px] transition-colors duration-500", i === c.revenue.bars.length - 1 ? t.bar : t.barSoft)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border">
                <table className="w-full text-left text-[12.5px]">
                  <thead className="bg-paper text-[11px] text-ink-500">
                    <tr>
                      {c.columns.map((col, i) => (
                        <th key={col} className={cn("px-3 py-2 font-medium", (i === 1 || i === 3) && "hidden sm:table-cell", i === 2 && "text-right")}>
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {c.clients.map((cl) => (
                      <tr key={cl.name} className="border-t border-border">
                        <td className="px-3 py-2.5 font-medium">{cl.name}</td>
                        <td className="hidden px-3 py-2.5 text-ink-500 sm:table-cell">{cl.agents}</td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums">{cl.minutes}</td>
                        <td className="hidden px-3 py-2.5 sm:table-cell">{cl.plan}</td>
                        <td className="px-3 py-2.5">
                          <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap", STATUS[cl.status])}>{cl.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </figure>
    </div>
  );
}
