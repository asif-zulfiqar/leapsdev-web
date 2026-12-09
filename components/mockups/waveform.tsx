import { cn } from "@/lib/utils";

/** Speech-like envelope: uneven like a real voice, louder in the middle. */
const ENVELOPE = [
  0.3, 0.45, 0.38, 0.62, 0.5, 0.8, 0.6, 0.92, 0.7, 1, 0.84, 0.64, 0.96, 0.72, 0.58, 0.88, 0.66, 0.82, 0.52, 0.74,
  0.48, 0.64, 0.42, 0.54, 0.36, 0.5, 0.32, 0.42,
];

type WaveformProps = {
  /** Who is talking right now; null = silence (bars settle to a low line). */
  speaker: "agent" | "caller" | null;
  bars?: number;
  className?: string;
};

/**
 * Thin animated waveform (BRIEF §3: hero, voice demo and final CTA only).
 * Teal while the AI agent talks, ink while the caller talks. Pure CSS
 * animation; prefers-reduced-motion leaves a still waveform.
 */
export function Waveform({ speaker, bars = 44, className }: WaveformProps) {
  const active = speaker !== null;
  return (
    <div
      aria-hidden
      data-speaker={speaker ?? "none"}
      className={cn(
        "flex h-10 items-center justify-center gap-[3px] overflow-hidden",
        "text-brand-600 data-[speaker=caller]:text-ink-500 data-[speaker=none]:text-ink-500/40",
        "dark:text-brand-300 dark:data-[speaker=caller]:text-muted-foreground dark:data-[speaker=none]:text-muted-foreground/40",
        className,
      )}
    >
      {Array.from({ length: bars }, (_, i) => {
        // Taper both ends so the strip reads as one shape, not a cut-off bar chart.
        const edge = Math.min(i, bars - 1 - i) / 6;
        const amp = ENVELOPE[(i * 7) % ENVELOPE.length]! * Math.min(1, 0.35 + edge);
        return (
          <span
            key={i}
            className={cn(
              "block w-[3px] shrink-0 rounded-full bg-current transition-[transform,color] duration-300",
              active ? "animate-wave" : "scale-y-[0.14]",
            )}
            style={{
              height: `${Math.round(amp * 100)}%`,
              // Deterministic jitter so neighbouring bars never move in sync.
              animationDelay: `${-((i * 137) % 900)}ms`,
              animationDuration: `${650 + ((i * 53) % 500)}ms`,
            }}
          />
        );
      })}
    </div>
  );
}
