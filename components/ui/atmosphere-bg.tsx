import Image from "next/image";
import { cn } from "@/lib/utils";

/** The atmosphere images in public/images/atmos (REDESIGN-V2 §3), with their intrinsic sizes. */
const ATMOS = {
  "hero-field-dark": { width: 2880, height: 1440 }, // cobalt streaks on ink, dark on the left: hero, closing CTA
  "aura-cobalt": { width: 1600, height: 1200 }, // strongest accent: the featured card, Opsode
  "aura-dawn": { width: 1600, height: 1200 }, // cobalt glow from below
  "aura-ink": { width: 1600, height: 1200 }, // quiet dark card
  "aura-paper": { width: 1600, height: 1200 }, // light card with a faint cobalt tint
} as const;

export type AtmosphereName = keyof typeof ATMOS;

/** Where the image dissolves into the section colour. */
const FADES = {
  bottom: "linear-gradient(to bottom, transparent 50%, var(--background))",
  top: "linear-gradient(to top, transparent 50%, var(--background))",
  both: "linear-gradient(to bottom, var(--background), transparent 22%, transparent 62%, var(--background))",
  left: "linear-gradient(to left, transparent 45%, var(--background))",
  none: undefined,
} as const;

/**
 * A full-bleed atmosphere image behind a section or card, fading into the section's own colour (it reads
 * --background, which data-tone sets). Decorative: empty alt and hidden from assistive tech. Place it first
 * inside a `relative isolate` parent; it sits at -z-10. Lazy unless `priority` (the hero's LCP image).
 */
export function AtmosphereBg({
  image,
  fade = "bottom",
  position = "50% 50%",
  priority = false,
  sizes = "100vw",
  className,
}: {
  image: AtmosphereName;
  fade?: keyof typeof FADES;
  /** object-position of the image, e.g. "70% 40%". */
  position?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const { width, height } = ATMOS[image];
  const gradient = FADES[fade];
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <Image
        src={`/images/atmos/${image}.webp`}
        alt=""
        width={width}
        height={height}
        sizes={sizes}
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? "eager" : "lazy"}
        className="size-full object-cover"
        style={{ objectPosition: position }}
      />
      {gradient ? <div className="absolute inset-0" style={{ backgroundImage: gradient }} /> : null}
    </div>
  );
}
