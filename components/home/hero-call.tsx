"use client";

import { ArrowDown, Check, Pause, Play, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Chip } from "@/components/ui/chip";
import { barHeights } from "@/components/ui/voice-bars";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { heroCall } from "@/content/landing";
import { cn } from "@/lib/utils";

const { call } = heroCall;
/** The spoken lines play first; the agent's actions stay hidden until the visitor guesses. */
const spoken = call.lines.filter((l) => l.who !== "action");
const BARS = barHeights(44, 7);

type Phase = "idle" | "playing" | "paused" | "done";
type Guess = "person" | "agent" | null;

/** Reading time per line: long enough to read, short enough to keep the hero alive. */
const lineDelay = (text: string) => Math.min(2600, 900 + text.length * 26);

/**
 * Hero call card (DESIGN-BRIEF §7.3). A transcript replay of the Opsode sample call: the second speaker
 * shows as "Who?" until the visitor guesses. The guess reveals the agent, and the actions it took in the
 * booking system, which were there all along. Plays once when it first comes into view; reduced motion
 * shows the whole transcript at once. From lg the card's dark surface bleeds through the right gutter to the
 * edge of the screen (--bleed), padded back so the transcript keeps its column; the ribbon fills that wider
 * surface at 1.5x and runs off the edge.
 */
