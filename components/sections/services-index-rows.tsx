"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { SmartLink } from "@/components/ui/smart-link";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type Img = { src: string; srcSet: string; alt: string } | null;
type Row = {
  id: string;
  name: string;
  line: string;
  image: Img;
  services: { name: string; href: string }[];
};

const SIZE = { w: 288, h: 196 }; // follower image
const EASE = 0.18; // share of the remaining distance covered each frame

/**
 * Big-type rows. On devices with a fine pointer, hovering (or keyboard-focusing) a row shows its photo,
 * which eases after the cursor (a small rAF loop, no animation library). Touch devices get a thumbnail
 * in each row instead.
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
              {row.image ? (
                // Touch devices: a small thumbnail instead of the cursor photo
                // eslint-disable-next-line @next/next/no-img-element -- static export
                <img
                  src={row.image.src}
                  srcSet={row.image.srcSet}
                  sizes="80px"
                  alt=""
                  loading="lazy"
                  className="hidden size-16 shrink-0 rounded-xl object-cover pointer-coarse:block"
                />
              ) : null}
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

      {/* The cursor photo: fine pointers only, never on touch; invisible until a row with a photo is active */}
      {mounted
        ? createPortal(
            <div
              ref={follower}
              aria-hidden
              className={cn(
                "pointer-events-none fixed top-0 left-0 z-40 hidden overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_color-mix(in_oklab,var(--color-ink-950)_55%,transparent)] transition-opacity duration-300 will-change-transform pointer-fine:block",
                current?.image ? "opacity-100" : "opacity-0",
              )}
              style={{ width: SIZE.w, height: SIZE.h }}
            >
              {current?.image ? (
                // eslint-disable-next-line @next/next/no-img-element -- static export
                <img
                  key={current.id}
                  src={current.image.src}
                  srcSet={current.image.srcSet}
                  sizes={`${SIZE.w}px`}
                  alt=""
                  className="absolute inset-0 size-full object-cover motion-safe:animate-in motion-safe:fade-in"
                />
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

const subscribeNoop = () => () => {};
