"use client";

import { useRef, useState } from "react";
import { useReveal, useSequence } from "@/hooks/use-reveal";
import type { InferencePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";
import { Code, CodeLine } from "./code";

type Hero = InferencePage["hero"];

/**
 * One code window, like the homepage's: a request in three languages (tabs) and, under it, the response it
 * streams, one JSON event per line. The stream plays once in view and again when the language changes; under
 * reduced motion every event shows at once. The caption describes both for screen readers.
 */
export function CodePanel({ h }: { h: Hero }) {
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
    <figure ref={ref} data-tone="dark" className="overflow-hidden rounded-shot border border-graphite bg-ink shadow-shot">
      <figcaption className="sr-only">{h.label}</figcaption>
      <div role="tablist" aria-label={h.tabsLabel} className="flex gap-1 border-b border-graphite px-3 py-2.5 sm:px-4">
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
              "h-9 rounded-control px-3.5 text-[0.8125rem] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              i === tab ? "bg-highlight text-highlight-foreground" : "text-stone hover:bg-carbon hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {/* As tall as the longest sample, so switching languages never moves the page */}
      <div
        id="inf-tabpanel"
        role="tabpanel"
        aria-labelledby={`inf-tab-${h.tabs[tab]!.id}`}
        tabIndex={0}
        className="min-h-[17.5rem] px-3 py-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:min-h-[20rem] sm:px-5"
      >
        <Code lines={h.tabs[tab]!.code} numbered />
      </div>
      <div aria-hidden className="border-t border-graphite bg-carbon px-4 py-4 sm:px-6 sm:py-5">
        <Stream key={run} h={h.response} play={play} reduced={reduced} />
      </div>
    </figure>
  );
}

function Stream({ h, play, reduced }: { h: Hero["response"]; play: boolean; reduced: boolean }) {
  const n = useSequence(play, reduced, h.events.length, 520, 500);
  const done = n >= h.events.length;
  return (
    <>
      <p className="flex items-center gap-2.5 text-[0.8125rem]">
        <span className="text-foreground">{h.title}</span>
        <span className={cn("size-1.5 rounded-full", done ? "bg-stone" : "bg-cobalt motion-safe:animate-op-blink")} />
        <span className="text-muted-foreground">{done ? h.done : h.live}</span>
      </p>
      <ol className="mt-3 grid font-mono text-[0.75rem] leading-[1.75] text-muted-foreground sm:text-[0.8125rem]">
        {h.events.map((e, i) => (
          <li key={i} className={cn("truncate transition-opacity duration-300", i < n ? "opacity-100" : "opacity-0")}>
            <CodeLine line={e} />
          </li>
        ))}
      </ol>
    </>
  );
}
