"use client";

import {
  ArrowRight,
  AudioLines,
  Check,
  Mic,
  PhoneForwarded,
  PhoneIncoming,
  PhoneOff,
  PhoneOutgoing,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { home } from "@/content/home";
import type { CallScript } from "@/content/types";
import { formatClock, useScriptPlayer, type PlayerState } from "@/hooks/use-script-player";
import { initials } from "@/lib/links";
import { cn } from "@/lib/utils";
import { Waveform } from "./waveform";

type Variant = "full" | "compact";

type CallMockupProps = {
  script: CallScript;
  /** Screen-reader description of what the call shows. */
  caption: string;
  /** Lines already "spoken" on first paint (hero: looks mid-call, never empty). */
  startAtLine?: number;
  loop?: boolean;
  /** compact: shorter transcript, no control bar, outcome shown inside the card (bento cells). */
  variant?: Variant;
  className?: string;
};

const ui = home.ui.call;

/** Self-playing call card (owns its useScriptPlayer). Works in light and dark tones. */
export function CallMockup({ script, caption, startAtLine = 0, loop = true, variant, className }: CallMockupProps) {
  const { ref, state } = useScriptPlayer<HTMLElement>(script, { startAtLine, loop });
  return <CallMockupView ref={ref} script={script} caption={caption} state={state} variant={variant} className={className} />;
}

/** The card itself, driven by a player owned elsewhere (voice demo: the orb and the card share one call). */
export function CallMockupView({
  ref,
  script,
  caption,
  state,
  variant = "full",
  className,
}: {
  ref?: React.Ref<HTMLElement>;
  script: CallScript;
  caption: string;
  state: PlayerState;
  variant?: Variant;
  className?: string;
}) {
  const done = state.phase === "done";
  const compact = variant === "compact";

  return (
    <figure ref={ref} className={cn("relative min-w-0", className)}>
      <figcaption className="sr-only">{caption}</figcaption>

      <div
        aria-hidden
        className="relative overflow-hidden rounded-frame border border-border bg-card text-mock text-card-foreground shadow-frame"
      >
        <CallHeader script={script} state={state} />
        <Parties script={script} state={state} />

        <div className={cn("grid grid-cols-1", compact ? "md:grid-cols-[minmax(0,1fr)_10.5rem]" : "sm:grid-cols-[minmax(0,1fr)_11.5rem]")}>
          <Transcript script={script} state={state} compact={compact} />
          <Checklist script={script} state={state} compact={compact} />
        </div>

        {compact ? <OutcomeToast script={script} show={done} inside /> : null}

        <footer className={cn("items-center justify-between gap-3 border-t border-border px-4 py-2.5", compact ? "hidden" : "flex")}>
          <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
            <span
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                done ? "bg-ink-500/40" : "bg-danger motion-safe:animate-pulse",
              )}
            />
            <span className="truncate">
              {ui.recording}
              <span className="hidden sm:inline"> · {ui.transcribing}</span>
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            <ControlChip>
              <Mic />
            </ControlChip>
            <ControlChip>
              <PhoneForwarded />
            </ControlChip>
            <ControlChip danger>
              <PhoneOff />
            </ControlChip>
          </span>
        </footer>
      </div>

      {compact ? null : <OutcomeToast script={script} show={done} />}
    </figure>
  );
}

/* ------------------------------------------------------------------------- */

function CallHeader({ script, state }: { script: CallScript; state: PlayerState }) {
  const DirectionIcon = script.direction === "outbound" ? PhoneOutgoing : PhoneIncoming;
  const label = state.phase === "connecting" ? ui.connecting : state.phase === "done" ? ui.ended : ui.live;
  return (
    <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="relative flex size-2 shrink-0">
          {state.phase === "live" ? (
            <span className="absolute inline-flex size-full rounded-full bg-brand-600 opacity-60 motion-safe:animate-ping" />
          ) : null}
          <span
            className={cn(
              "relative inline-flex size-2 rounded-full",
              state.phase === "done" ? "bg-ink-500/50" : "bg-brand-600",
            )}
          />
        </span>
        <span className="font-semibold">{label}</span>
        <span className="hidden min-w-0 items-center gap-1.5 truncate text-muted-foreground sm:flex">
          <DirectionIcon className="size-3.5 shrink-0" strokeWidth={1.75} />
          <span className="truncate">{script.contact.context}</span>
        </span>
      </div>
      <span className="font-mono text-foreground tabular-nums">{formatClock(state.seconds)}</span>
    </header>
  );
}

/** AI agent ⟷ live audio ⟷ caller. The ring shows who is talking. */
function Parties({ script, state }: { script: CallScript; state: PlayerState }) {
  const speaking = state.phase === "live" ? state.speaking : null;
  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-4">
      <span className="flex shrink-0 items-center gap-2.5">
        <Avatar talking={speaking === "agent"} agent>
          <AudioLines className="size-[18px]" strokeWidth={2} />
        </Avatar>
        <span className="hidden flex-col sm:flex">
          <span className="text-small font-semibold">{ui.agent}</span>
          <span className="text-muted-foreground">{script.direction === "outbound" ? ui.calling : ui.answering}</span>
        </span>
      </span>

      <Waveform speaker={speaking} className="min-w-0 flex-1" />

      <span className="flex shrink-0 items-center gap-2.5">
        <span className="hidden flex-col text-right sm:flex">
          <span className="text-small font-semibold">{script.contact.name}</span>
          <span className="text-muted-foreground tabular-nums">{script.contact.phone}</span>
        </span>
        <Avatar talking={speaking === "caller"}>{initials(script.contact.name)}</Avatar>
      </span>
    </div>
  );
}

