"use client";

import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CallScript } from "@/content/types";

/* ---------------------------------------------------------------------------
   Timeline: every moment of a scripted call, computed once per script.
   Words stream like live captions; ticks land when their line finishes.
   ------------------------------------------------------------------------ */
const CONNECT_MS = 1400; // "Connecting…" before the first line
const GAP_MS = 650; // silence between lines
const OUTCOME_DELAY_MS = 700; // last line → outcome toast
const HOLD_MS = 4200; // outcome stays up before the loop restarts

type TimedLine = {
  start: number;
  end: number;
  /** Time at which word i becomes visible. */
  wordTimes: number[];
  words: string[];
  ticks: string[];
};

export type Timeline = { lines: TimedLine[]; outcomeAt: number; endAt: number };

function wordMs(word: string, speaker: "agent" | "caller") {
  // ~250 words/min: brisk but readable. Callers a little slower than the agent.
  return (speaker === "agent" ? 165 : 185) + word.length * 14;
}

export function buildTimeline(script: CallScript): Timeline {
  let t = CONNECT_MS;
  const lines = script.lines.map((line) => {
    t += line.pauseMs ?? 0;
    const start = t;
    const words = line.text.split(" ");
    const wordTimes = words.map((w) => {
      const at = t;
      t += wordMs(w, line.speaker);
      return at;
    });
    const end = t;
    t += GAP_MS;
    return { start, end, wordTimes, words, ticks: line.ticks ?? [] };
  });
  const lastEnd = lines.at(-1)?.end ?? CONNECT_MS;
  const outcomeAt = lastEnd + OUTCOME_DELAY_MS;
  return { lines, outcomeAt, endAt: outcomeAt + HOLD_MS };
}

/* ---------------------------------------------------------------------------
   Pure state at time t.
   ------------------------------------------------------------------------ */
export type CallPhase = "connecting" | "live" | "done";

export type PlayerState = {
  phase: CallPhase;
  /** Number of lines that have started (the last one may still be streaming). */
  lineCount: number;
  /** Words visible on the last started line. */
  wordCount: number;
  /** Which party is talking right now, for the waveform. */
  speaking: "agent" | "caller" | null;
  ticked: ReadonlySet<string>;
  /** Whole seconds since the call connected (frozen once it ends). */
  seconds: number;
  /** Second at which each started line began, for transcript timestamps. */
  lineSeconds: number[];
};

export function stateAt(script: CallScript, tl: Timeline, t: number): PlayerState {
  const started = tl.lines.filter((l) => l.start <= t);
  const current = started.at(-1);
  const wordCount = current ? current.wordTimes.filter((w) => w <= t).length : 0;
  const talking = current && t < current.end ? script.lines[started.length - 1]!.speaker : null;
  const ticked = new Set<string>();
  for (const l of tl.lines) if (l.end <= t) l.ticks.forEach((id) => ticked.add(id));
  const clock = Math.min(t, tl.outcomeAt);
  return {
    phase: t < CONNECT_MS ? "connecting" : t < tl.outcomeAt ? "live" : "done",
    lineCount: started.length,
    wordCount,
    speaking: talking,
    ticked,
    seconds: Math.max(0, Math.floor((clock - CONNECT_MS) / 1000)),
    lineSeconds: started.map((l) => Math.max(0, Math.floor((l.start - CONNECT_MS) / 1000))),
  };
}

/** Changes only when something visible changes, so we re-render ~8×/s, not 60×. */
function frameKey(s: PlayerState) {
  return `${s.phase}|${s.lineCount}|${s.wordCount}|${s.speaking}|${s.ticked.size}|${s.seconds}`;
}

/* ---------------------------------------------------------------------------
   Hook
   ------------------------------------------------------------------------ */
type Options = {
  /** Start playing on mount (default true). */
  autoplay?: boolean;
  /** Restart after the outcome hold (default true). */
  loop?: boolean;
  /**
   * Render (on server and first client paint) as if the call were already this
   * many lines in, so the first frame looks like a live call, not an empty card.
   */
  startAtLine?: number;
};

export function useScriptPlayer<T extends HTMLElement>(script: CallScript, options: Options = {}) {
  const { autoplay = true, loop = true, startAtLine = 0 } = options;
  const reduced = useReducedMotion();
  const timeline = useMemo(() => buildTimeline(script), [script]);

  const startT = useMemo(() => {
    const line = timeline.lines[Math.min(startAtLine, timeline.lines.length) - 1];
    return startAtLine > 0 && line ? line.end + 1 : 0;
  }, [timeline, startAtLine]);

  const [state, setState] = useState(() => stateAt(script, timeline, startT));
  const ref = useRef<T>(null);
  const tRef = useRef(startT); // playback position (ms)
  const keyRef = useRef(frameKey(state));
  const visibleRef = useRef(true);

  const commit = useCallback(
    (t: number) => {
      const next = stateAt(script, timeline, t);
      const key = frameKey(next);
      if (key !== keyRef.current) {
        keyRef.current = key;
        setState(next);
      }
    },
    [script, timeline],
  );

  const restart = useCallback(() => {
    tRef.current = 0;
    commit(0);
  }, [commit]);

  // New script (e.g. scenario change): start from the top.
  useEffect(() => {
    tRef.current = startT;
    commit(startT);
  }, [startT, commit]);

  // Reduced motion: show the finished call as a still frame.
  useEffect(() => {
    if (reduced) commit(timeline.outcomeAt);
  }, [reduced, timeline, commit]);

  // Pause when scrolled out of view.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      // Several entries for the same element can arrive in one batch (e.g. after a
      // resize); only the newest reflects the current state.
      visibleRef.current = entries.at(-1)?.isIntersecting ?? true;
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Playback loop.
  useEffect(() => {
    if (!autoplay || reduced) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(now - last, 100); // don't jump after a background tab
      last = now;
      if (visibleRef.current && !document.hidden) {
        let t = tRef.current + dt;
        if (t >= timeline.endAt) t = loop ? 0 : timeline.endAt;
        tRef.current = t;
        commit(t);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [autoplay, reduced, loop, timeline, commit]);

  return { ref, state, restart, reduced: !!reduced };
}

export function formatClock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
