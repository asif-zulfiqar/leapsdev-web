import { Check } from "lucide-react";
import { VoiceBars, barHeights } from "@/components/ui/voice-bars";
import type { SampleCall } from "@/content/types";
import { cn } from "@/lib/utils";

type Line = SampleCall["lines"][number];
type Speakers = { caller: string; agent: string };

/** Something the agent did in a system: the signal check the hero's call panel uses. */
export function CallAction({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("flex items-start gap-3 text-[0.9375rem] leading-snug text-foreground/85", className)}>
      <span aria-hidden className="mt-px grid size-[1.125rem] shrink-0 place-items-center rounded-full bg-highlight text-highlight-foreground">
        <Check className="size-3" strokeWidth={3} />
      </span>
      {children}
    </span>
  );
}

/** The part of a sample call that one timeline step covers, with speech set large. The first step passes the
 * call's `context` and shows the line itself as a waveform. Lines enter one after another. */
export function CallLines({ lines, speakers, context }: { lines: Line[]; speakers: Speakers; context?: string }) {
  const spoken = lines.filter((l) => l.who !== "action").length;
  return (
    <div className="flex flex-col gap-8">
      {context ? (
        <div aria-hidden className={cn("flex h-14 items-center justify-between sm:h-20", spoken > 0 ? "text-foreground" : "text-muted-foreground/60")}>
          {barHeights(72, 12).map((h, i) => (
            // Nobody has spoken yet: the line is open but flat
            <span key={i} className="w-[3px] rounded-full bg-current max-sm:even:hidden" style={{ height: `${Math.round(h * (spoken > 0 ? 100 : 26))}%` }} />
          ))}
        </div>
      ) : null}
      {context ? <p className="text-[0.9375rem] text-muted-foreground">{context}</p> : null}
      {lines.length > 0 ? (
        <ol className="flex flex-col gap-5">
          {lines.map((line, i) => (
            <li key={i} className="motion-safe:animate-line-in" style={{ animationDelay: `${i * 160}ms` }}>
              {line.who === "action" ? (
                <CallAction className="sm:pl-[4.75rem]">{line.text}</CallAction>
              ) : (
                <Spoken line={line} speakers={speakers} className="sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-3" />
              )}
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}

function Spoken({ line, speakers, large = false, className }: { line: Line; speakers: Speakers; large?: boolean; className?: string }) {
  const agent = line.who === "agent";
  return (
    <div className={cn("grid grid-cols-1 items-baseline gap-1", className)}>
      <span className="text-[0.8125rem] text-muted-foreground">{agent ? speakers.agent : speakers.caller}</span>
      <span className={cn("font-display text-[1.125rem] leading-snug tracking-[-0.01em] sm:text-[1.25rem]", large && "lg:text-[1.5rem] lg:leading-[1.3] lg:tracking-[-0.015em]", agent ? "text-foreground" : "text-stone")}>{line.text}</span>
    </div>
  );
}

/** Each spoken line with the actions the agent took right after it. */
function turns(call: SampleCall) {
  const out: { line: Line; actions: string[] }[] = [];
  for (const line of call.lines) {
    const last = out.at(-1);
    if (line.who === "action" && last) last.actions.push(line.text);
    else out.push({ line, actions: [] });
  }
  return out;
}

/**
 * A whole call on one wide card: what is said on the left, and what the agent did in your systems on the
 * right, on the row where it happened. Below lg the actions follow their line.
 */
export function CallTranscript({ call, speakers }: { call: SampleCall; speakers: Speakers }) {
  return (
    <figure aria-label={call.context} className="flex flex-col">
      <figcaption className="flex items-center justify-between gap-8 pb-8 sm:pb-10">
        <span className="font-display text-h3 text-foreground">{call.context}</span>
        <VoiceBars count={34} seed={9} className="h-8 shrink-0 text-foreground/70 max-sm:hidden" />
      </figcaption>
      <ol>
        {turns(call).map(({ line, actions }, i) => (
          <li key={i} className="grid grid-cols-1 gap-x-10 gap-y-4 border-t border-white/10 py-5 last:pb-0 lg:grid-cols-[minmax(0,1fr)_19rem] lg:py-6 xl:gap-x-16">
            <Spoken line={line} speakers={speakers} large className="sm:grid-cols-[4.5rem_minmax(0,1fr)]" />
            {actions.length > 0 ? (
              <div className="flex flex-col gap-2 sm:max-lg:pl-[4.75rem] lg:pt-2">
                {actions.map((a) => (
                  <CallAction key={a}>{a}</CallAction>
                ))}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}
