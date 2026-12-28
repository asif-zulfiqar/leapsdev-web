"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { ProductShot } from "@/components/ui/product-shot";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { Screen } from "@/content/screens";
import { cn } from "@/lib/utils";

/** How long each screen stays before the next one, until the visitor picks a tab. */
const ADVANCE_MS = 6000;

/**
 * Real app screens behind tabs, on one signal panel that they run off the bottom of (homepage, Opsode page).
 * Tabs follow the WAI-ARIA tabs pattern (arrow keys, Home, End).
 * The tabs advance by themselves until the visitor picks one. They hold while the panel is off screen, or
 * while the pointer or keyboard focus is on it, and never advance under reduced motion.
 */
export function ScreenTabs({ screens, label }: { screens: Screen[]; label: string }) {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [held, setHeld] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.4 });
  const reduced = usePrefersReducedMotion();
  const base = useId();
  const count = screens.length;

  const advancing = !picked && !held && !reduced && inView && count > 1;
  useEffect(() => {
    if (!advancing) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % count), ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [advancing, active, count]);

  // On phones the row scrolls: keep the active tab in it. Scrolls the row only, never the page.
  useEffect(() => {
    const row = list.current;
    const tab = tabs.current[active];
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reduced ? "instant" : "smooth" });
  }, [active, reduced]);

  if (count === 0) return null;

  const pick = (i: number) => {
    setPicked(true);
    setActive(i);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = { ArrowRight: (i + 1) % count, ArrowLeft: (i - 1 + count) % count, Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    pick(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        className="relative -mx-gutter mt-10 flex overflow-x-auto px-gutter py-1 [scrollbar-width:none] sm:mt-12"
      >
        <div role="presentation" className="mx-auto flex w-max gap-1">
          {screens.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${s.id}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel-${s.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "h-11 shrink-0 rounded-full px-5 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                i === active ? "bg-highlight text-highlight-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {s.tab}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={stage}
        className="relative isolate mt-6 overflow-hidden bg-ink px-gutter pt-10 max-sm:-mx-gutter sm:mt-8 sm:rounded-panel sm:px-12 sm:pt-14 lg:px-20 lg:pt-20"
      >
        {/* Upside down, so the brightest signal lies above the screen and not behind it */}
        <AtmosphereBg image="aura-signal" fade="none" className="-scale-y-100" sizes="(min-width: 1488px) 1360px, 100vw" />
        {/* The four screens share one cell. The panel cuts them off before their last rows. */}
        <div className="-mb-6 grid sm:-mb-[7%]">
          {screens.map((s, i) => {
            const on = i === active;
            return (
              <div
                key={s.id}
                role="tabpanel"
                id={`${base}-panel-${s.id}`}
                aria-labelledby={`${base}-tab-${s.id}`}
                aria-hidden={!on}
                inert={!on}
                // The new screen fades in over the old one, which only then goes: the panel never shows through.
                className={cn(
                  "col-start-1 row-start-1 motion-reduce:transition-none",
                  on ? "z-10 opacity-100 transition-opacity duration-200" : "z-0 opacity-0 transition-opacity delay-200 duration-0",
                )}
              >
                <ProductShot src={s.src} alt={s.alt} width={3200} height={1760} crop={s.crop} sizes="(min-width: 1488px) 1200px, 100vw" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
