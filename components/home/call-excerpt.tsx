import type { SampleCall } from "@/content/types";
import { cn } from "@/lib/utils";

export type ExcerptLine = { who: "caller" | "agent"; text: string };

/** The call's last exchange: the caller's last line, with the agent's line before it and the reply after. */
export function lastExchange(call: SampleCall): ExcerptLine[] {
  const spoken = call.lines.filter((l): l is ExcerptLine => l.who !== "action");
  const last = spoken.findLastIndex((l) => l.who === "caller");
  return spoken.slice(Math.max(0, last - 1), last + 2).map(({ who, text }) => ({ who, text }));
}

/** Two or three spoken lines of a sample call. The agent reads brighter than the caller. Dark surfaces only. */
export function CallExcerpt({ lines, speakers }: { lines: ExcerptLine[]; speakers: { caller: string; agent: string } }) {
  return (
    <ol className="flex flex-col gap-3">
      {lines.map((line, i) => (
        <li
          key={i}
          className={cn(
            "grid grid-cols-[3.25rem_minmax(0,1fr)] items-baseline gap-2 text-[0.9375rem] leading-snug",
            line.who === "agent" ? "text-foreground" : "text-foreground/75",
          )}
        >
          <span className="text-[0.8125rem] text-foreground/75">{speakers[line.who]}</span>
          <span>{line.text}</span>
        </li>
      ))}
    </ol>
  );
}
