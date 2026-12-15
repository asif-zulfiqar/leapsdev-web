"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ServiceVisual } from "@/components/services/service-visual";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import type { ServiceVisualKey } from "@/content/types";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

type Row = {
  id: string;
  name: string;
  line: string;
  icon: IconKey;
  visual: ServiceVisualKey;
  services: { name: string; href: string }[];
};

const SIZE = { w: 320, h: 240 }; // follower card
const EASE = 0.18; // share of the remaining distance covered each frame

/**
 * Big-type rows. On devices with a fine pointer, hovering (or keyboard-focusing) a row shows the group's
 * animated diagram in a dark card that eases after the cursor (a small rAF loop, no animation library).
 * Touch devices get the group's icon in each row instead.
 */
export function ServicesIndexRows({ rows }: { rows: Row[] }) {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const follower = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  // Ease the follower toward the cursor while a row is active.
  useEffect(() => {
    if (active === null) return;
    let raf = 0;
    const tick = () => {
      const k = reduced ? 1 : EASE;
      pos.current.x += (target.current.x - pos.current.x) * k;
      pos.current.y += (target.current.y - pos.current.y) * k;
      if (follower.current)
        follower.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced]);

  const place = (cx: number, cy: number, jump = false) => {
    target.current = { x: cx + 24, y: cy - SIZE.h / 2 };
    if (jump) pos.current = { ...target.current };
  };
  const current = active !== null ? rows[active] : undefined;
  // The photo is portalled to <body>: the section uses content-visibility (paint containment),
  // which would otherwise turn position: fixed into "fixed to the section".
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  return (
    <>
      <ul
        className="mt-12 border-b border-border sm:mt-16"
        onMouseLeave={() => setActive(null)}
      >
        {rows.map((row, i) => (
          <li
            key={row.id}
            onMouseEnter={(e) => {
              place(e.clientX, e.clientY, active === null);
              setActive(i);
            }}
            onMouseMove={(e) => place(e.clientX, e.clientY)}
            onFocus={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              place(r.left + r.width * 0.42, r.top + r.height / 2, true);
              setActive(i);
            }}
            onBlur={() => setActive(null)}
            className="group grid grid-cols-1 gap-x-10 gap-y-4 border-t border-border py-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-center lg:py-10"
          >
            <div className="flex items-center gap-4">
              {/* Touch devices: the group's icon instead of the cursor card */}
              <span className="hidden size-12 shrink-0 place-items-center rounded-xl bg-ink-950 text-brand-300 pointer-coarse:grid">
                <Icon name={row.icon} className="size-6" />
              </span>
              <div>
                <h3
                  className={cn(
                    "font-display text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.02] font-bold tracking-[-0.03em] transition-colors duration-300",
                    active === null || active === i
                      ? "text-foreground"
                      : "text-foreground/30",
                  )}
                >
                  {row.name}
                </h3>
                <p className="mt-2 max-w-[44ch] text-small text-muted-foreground">
                  {row.line}
                </p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
              {row.services.map((s) => (
                <li key={s.href}>
                  <SmartLink
                    href={s.href}
                    className="text-small font-medium text-foreground/80 underline-offset-4 hover:text-link hover:underline"
                  >
                    {s.name}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {/* The cursor card: fine pointers only, never on touch; invisible until a row is active */}
      {mounted
        ? createPortal(
            <div
              ref={follower}
              aria-hidden
              className={cn(
                "pointer-events-none fixed top-0 left-0 z-40 hidden overflow-hidden rounded-2xl bg-ink-950 p-4 shadow-[0_30px_60px_-20px_color-mix(in_oklab,var(--color-ink-950)_55%,transparent)] transition-opacity duration-300 will-change-transform pointer-fine:block",
                current ? "opacity-100" : "opacity-0",
              )}
              style={{ width: SIZE.w, height: SIZE.h }}
            >
              {current ? (
                <div key={current.id} data-tone="dark" className="size-full bg-transparent motion-safe:animate-in motion-safe:fade-in">
                  <ServiceVisual visual={current.visual} className="size-full" />
                </div>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

const subscribeNoop = () => () => {};
