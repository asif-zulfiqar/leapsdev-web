import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Photo as PhotoData } from "@/content/types";
import { cn } from "@/lib/utils";

const WIDTHS = [800, 1600] as const;

/** True once the photo's renditions are in public/ (checked at build time: the site is a static export). */
export function photoExists(src: string) {
  return WIDTHS.every((w) => existsSync(join(process.cwd(), "public", `${src}-${w}.webp`)));
}

/**
 * A responsive, lazy-loaded WebP photo (800w / 1600w renditions, see docs/IMAGES.md). Until the files
 * exist it renders a plain ink placeholder: never a fake or generated image.
 */
export function Photo({
  image,
  sizes = "100vw",
  priority = false,
  className,
}: {
  image: PhotoData;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (!photoExists(image.src)) {
    return <div aria-hidden className={cn("bg-[linear-gradient(135deg,var(--color-ink-800),var(--color-ink-950))]", className)} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export: pre-sized WebP renditions, no image optimizer
    <img
      src={`${image.src}-800.webp`}
      srcSet={WIDTHS.map((w) => `${image.src}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      alt={image.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("object-cover", className)}
    />
  );
}

/** Plain image props for client components (which can't check the file system); null until the files exist. */
export function photoProps(image: PhotoData): { src: string; srcSet: string; alt: string } | null {
  if (!photoExists(image.src)) return null;
  return {
    src: `${image.src}-800.webp`,
    srcSet: WIDTHS.map((w) => `${image.src}-${w}.webp ${w}w`).join(", "),
    alt: image.alt,
  };
}
