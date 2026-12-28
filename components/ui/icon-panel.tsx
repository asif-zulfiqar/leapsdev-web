import { AtmosphereBg, type AtmosphereName } from "@/components/ui/atmosphere-bg";
import { Icon } from "@/components/ui/icon";
import type { IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

/** Half-widths of the rings around the tile, in rem: they widen like a signal leaving its source. */
const RINGS = [20, 31, 45, 62];

/**
 * The hero visual of a product that has no screens yet (REDESIGN-V2: aura panel with a large icon). The
 * product's icon on a glass tile, with rings spreading from it to the panel's edges. Decorative.
 */
export function IconPanel({ icon, image = "aura-signal", className }: { icon: IconKey; image?: AtmosphereName; className?: string }) {
  return (
    <div aria-hidden data-tone="dark" className={cn("relative isolate grid h-[22rem] place-items-center overflow-hidden rounded-card shadow-shot sm:h-[30rem]", className)}>
      <AtmosphereBg image={image} fade="none" sizes="(min-width: 1488px) 1360px, 100vw" />
      {RINGS.map((r, i) => (
        <span
          key={r}
          className="absolute top-1/2 left-1/2 aspect-square -translate-1/2 border border-white max-sm:scale-75"
          style={{ width: `${r}rem`, borderRadius: `${r * 0.27}rem`, opacity: 0.26 - i * 0.055 }}
        />
      ))}
      <span className="grid size-40 place-items-center rounded-[2.75rem] border border-white/25 bg-white/10 text-white shadow-shot backdrop-blur-xl sm:size-52 sm:rounded-[3.5rem]">
        <Icon name={icon} className="size-20 [stroke-width:1.1] sm:size-28" />
      </span>
    </div>
  );
}
