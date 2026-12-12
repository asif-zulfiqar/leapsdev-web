import type { CSSProperties } from "react";
import type { Service } from "@/content/types";
import { cn } from "@/lib/utils";

const DURATION = 6; // seconds for the signal to cross every node (matches the svc-run / svc-glow tokens)

/**
 * The service's own flow (content: service.flow), drawn as a live path: an SVG track with flowing
 * dashes, a signal running along it, and each node lighting up as the signal passes. Horizontal on
 * wide screens, vertical on phones. Under reduced motion the signal and glows are hidden; the
 * numbered path stays.
 */
export function FlowDiagram({ nodes, className }: { nodes: Service["flow"]["nodes"]; className?: string }) {
  const n = nodes.length;
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-ink-950/10 bg-white p-5 sm:p-8 lg:p-10",
        "bg-[radial-gradient(var(--dot)_1px,transparent_1px)] [background-size:18px_18px]",
        className,
      )}
    >
      <div className="relative" style={{ ["--n" as string]: n } as CSSProperties}>
        {/* the track: vertical on phones, horizontal on wide screens */}
        <Track direction="y" className="absolute top-[1.625rem] bottom-10 left-[1.625rem] w-px lg:hidden" />
        <Track direction="x" className="absolute top-[1.625rem] right-[calc(50%/var(--n))] left-[calc(50%/var(--n))] hidden h-px lg:block" />
        <ol className="relative grid grid-cols-1 gap-4 lg:gap-5 lg:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]">

        {nodes.map((node, i) => (
          <li key={node.label} className="relative flex gap-4 lg:flex-col lg:gap-5">
            <span className="relative z-10 grid size-[3.25rem] shrink-0 place-items-center rounded-full border border-ink-950/15 bg-paper font-mono text-small font-medium text-ink-950 lg:mx-auto">
              {String(i + 1).padStart(2, "0")}
              <span
                aria-hidden
                className="absolute -inset-px rounded-full border-2 border-brand-600 opacity-0 animate-svc-glow motion-reduce:hidden"
                style={{ animationDelay: `${((i + 0.5) / n - 0.06) * DURATION}s`, animationDuration: `${DURATION}s` }}
              />
            </span>
            <div className="relative min-w-0 flex-1 rounded-2xl border border-ink-950/10 bg-paper px-4 py-3.5 lg:px-5 lg:py-4 lg:text-center">
              <span
                aria-hidden
                className="absolute -inset-px rounded-2xl border-2 border-brand-600/70 opacity-0 animate-svc-glow motion-reduce:hidden"
                style={{ animationDelay: `${((i + 0.5) / n - 0.04) * DURATION}s`, animationDuration: `${DURATION}s` }}
              />
              <h3 className="font-display text-body leading-snug font-semibold text-ink-950">{node.label}</h3>
              <p className="mt-1 text-small text-muted-foreground">{node.detail}</p>
            </div>
          </li>
        ))}
        </ol>
      </div>
    </div>
  );
}

/** Dashed SVG track with a signal running along it. */
function Track({ direction, className }: { direction: "x" | "y"; className?: string }) {
  const horizontal = direction === "x";
  return (
    <div aria-hidden className={className}>
      <svg className="absolute inset-0 size-full overflow-visible" preserveAspectRatio="none" viewBox={horizontal ? "0 0 100 2" : "0 0 2 100"}>
        <line
          x1={horizontal ? 0 : 1}
          y1={horizontal ? 1 : 0}
          x2={horizontal ? 100 : 1}
          y2={horizontal ? 1 : 100}
          stroke="color-mix(in oklab, var(--color-ink-950) 22%, transparent)"
          strokeWidth={1.5}
          strokeDasharray="5 7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        className={cn(
          "absolute size-3 rounded-full bg-brand-600 shadow-[0_0_0_5px_color-mix(in_oklab,var(--color-brand-600)_22%,transparent)] motion-reduce:hidden",
          horizontal ? "top-1/2 -translate-x-1/2 -translate-y-1/2 animate-svc-run-x" : "left-1/2 -translate-x-1/2 -translate-y-1/2 animate-svc-run-y",
        )}
      />
    </div>
  );
}
