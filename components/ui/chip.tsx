import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Chips (REDESIGN-V2 §2): small Inter labels for tech and states, sentence case (never mono).
 * - neutral: hairline in the tone's border grey. The default, for tech chips and quiet states.
 * - solid: cobalt fill, white text. Primary highlights and live states only (cobalt is never a border).
 * - ink: the tone's foreground as a fill. Selected states that are not the accent.
 * `live` adds the live dot: cobalt on neutral chips, white on cobalt ones.
 */
const chipVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 rounded-full text-[0.8125rem] leading-none font-medium whitespace-nowrap [&_svg]:size-3 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        neutral: "border border-border bg-card/60 text-muted-foreground dark:bg-transparent",
        solid: "bg-highlight text-highlight-foreground",
        ink: "bg-foreground text-background",
      },
      size: {
        sm: "h-6 px-2.5",
        default: "h-7 px-3",
      },
    },
    defaultVariants: { variant: "neutral", size: "default" },
  },
);

export type ChipProps = React.ComponentProps<"span"> & VariantProps<typeof chipVariants> & { live?: boolean };

export function Chip({ className, variant, size, live = false, children, ...props }: ChipProps) {
  return (
    <span data-slot="chip" className={cn(chipVariants({ variant, size }), className)} {...props}>
      {live ? <LiveDot onAccent={variant === "solid"} /> : null}
      {children}
    </span>
  );
}

/** The live dot: a solid cobalt dot (white on cobalt) with a slow pulse that stops under reduced motion. */
export function LiveDot({ onAccent = false, className }: { onAccent?: boolean; className?: string }) {
  const fill = onAccent ? "bg-on-cobalt" : "bg-cobalt";
  return (
    <span aria-hidden className={cn("relative inline-flex size-1.5 shrink-0", className)}>
      <span className={cn("absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping [animation-duration:2s]", fill)} />
      <span className={cn("relative size-1.5 rounded-full", fill)} />
    </span>
  );
}

export { chipVariants };
