import Image from "next/image";
import { AtmosphereBg, type AtmosphereName } from "@/components/ui/atmosphere-bg";
import { ProductShot } from "@/components/ui/product-shot";
import { screenById, type ScreenId } from "@/content/screens";
import { cn } from "@/lib/utils";

/** The part of each raw screen worth reading at half width: x, y are the share hidden (% of its width). */
const PARTS: Record<ScreenId, { x: number; y: number; zoom: number }> = {
  calls: { x: 52, y: 3.8, zoom: 200 }, // the open call: waveform, transcript, tool calls
  "agent-builder": { x: 14.5, y: 3.7, zoom: 165 }, // the prompt
  analytics: { x: 14.5, y: 3.7, zoom: 160 }, // the figures and the call volume chart
  providers: { x: 14.5, y: 3.7, zoom: 168 }, // the connected accounts
};

/**
 * A product screen on an atmosphere panel, running off the right and bottom edges (REDESIGN-V2 §1.6). For
 * splits and lead cards, where a whole screen would be too small to read. Give it a height in className.
 */
export function ScreenPanel({
  screen,
  part,
  image = "aura-cobalt",
  eager = false,
  sizes = "(min-width: 1024px) 1300px, 250vw",
  className,
}: {
  screen: ScreenId;
  part?: Partial<{ x: number; y: number; zoom: number }>;
  image?: AtmosphereName;
  /** For a panel above the fold. */
  eager?: boolean;
  sizes?: string;
  className?: string;
}) {
  const s = screenById(screen);
  return (
    <div className={cn("relative isolate overflow-hidden rounded-panel bg-ink pt-8 pl-8 sm:pt-12 sm:pl-12", className)}>
      {/* Upside down, so the brightest cobalt lies above the screen and not behind it */}
      <AtmosphereBg image={image} fade="none" className="-scale-y-100" sizes="(min-width: 1024px) 700px, 100vw" />
      <ScreenCrop alt={s.alt} src={s.src} {...PARTS[screen]} {...part} eager={eager} sizes={sizes} />
    </div>
  );
}

/**
 * A whole app screen on a wide cobalt panel that cuts off its last rows: one stage of the homepage's tabs,
 * on its own. On phones it shows part of the screen, enlarged.
 */
export function ScreenStage({ screen, className }: { screen: ScreenId; className?: string }) {
  const s = screenById(screen);
  return (
    <div className={cn("relative isolate overflow-hidden bg-ink px-gutter pt-10 max-sm:-mx-gutter sm:rounded-panel sm:px-12 sm:pt-14 lg:px-20 lg:pt-20", className)}>
      <AtmosphereBg image="aura-cobalt" fade="none" className="-scale-y-100" sizes="(min-width: 1488px) 1360px, 100vw" />
      <div className="-mb-6 sm:-mb-[7%]">
        <ProductShot src={s.src} alt={s.alt} width={3200} height={1760} crop={s.crop} sizes="(min-width: 1488px) 1200px, 100vw" />
      </div>
    </div>
  );
}

/** The crop itself: framed on the top and left, cut by its parent on the right and bottom. Larger on phones. */
export function ScreenCrop({
  src,
  alt,
  x,
  y,
  zoom,
  eager = false,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  x: number;
  y: number;
  zoom: number;
  eager?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={cn("h-full overflow-hidden rounded-tl-shot border-t border-l border-white/15 bg-ink shadow-shot", className)}>
      <Image
        src={src}
        alt={alt}
        width={3200}
        height={1760}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="mt-[calc(var(--y)*var(--k))] ml-[calc(var(--x)*var(--k))] h-auto w-[calc(var(--w)*var(--k))] max-w-none [--k:1.55] sm:[--k:1]"
        style={{ "--w": `${zoom}%`, "--x": `${(-x * zoom) / 100}%`, "--y": `${(-y * zoom) / 100}%` } as React.CSSProperties}
      />
    </div>
  );
}

export const screenPart = (id: ScreenId) => PARTS[id];
