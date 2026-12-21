"use client";

import { ArrowRight } from "lucide-react";
import { useId, useRef, useState } from "react";
import { CallExcerpt, type ExcerptLine } from "@/components/home/call-excerpt";
import { SmartLink } from "@/components/ui/smart-link";
import { cn } from "@/lib/utils";

export type IndustryItem = {
  slug: string;
  name: string;
  /** Responsive photo props; null until the files exist (then the card stays plain). */
  photo: { src: string; srcSet: string; alt: string } | null;
  lines: ExcerptLine[];
  linkLabel: string;
};

/**
 * Industries from lg up (REDESIGN-V2: image cards): the list on the left, as tall as the photo card on the
 * right. Vertical tabs with arrow keys, Home and End. A photo loads when its row is hovered, focused or
 * picked, and the card changes only once that photo is ready, so the crossfade never shows an empty frame.
 */
export function IndustryPicker({
  items,
  listLabel,
  speakers,
  className,
}: {
  items: IndustryItem[];
  listLabel: string;
  speakers: { caller: string; agent: string };
  className?: string;
}) {
  const [active, setActive] = useState(0);
  /** The industry on the card: follows `active` as soon as its photo can paint. */
  const [shown, setShown] = useState(0);
  const [requested, setRequested] = useState<ReadonlySet<number>>(() => new Set([0]));
  const wanted = useRef(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const photos = useRef<(HTMLImageElement | null)[]>([]);
  const base = useId();

  const request = (i: number) => setRequested((s) => (s.has(i) ? s : new Set(s).add(i)));

  /** Loaded is not enough: a large photo that still has to be decoded would paint late. */
  const show = (i: number, photo: HTMLImageElement) => {
    const reveal = () => {
      if (wanted.current === i) setShown(i);
    };
    photo.decode().then(reveal, reveal);
  };

  const pick = (i: number) => {
    wanted.current = i;
    setActive(i);
    request(i);
    const photo = photos.current[i];
    if (!items[i]?.photo) setShown(i);
    else if (photo?.complete) show(i, photo);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = items.length;
    const next = { ArrowDown: (i + 1) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    pick(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={cn("grid-cols-[17rem_minmax(0,1fr)] gap-10 xl:grid-cols-[18rem_minmax(0,1fr)] xl:gap-12", className)}>
      <div role="tablist" aria-label={listLabel} aria-orientation="vertical" className="flex flex-col">
        {items.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${item.slug}`}
              aria-selected={on}
              aria-controls={`${base}-panel-${item.slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              onPointerEnter={() => request(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "flex flex-1 items-center justify-between gap-3 text-left font-display text-[1.1875rem] font-medium tracking-[-0.015em] transition-colors duration-200 not-first:border-t not-first:border-border",
                on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.name}
              <span
                aria-hidden
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full bg-highlight text-highlight-foreground transition-[opacity,transform] duration-300 ease-out-quart",
                  on ? "opacity-100" : "-translate-x-2 opacity-0",
                )}
              >
                <ArrowRight className="size-4" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Every panel shares one cell; the photos and the glass cards crossfade together. */}
      <div className="relative isolate grid aspect-[4/3] overflow-hidden rounded-large bg-carbon">
        {items.map((item, i) => {
          const on = i === shown;
          return (
            <div
              key={item.slug}
              role="tabpanel"
              id={`${base}-panel-${item.slug}`}
              aria-labelledby={`${base}-tab-${item.slug}`}
              inert={!on}
              className={cn("relative col-start-1 row-start-1 flex min-h-0 items-end p-6", on ? "z-10" : "z-0")}
            >
              {item.photo && requested.has(i) ? (
                // eslint-disable-next-line @next/next/no-img-element -- static export: pre-sized WebP renditions
                <img
                  ref={(el) => {
                    photos.current[i] = el;
                  }}
                  src={item.photo.src}
                  srcSet={item.photo.srcSet}
                  sizes="(min-width: 1280px) 864px, 65vw"
                  alt={item.photo.alt}
                  loading={i === 0 ? "lazy" : "eager"}
                  onLoad={(e) => show(i, e.currentTarget)}
                  onError={(e) => show(i, e.currentTarget)}
                  // The new photo fades in over the old one, which goes only when it is covered.
                  className={cn(
                    "absolute inset-0 size-full object-cover transition-opacity ease-out",
                    on ? "opacity-100 duration-500" : "opacity-0 delay-500 duration-0",
                  )}
                />
              ) : null}
              <div
                aria-hidden
                className={cn(
                  "absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink/70 to-transparent transition-opacity",
                  on ? "opacity-100 duration-500" : "opacity-0 delay-500 duration-0",
                )}
              />
              {/* Glass over a photo: dark in either tone */}
              <div
                data-tone="dark"
                className={cn(
                  "relative w-full max-w-[30rem] rounded-card border border-white/20 bg-ink/40 p-6 backdrop-blur-lg backdrop-brightness-60 backdrop-saturate-150 transition-opacity",
                  on ? "opacity-100 delay-150 duration-400" : "opacity-0 duration-150",
                )}
              >
                <CallExcerpt lines={item.lines} speakers={speakers} />
                <IndustryLink slug={item.slug} label={item.linkLabel} className="mt-5" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function IndustryLink({ slug, label, className }: { slug: string; label: string; className?: string }) {
  return (
    <SmartLink
      href={`/industries/${slug}`}
      className={cn(
        "group inline-flex w-fit items-center gap-2 text-[0.9375rem] font-medium text-link underline decoration-current/40 underline-offset-[5px] transition-colors hover:decoration-current",
        className,
      )}
    >
      {label}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </SmartLink>
  );
}
