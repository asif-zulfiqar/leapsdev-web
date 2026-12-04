"use client";

import { Check, Zap } from "lucide-react";
import { createRef, useMemo, useRef } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Icon } from "@/components/ui/icon";
import { home } from "@/content/home";
import type { FlowNode } from "@/content/types";
import { cn } from "@/lib/utils";

const ui = home.ui.mockups;

/** Automation run: trigger → steps, with a light travelling down the pipeline (Magic UI animated beam). */
export function FlowMockup({
  trigger,
  nodes,
  status,
  className,
}: {
  trigger: string;
  nodes: FlowNode[];
  status: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iconRefs = useMemo(() => nodes.map(() => createRef<HTMLSpanElement>()), [nodes]);

  return (
    <div
      aria-hidden
      className={cn(
        "flex flex-col overflow-hidden rounded-frame border border-border bg-card text-mock text-card-foreground shadow-frame",
        className,
      )}
    >
      <header className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <span className="grid size-6 place-items-center rounded-full bg-brand-600/20 text-brand-300">
          <Zap className="size-3.5" strokeWidth={2} />
        </span>
        <span className="truncate font-semibold">{trigger}</span>
      </header>

      <div ref={containerRef} className="relative px-4 py-4">
        <ol className="relative z-10 flex flex-col gap-4">
          {nodes.map((node, i) => (
            <li key={node.id} className="flex items-center gap-3">
              <span
                ref={iconRefs[i]}
                className="grid size-9 shrink-0 place-items-center rounded-control border border-white/12 bg-ink-800 text-brand-300 shadow-[0_0_24px_-10px_var(--color-brand-600)]"
              >
                <Icon name={node.icon} className="size-4" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate font-medium text-foreground">{node.label}</span>
                <span className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{node.tool}</span>
              </span>
              <span className="ml-auto flex shrink-0 items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="hidden sm:inline">{ui.stepDone}</span>
                <span className="grid size-4 place-items-center rounded-full bg-brand-600 text-ink-950">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
              </span>
            </li>
          ))}
        </ol>

        {iconRefs.slice(1).map((to, i) => (
          <AnimatedBeam
            key={nodes[i + 1]!.id}
            containerRef={containerRef}
            fromRef={iconRefs[i]!}
            toRef={to}
            vertical
            pathOpacity={0.18}
            pathWidth={2}
            duration={3.2}
          />
        ))}
      </div>

      <footer className="mt-auto flex items-center gap-2 border-t border-border px-4 py-2.5 text-muted-foreground">
        <span className="size-1.5 shrink-0 rounded-full bg-brand-300 motion-safe:animate-pulse" />
        <span className="truncate">{status}</span>
      </footer>
    </div>
  );
}
