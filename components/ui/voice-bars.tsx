import { cn } from "@/lib/utils";

/** Deterministic bar heights (0.2–1), so server and client render the same markup. */
export function barHeights(count: number, seed = 1): number[] {
  let s = seed * 9301 + 49297;
  return Array.from({ length: count }, (_, i) => {
    s = (s * 9301 + 49297) % 233280;
    const noise = s / 233280;
    const envelope = 0.55 + 0.45 * Math.sin((i / Math.max(1, count - 1)) * Math.PI);
    return Math.max(0.2, Math.min(1, envelope * (0.45 + noise * 0.75)));
  });
}

/**
 * The voice bar (DESIGN-BRIEF §5): marks anything you can talk to or hear. Bars breathe while `active`;
 * at rest (and under reduced motion) they hold their shape. Colour comes from currentColor.
 */
export function VoiceBars({
  count = 5,
  seed = 3,
  active = false,
  className,
  barClassName,
}: {
  count?: number;
  seed?: number;
  active?: boolean;
  className?: string;
  barClassName?: string;
}) {
  const heights = barHeights(count, seed);
  return (
    <span aria-hidden className={cn("inline-flex h-3.5 items-center gap-[2px]", className)}>
      {heights.map((h, i) => (
        <span
          key={i}
          className={cn(
            "h-full w-[2px] origin-center rounded-full bg-current",
            active && "motion-safe:animate-wave",
            barClassName,
          )}
          style={{ transform: `scaleY(${h})`, animationDelay: active ? `${(i % 7) * -0.17}s` : undefined }}
        />
      ))}
    </span>
  );
}
