import { Check } from "lucide-react";
import { home } from "@/content/home";
import type { StackLayerId } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * "What it is": the six layers of the voice stack, top to bottom like a call arriving, with the layers this
 * service works on filled in ink. Real information, drawn from content/home.ts.
 */
export function StackLayers({ active, label, className }: { active: StackLayerId[]; label: string; className?: string }) {
  const on = new Set(active);
  const layers = [...home.stack.layers].reverse();
  return (
    <figure className={cn("flex flex-col", className)}>
      <figcaption className="text-body text-muted-foreground">{label}</figcaption>
      <ol className="mt-5 flex flex-1 flex-col gap-2">
        {layers.map((l) => {
          const lit = on.has(l.id as StackLayerId);
          return (
            <li
              key={l.id}
              className={cn(
                "flex min-h-16 flex-1 items-center justify-between gap-4 rounded-card px-6 py-4 font-display text-h3",
                lit ? "bg-ink text-linen" : "border border-border text-muted-foreground",
              )}
            >
              {l.name}
              {lit ? <Check aria-hidden className="size-5 shrink-0" /> : null}
              <span className="sr-only">{lit ? "(covered)" : "(not covered)"}</span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