function Avatar({ talking, agent, children }: { talking: boolean; agent?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-full font-display text-small font-bold ring-offset-2 ring-offset-card transition-shadow duration-300",
        agent ? "bg-brand-700 text-white" : "bg-brand-50 text-brand-700 dark:bg-brand-600/20 dark:text-brand-300",
        talking ? "ring-2 ring-brand-300" : "ring-0",
      )}
    >
      {children}
    </span>
  );
}

function Transcript({ script, state, compact }: { script: CallScript; state: PlayerState; compact?: boolean }) {
  const lines = script.lines.slice(0, state.lineCount);
  return (
    <div
      className={cn(
        "relative overflow-hidden px-4 pt-4 pb-3 [mask-image:linear-gradient(to_bottom,transparent,black_3.5rem)]",
        compact ? "h-56 sm:h-60" : "h-60 sm:h-[19rem]",
      )}
    >
      <ol className="flex h-full flex-col justify-end gap-3.5">
        {lines.map((line, i) => {
          const isLast = i === lines.length - 1;
          const text = isLast ? line.text.split(" ").slice(0, state.wordCount).join(" ") : line.text;
          const streaming = isLast && state.speaking !== null;
          const agent = line.speaker === "agent";
          return (
            <li key={i} className="flex flex-col gap-1">
              <span className="flex items-center gap-2 font-mono text-[11px] tracking-wide">
                <span className={cn("font-medium uppercase", agent ? "text-link" : "text-foreground")}>
                  {agent ? ui.agent : script.contact.name}
                </span>
                <span className="text-muted-foreground tabular-nums">{formatClock(state.lineSeconds[i] ?? 0)}</span>
              </span>
              <p className={cn("max-w-[46ch] leading-relaxed", agent ? "text-foreground" : "text-foreground/80")}>
                {text}
                {streaming ? (
                  <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-brand-600 motion-safe:animate-pulse" />
                ) : null}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Checklist({ script, state, compact }: { script: CallScript; state: PlayerState; compact?: boolean }) {
  const total = script.checklist.length;
  const doneCount = script.checklist.filter((c) => state.ticked.has(c.id)).length;
  return (
    <aside
      className={cn(
        "border-t border-border bg-foreground/[0.03] px-4 py-4",
        compact ? "hidden md:block md:border-t-0 md:border-l" : "sm:border-t-0 sm:border-l",
      )}
    >
      <p className="flex items-center justify-between font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
        <span>{script.checklistTitle}</span>
        <span className="tabular-nums">
          {doneCount}/{total}
        </span>
      </p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-brand-600 transition-[width] duration-500 ease-out-quart"
          style={{ width: `${(doneCount / total) * 100}%` }}
        />
      </div>
      <ul className={cn("mt-3.5 grid grid-cols-2 gap-x-3 gap-y-2.5", compact ? "md:grid-cols-1" : "sm:grid-cols-1")}>
        {script.checklist.map((item) => {
          const on = state.ticked.has(item.id);
          return (
            <li key={item.id} data-done={on} className="group/item flex items-center gap-2">
              <span className="grid size-4 shrink-0 place-items-center rounded-full border border-ink-500/40 transition-colors dark:border-white/25 duration-300 group-data-[done=true]/item:border-brand-600 group-data-[done=true]/item:bg-brand-600">
                <Check
                  className="size-2.5 scale-50 text-white opacity-0 transition duration-300 ease-out-quart group-data-[done=true]/item:scale-100 group-data-[done=true]/item:opacity-100"
                  strokeWidth={3.5}
                />
              </span>
              <span className="truncate text-muted-foreground transition-colors duration-300 group-data-[done=true]/item:text-foreground">
                {item.label}
              </span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

function OutcomeToast({ script, show, inside }: { script: CallScript; show: boolean; inside?: boolean }) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          aria-hidden
          data-tone="dark"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
          className={cn(
            "absolute flex items-center gap-3 rounded-card border border-border px-4 py-3 shadow-frame",
            inside ? "inset-x-3 bottom-3 z-10" : "inset-x-4 -bottom-7 sm:inset-x-auto sm:-bottom-8 sm:-left-10",
          )}
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-600 text-ink-950">
            <Check className="size-4" strokeWidth={3} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-small font-semibold">{script.outcome.label}</span>
            <span className="flex items-center gap-1.5 text-mock text-muted-foreground">
              <ArrowRight className="size-3.5 text-brand-300" strokeWidth={2} />
              {script.outcome.detail}
            </span>
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ControlChip({ danger, children }: { danger?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "grid size-7 place-items-center rounded-full [&_svg]:size-3.5",
        danger ? "bg-danger text-white" : "bg-muted text-ink-500 dark:text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}
