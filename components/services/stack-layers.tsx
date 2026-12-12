import { home } from "@/content/home";
import type { StackLayerId } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * "What it is" diagram: the six layers of the voice stack as a cross-section, with the layers this
 * service works on filled in and tied to one bracket. Real information, drawn from content/home.ts.
 */
export function StackLayers({ active, label, className }: { active: StackLayerId[]; label: string; className?: string }) {
  const on = new Set(active);
  const layers = [...home.stack.layers].reverse(); // telephony on top, transport at the bottom, like a call arriving
  return (
    <figure className={cn("rounded-[2rem] border border-ink-950/10 bg-white p-5 sm:p-8", className)}>
      <figcaption className="font-mono text-eyebrow tracking-[0.12em] text-muted-foreground uppercase">{label}</figcaption>
      <div className="mt-6 flex gap-4 sm:gap-5">
        <ol className="flex flex-1 flex-col gap-2">
          {layers.map((l, i) => {
            const lit = on.has(l.id as StackLayerId);
            return (
              <li
                key={l.id}
                className={cn(
                  "flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 sm:px-5",
                  lit ? "bg-ink-950 text-white" : "border border-dashed border-ink-950/20 text-muted-foreground",
                )}
                style={{ marginLeft: `${(layers.length - 1 - i) * 0.4}rem`, marginRight: `${i * 0.4}rem` }}
              >
                <span className="flex items-center gap-3">
                  <span aria-hidden className={cn("h-5 w-1 rounded-full", lit ? "bg-brand-300" : "bg-ink-950/15")} />
                  <span className={cn("text-small font-semibold", lit ? "text-white" : "text-muted-foreground")}>{l.name}</span>
                </span>
                <span className={cn("font-mono text-mock", lit ? "text-brand-300" : "text-ink-500/80")}>{l.token}</span>
                <span className="sr-only">{lit ? "(covered)" : "(not covered)"}</span>
              </li>
            );
          })}
        </ol>
        {/* the bracket that ties the covered layers together */}
        <div aria-hidden className="flex w-3 flex-col gap-2">
          {layers.map((l) => (
            <span
              key={l.id}
              className={cn("flex-1 border-r-2", on.has(l.id as StackLayerId) ? "border-brand-600" : "border-transparent")}
            />
          ))}
        </div>
      </div>
    </figure>
  );
}
