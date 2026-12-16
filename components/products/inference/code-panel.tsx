"use client";

import { useRef, useState } from "react";
import { useReveal, useSequence } from "@/hooks/use-reveal";
import type { InferencePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";
import { Code, CodeLine } from "./code";

type Hero = InferencePage["hero"];

/**
 * The hero's two overlapping cards: a request in three languages (tabs) and the response it streams,
 * one JSON event per line. The stream plays once in view and again when the language changes; under
 * reduced motion every event shows at once. The cards are described for screen readers by the caption.
 */
export function CodePanel({ h, note }: { h: Hero; note: string }) {
  const [tab, setTab] = useState(0);
  const [run, setRun] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.3);

  const select = (i: number, focus = false) => {
    const n = (i + h.tabs.length) % h.tabs.length;
    if (n !== tab) setRun((r) => r + 1);
    setTab(n);
    if (focus) tabs.current[n]?.focus();
  };

  return (
    <figure ref={ref} className="relative">
      <figcaption className="sr-only">{h.label}</figcaption>

      {/* Request */}
      <div className="overflow-hidden rounded-[14px] border border-white/12 bg-ink-950 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)] lg:mr-14">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pr-4">
          <div role="tablist" aria-label={h.tabsLabel} className="flex">
            {h.tabs.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`inf-tab-${t.id}`}
                aria-selected={i === tab}
                aria-controls="inf-tabpanel"
                tabIndex={i === tab ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") select(i + 1, true);
                  else if (e.key === "ArrowLeft") select(i - 1, true);
                  else if (e.key === "Home") select(0, true);
                  else if (e.key === "End") select(h.tabs.length - 1, true);
                  else return;
                  e.preventDefault();
                }}
                className={cn(
                  "relative px-4 py-3 font-mono text-[12px] transition-colors sm:px-5",
                  i === tab ? "text-white" : "text-white/45 hover:text-white/80",
                )}
              >
                {t.label}
                {i === tab ? <span aria-hidden className="absolute inset-x-3 -bottom-px h-px bg-brand-300" /> : null}
              </button>
            ))}
          </div>
          <span aria-hidden className="hidden gap-1.5 sm:flex">
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
          </span>
        </div>
        <div id="inf-tabpanel" role="tabpanel" aria-labelledby={`inf-tab-${h.tabs[tab]!.id}`} tabIndex={0} className="min-h-[15rem] px-3 sm:min-h-[20rem] py-4 sm:px-4 sm:py-5">
          <Code lines={h.tabs[tab]!.code} numbered />
        </div>
      </div>

      {/* Response, overlapping the request's lower edge */}
      <div aria-hidden className="relative z-10 -mt-8 ml-4 overflow-hidden rounded-[14px] border border-brand-500/30 bg-ink-800 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.95)] sm:ml-10 lg:-mt-16 lg:ml-20">
        <Stream key={run} h={h.response} play={play} reduced={reduced} />
      </div>
      <p className="mt-4 text-right font-mono text-[11px] text-white/40">{note}</p>
    </figure>
  );
}

function Stream({ h, play, reduced }: { h: Hero["response"]; play: boolean; reduced: boolean }) {
  const n = useSequence(play, reduced, h.events.length, 520, 500);
  const done = n >= h.events.length;
  return (
    <>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-[12px] text-white/80">{h.title}</span>
        <span className="flex items-center gap-2 font-mono text-[11px] text-white/55">
          <span className={cn("size-1.5 rounded-full", done ? "bg-white/40" : "bg-brand-300 motion-safe:animate-op-blink")} />
          {done ? h.done : h.live}
        </span>
      </div>
      <ol className="grid px-4 py-3.5 font-mono text-[11px] leading-[1.7] text-white/55 sm:text-[11.5px]">
        {h.events.map((e, i) => (
          <li key={i} className={cn("flex gap-3 transition-opacity duration-300", i < n ? "opacity-100" : "opacity-0")}>
            <span className="w-4 shrink-0 text-right text-white/20">{i + 1}</span>
            <span className="min-w-0 truncate sm:overflow-visible sm:break-words sm:whitespace-pre-wrap">
              <CodeLine line={e} />
              {i === n - 1 && !done ? <span className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-brand-300 motion-safe:animate-op-blink" /> : null}
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}
