"use client";

import { ArrowUp, FileSearch, FileText } from "lucide-react";
import { useMemo } from "react";
import { home } from "@/content/home";
import type { DocSource } from "@/content/types";
import { useLoopClock } from "@/hooks/use-loop-clock";
import { cn } from "@/lib/utils";

const ui = home.ui.mockups;
const THINK_MS = 900;
const WORD_MS = 55;
const SOURCE_MS = 280;
const HOLD_MS = 4500;

/** Internal copilot: a question, an answer that streams in, then the documents it came from. */
export function DocsMockup({
  header,
  question,
  answer,
  sources,
  className,
}: {
  header: { title: string; subtitle: string };
  question: string;
  answer: string;
  sources: DocSource[];
  className?: string;
}) {
  const words = useMemo(() => answer.split(" "), [answer]);
  const answerEnd = THINK_MS + words.length * WORD_MS;
  const sourcesEnd = answerEnd + (sources.length + 1) * SOURCE_MS;
  // First paint shows the finished answer, then the loop replays it.
  const { ref, t } = useLoopClock<HTMLDivElement>(sourcesEnd + HOLD_MS, { startMs: sourcesEnd });

  const thinking = t < THINK_MS;
  const shown = Math.max(0, Math.floor((t - THINK_MS) / WORD_MS) + 1);
  const streaming = !thinking && t < answerEnd;
  const sourceCount = Math.max(0, Math.floor((t - answerEnd) / SOURCE_MS));

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "flex flex-col overflow-hidden rounded-frame border border-border bg-card text-mock text-card-foreground shadow-frame",
        className,
      )}
    >
      <header className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-control bg-brand-600/20 text-brand-300">
          <FileSearch className="size-4" strokeWidth={1.75} />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-small font-semibold">{header.title}</span>
          <span className="truncate text-muted-foreground">{header.subtitle}</span>
        </span>
      </header>

      <div className="flex min-h-[17rem] flex-1 flex-col gap-3 px-4 py-4">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-foreground/[0.08] px-3 py-2 leading-relaxed">
          {question}
        </p>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] font-medium tracking-wide text-link uppercase">{ui.agentLabel}</span>
          {thinking ? (
            <span className="flex gap-1 py-1.5">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="size-1.5 rounded-full bg-brand-300 motion-safe:animate-pulse"
                  style={{ animationDelay: `${d * 180}ms` }}
                />
              ))}
            </span>
          ) : (
            <p className="leading-relaxed text-foreground">
              {words.slice(0, shown).join(" ")}
              {streaming ? (
                <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-brand-300 motion-safe:animate-pulse" />
              ) : null}
            </p>
          )}
        </div>

        <div className={cn("flex flex-col gap-2 transition-opacity duration-300", sourceCount > 0 ? "opacity-100" : "opacity-0")}>
          <span className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{ui.sourcesLabel}</span>
          <ul className="flex flex-wrap gap-2">
            {sources.map((s, i) => (
              <li
                key={s.title}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border border-brand-600/35 bg-brand-600/10 py-1 pr-2.5 pl-2 transition duration-300",
                  i < sourceCount - 1 || sourceCount > sources.length ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                )}
              >
                <FileText className="size-3.5 text-brand-300" strokeWidth={1.75} />
                <span className="font-medium">{s.title}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{s.locator}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="flex items-center gap-2 border-t border-border px-3 py-2.5">
        <span className="flex-1 truncate rounded-full bg-foreground/[0.06] px-3.5 py-2 text-muted-foreground">
          {ui.askPlaceholder}
        </span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-600 text-ink-950">
          <ArrowUp className="size-3.5" strokeWidth={2.25} />
        </span>
      </footer>
    </div>
  );
}
