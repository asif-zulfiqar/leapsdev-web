"use client";

import { Play } from "lucide-react";
import { useId, useRef, useState } from "react";
import { HeroCall } from "@/components/home/hero-call";
import { heroCall } from "@/content/landing";
import { cn } from "@/lib/utils";

/**
 * The hero's grid: the copy (passed in from the server) with the call pill under it, and the call panel.
 * Closed, the right half is left to the light streaks. Open, the panel takes the right half from lg, inside
 * the container's gutter; below lg it opens under the pill, full width. The pill is a disclosure button:
 * aria-expanded, and focus comes back to it when the panel closes.
 */
export function HeroStage({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pill = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const close = () => {
    setOpen(false);
    pill.current?.focus();
  };

  return (
    <div className="grid min-h-0 grid-cols-1 items-center gap-y-10 lg:min-h-[max(40rem,calc(88svh-6.25rem))] lg:grid-cols-2 lg:gap-x-12 lg:[--hero-col:calc((min(100vw,var(--container-page))-2*var(--spacing-gutter)-3rem)/2)] xl:grid-cols-[40rem_minmax(0,1fr)] xl:gap-x-16 xl:[--hero-col:40rem]">
      <div className="flex flex-col items-start">
        {children}

        <button
          ref={pill}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "group mt-8 inline-flex h-11 max-w-full items-center gap-3 rounded-full py-1 pr-5 pl-1 text-small text-foreground ring-1 backdrop-blur-md transition-colors duration-200 sm:mt-10",
            open ? "bg-white/14 ring-white/25" : "bg-white/6 ring-white/14 hover:bg-white/10",
          )}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-linen text-ink transition-transform duration-200 group-hover:scale-[1.04]">
            <Play aria-hidden className="ml-0.5 size-3.5 fill-current" strokeWidth={0} />
          </span>
          <span className="truncate">{heroCall.hook}</span>
        </button>
      </div>

      {/* The call: the right half from lg, under the pill below lg. Nothing is rendered until it is opened. */}
      <div className={cn("flex min-w-0 justify-end", !open && "max-lg:hidden")}>
        {open ? (
          <div className="w-full lg:max-w-[31rem]">
            <HeroCall id={panelId} onClose={close} />
          </div>
        ) : (
          <span id={panelId} hidden />
        )}
      </div>
    </div>
  );
}