export function HeroCall() {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.4 });
  const reduced = usePrefersReducedMotion();
  const [phaseState, setPhase] = useState<Phase>("idle");
  const [shownState, setShown] = useState(0);
  const [guess, setGuess] = useState<Guess>(null);
  const timer = useRef<number | null>(null);
  const revealed = guess !== null;
  // First view: autoplay once. Reduced motion: the whole transcript is simply there, without playing.
  const firstView = inView && phaseState === "idle";
  const phase: Phase = firstView ? (reduced ? "done" : "playing") : phaseState;
  const shown = firstView && reduced ? spoken.length : shownState;

  const clear = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  };

  // Advance one line at a time while playing.
  useEffect(() => {
    if (phase !== "playing" || shownState >= spoken.length) return;
    const prev = spoken[shownState - 1];
    timer.current = window.setTimeout(
      () => {
        const next = shownState + 1;
        setShown(next);
        if (next >= spoken.length) setPhase("done");
      },
      shownState === 0 ? 350 : lineDelay(prev?.text ?? ""),
    );
    return clear;
  }, [phase, shownState]);

  const toggle = useCallback(() => {
    if (phase === "playing") {
      clear();
      setPhase("paused");
    } else if (phase === "done") {
      setGuess(null);
      setShown(0);
      setPhase(reduced ? "done" : "playing");
      if (reduced) setShown(spoken.length);
    } else {
      setPhase("playing");
    }
  }, [phase, reduced]);

  const answer = (g: Exclude<Guess, null>) => {
    clear();
    setShown(spoken.length);
    setPhase("done");
    setGuess(g);
  };

  const progress = shown / spoken.length;
  const lines = revealed ? call.lines : spoken.slice(0, shown);
  const control =
    phase === "playing"
      ? { label: heroCall.controls.pause, icon: <Pause className="size-4 fill-current" strokeWidth={0} /> }
      : phase === "done"
        ? { label: heroCall.controls.replay, icon: <RotateCcw className="size-4" strokeWidth={2.25} /> }
        : { label: heroCall.controls.play, icon: <Play className="ml-0.5 size-4 fill-current" strokeWidth={0} /> };

  return (
    <div
      ref={rootRef}
      data-tone="dark"
      className="relative isolate flex flex-col overflow-hidden rounded-frame shadow-frame ring-1 ring-ink lg:-mr-(--bleed) lg:rounded-r-none lg:pr-(--bleed) lg:[--bleed:calc(var(--spacing-gutter)+max(0px,(100vw-var(--container-page))/2))]"
    >
      {/* The ribbon: a slow drift behind the transcript, fading out before the controls. From lg its box runs
          past the screen edge, so the ribbon's tail bleeds off the right of the page. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[22.5rem] [mask-image:linear-gradient(to_bottom,black_40%,transparent_94%)] sm:h-[20.25rem] lg:-right-[30%] lg:h-[22.5rem]">
        <Image
          src="/images/brand/voice-ribbon-dark.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 60rem, 100vw"
          className={cn(
            "object-cover object-[50%_42%] opacity-80 transition-opacity duration-700 motion-safe:animate-ribbon-drift",
            revealed && "opacity-40",
          )}
        />
      </div>

      {/* Header */}
      <div className="flex flex-col items-start gap-2.5 px-5 pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:pt-6">
        <Chip live={phase === "playing"} variant={phase === "playing" ? "solid" : "neutral"}>
          {heroCall.label}
        </Chip>
        <span className="label-mono truncate text-muted-foreground">{call.context}</span>
      </div>

      {/* Transcript */}
      <ol aria-live="polite" aria-label={call.context} className="flex min-h-[19.5rem] flex-col justify-end gap-3 px-5 pt-10 pb-6 sm:min-h-[21rem] sm:px-6">
        {lines.map((line, i) =>
          line.who === "action" ? (
            <li key={`a-${i}`} className="flex items-center gap-2.5 pl-[4.75rem] motion-safe:animate-line-in">
              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-highlight text-highlight-foreground">
                <Check className="size-2.5" strokeWidth={3} />
              </span>
              <span className="font-mono text-[0.75rem] leading-snug text-foreground/80">{line.text}</span>
            </li>
          ) : (
            <li key={`l-${i}`} className="grid grid-cols-[4rem_minmax(0,1fr)] items-baseline gap-3 motion-safe:animate-line-in">
              <span
                className={cn(
                  "label-mono transition-colors duration-500",
                  line.who !== "caller" && revealed ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {line.who === "caller" ? heroCall.speakers.caller : revealed ? heroCall.speakers.agent : heroCall.speakers.unknown}
              </span>
              <span
                className={cn(
                  "text-[0.9375rem] leading-snug sm:text-[1rem]",
                  line.who === "caller" ? "text-muted-foreground" : "text-foreground",
                )}
              >
                {line.text}
              </span>
            </li>
          ),
        )}
      </ol>

      {/* Player: play/pause and the call's progress as a voice bar */}
      <div className="flex items-center gap-4 px-5 pb-5 sm:px-6">
        <button
          type="button"
          onClick={toggle}
          aria-label={control.label}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-highlight text-highlight-foreground transition-transform duration-200 hover:scale-[1.04] active:scale-95"
        >
          {control.icon}
        </button>
        <div aria-hidden className="flex h-8 min-w-0 flex-1 items-center justify-between">
          {BARS.map((h, i) => {
            const played = i / BARS.length < progress;
            return (
              <span
                key={i}
                className={cn(
                  "w-[2px] rounded-full transition-colors duration-300",
                  played ? "bg-foreground" : "bg-graphite",
                  phase === "playing" && played && i / BARS.length > progress - 0.12 && "motion-safe:animate-wave",
                )}
                style={{ height: `${Math.round(h * 100)}%` }}
              />
            );
          })}
        </div>
        <span className="label-mono shrink-0 text-muted-foreground tabular-nums">
          {String(Math.min(shown, spoken.length)).padStart(2, "0")}/{String(spoken.length).padStart(2, "0")}
        </span>
      </div>

      {/* The question, then the answer */}
      <div className="border-t border-graphite bg-carbon/80 px-5 py-5 backdrop-blur-sm sm:px-6 lg:-mr-(--bleed) lg:pr-[calc(var(--bleed)+1.5rem)]">
        {revealed ? (
          <div role="status" className="flex flex-col gap-3 motion-safe:animate-line-in">
            <p className="font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.025em] text-foreground">
              {guess === "agent" ? heroCall.outcome.right : heroCall.outcome.wrong}
            </p>
            <p className="text-[0.875rem] text-muted-foreground">{heroCall.reveal}</p>
            <a
              href={heroCall.follow.href}
              className="group inline-flex w-fit items-center gap-2 text-[0.875rem] font-medium text-foreground underline decoration-current/30 underline-offset-4 hover:decoration-current"
            >
              {heroCall.follow.label}
              <ArrowDown aria-hidden className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-[1.125rem] leading-tight font-semibold tracking-[-0.02em] text-balance text-foreground">{heroCall.question}</p>
            <div role="group" aria-label={heroCall.question} className="flex shrink-0 gap-2">
              {(["person", "agent"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => answer(g)}
                  className="h-9 rounded-full border border-graphite px-4 text-[0.875rem] font-medium text-foreground transition-colors duration-200 hover:bg-linen hover:text-ink"
                >
                  {heroCall.options[g]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
