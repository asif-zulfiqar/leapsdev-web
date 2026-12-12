import { existsSync } from "node:fs";
import { join } from "node:path";
import { AgentBuilder } from "@/components/mockups/agent-builder";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Tilted browser frame (a dark app window). Shows the product's real screenshot, or
 * public/images/opsode.png once it exists, and the agent-builder UI until then.
 * Used on the homepage Opsode section and the Opsode product page only.
 */
export function ProductFrame({ product: p, priority = false, className }: { product: Product; priority?: boolean; className?: string }) {
  const shot =
    p.screenshot ??
    (existsSync(join(process.cwd(), "public", "images", `${p.slug}.png`))
      ? { src: `/images/${p.slug}.png`, alt: `${p.name} agent builder`, width: 1600, height: 1000 }
      : undefined);
  if (!shot && !p.mockup) return null;

  return (
    <div className={cn("[perspective:2200px]", className)}>
      <figure
        data-tone="dark"
        className="overflow-hidden rounded-[1.25rem] border border-ink-950/15 bg-ink-950 shadow-[0_60px_120px_-40px_color-mix(in_oklab,var(--color-ink-950)_55%,transparent),0_20px_40px_-24px_color-mix(in_oklab,var(--color-ink-950)_45%,transparent)] lg:[transform:rotateY(-13deg)_rotateX(6deg)_rotateZ(1.2deg)]"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <span aria-hidden className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2.5 rounded-full bg-white/15" />
            ))}
          </span>
          <span className="mx-auto w-full max-w-xs truncate rounded-md bg-white/[0.06] px-3 py-1 text-center font-mono text-[12px] text-muted-foreground">
            {p.frameLabel ?? p.name}
          </span>
          <span aria-hidden className="w-[2.625rem]" />
        </div>
        {shot ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export
          <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading={priority ? "eager" : "lazy"} className="block h-auto w-full" />
        ) : p.mockup ? (
          <div className="p-5 sm:p-8">
            <AgentBuilder m={p.mockup} />
          </div>
        ) : null}
      </figure>
    </div>
  );
}
