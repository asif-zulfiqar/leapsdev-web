import { CircleCheck, TriangleAlert, Zap } from "lucide-react";
import type { CSSProperties } from "react";
import type { SampleCall } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * A call as a transcript: caller on the left, agent on the right, and what the agent did in your systems
 * as dashed action rows. Always a dark "screen", labelled as a sample. With `checks`, each line that was
 * checked shows the result under it (Observe). Lines fade in one after another (motion-safe only).
 */
export function Transcript({
  call,
  label,
  speakers,
  checks = false,
  className,
}: {
  call: SampleCall;
  label: string;
  speakers: { caller: string; agent: string };
  checks?: boolean;
  className?: string;
}) {
  return (
    <figure
      data-tone="dark"
      className={cn(
        "overflow-hidden rounded-[1.5rem] border border-white/10 bg-ink-950 shadow-[0_40px_90px_-40px_color-mix(in_oklab,var(--color-ink-950)_70%,transparent)]",
        className,
      )}
    >
      <figcaption className="flex flex-col items-start gap-1 border-b border-white/10 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
        <span className="shrink-0 whitespace-nowrap font-mono text-[12px] text-brand-300 uppercase">{label}</span>
        <span className="min-w-0 text-[13px] text-muted-foreground sm:truncate">{call.context}</span>
      </figcaption>
      <ol className="flex flex-col gap-3.5 p-5 sm:p-6">
        {call.lines.map((line, i) => {
          const style: CSSProperties = { animationDelay: `${i * 110}ms` };
          const enter = "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 fill-mode-both duration-500";
          if (line.who === "action") {
            return (
              <li key={i} style={style} className={cn(enter, "flex items-center gap-2.5 rounded-xl border border-dashed border-brand-300/40 px-3.5 py-2.5")}>
                <Zap aria-hidden className="size-4 shrink-0 text-brand-300" />
                <span className="font-mono text-[12px] leading-snug text-brand-300">{line.text}</span>
              </li>
            );
          }
          const agent = line.who === "agent";
          return (
            <li key={i} style={style} className={cn(enter, "flex max-w-[88%] flex-col gap-1.5", agent ? "items-end self-end" : "items-start self-start")}>
              <span className="font-mono text-[11px] text-muted-foreground uppercase">{agent ? speakers.agent : speakers.caller}</span>
              <span
                className={cn(
                  "rounded-2xl px-4 py-2.5 text-small text-foreground",
                  agent ? "rounded-tr-md border border-brand-300/25 bg-brand-600/25" : "rounded-tl-md bg-white/[0.07]",
                )}
              >
                {line.text}
              </span>
              {checks && line.check ? (
                <span className={cn("flex items-center gap-1.5 text-[12px] font-medium", line.check.ok ? "text-brand-300" : "text-foreground")}>
                  {line.check.ok ? (
                    <CircleCheck aria-hidden className="size-3.5" />
                  ) : (
                    <TriangleAlert aria-hidden className="size-3.5" />
                  )}
                  {line.check.label}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
