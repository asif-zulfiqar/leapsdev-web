"use client";

import { Check, SendHorizontal } from "lucide-react";
import { useMemo } from "react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { home } from "@/content/home";
import type { ChatMessage } from "@/content/types";
import { useLoopClock } from "@/hooks/use-loop-clock";
import { initials } from "@/lib/links";
import { cn } from "@/lib/utils";

const ui = home.ui.mockups;
const TYPING_MS = 1300; // agent "typing…" before each reply
const READ_MS = 1700; // pause before the customer's next message
const CAPTURE_MS = 1100;
const HOLD_MS = 4200;

type ChatMockupProps = {
  header: { title: string; subtitle: string };
  messages: ChatMessage[];
  capture: { label: string; fields: { label: string; value: string }[] };
  className?: string;
};

/** WhatsApp-style thread that plays itself: customer asks, agent types and answers, lead gets captured. */
export function ChatMockup({ header, messages, capture, className }: ChatMockupProps) {
  const schedule = useMemo(() => {
    const at: number[] = [];
    messages.forEach((m, i) => {
      at.push(i === 0 ? 0 : at[i - 1]! + (m.from === "agent" ? TYPING_MS : READ_MS));
    });
    const captureAt = (at.at(-1) ?? 0) + CAPTURE_MS;
    return { at, captureAt, total: captureAt + HOLD_MS };
  }, [messages]);

  const { ref, t } = useLoopClock<HTMLDivElement>(schedule.total, { startMs: schedule.at[3] ?? 0 });
  const visible = schedule.at.filter((a) => a <= t).length;
  const next = messages[visible];
  const typing = next?.from === "agent" && t - (schedule.at[visible - 1] ?? 0) > 250;
  const captured = t >= schedule.captureAt;

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "flex flex-col overflow-hidden rounded-frame border border-border bg-card text-mock text-card-foreground shadow-frame",
        className,
      )}
    >
      <header className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600/20 font-display text-small font-bold text-brand-300">
          {initials(header.title)}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-small font-semibold">{header.title}</span>
          <span className="flex items-center gap-1.5 truncate text-muted-foreground">
            <span className="size-1.5 shrink-0 rounded-full bg-brand-300" />
            {header.subtitle}
          </span>
        </span>
        <WhatsAppIcon className="ml-auto size-5 shrink-0 text-muted-foreground" />
      </header>

      <div className="relative h-[19rem] overflow-hidden bg-dot-grid px-3 pt-3 pb-3 [mask-image:linear-gradient(to_bottom,transparent,black_3rem)]">
        <ol className="flex h-full flex-col justify-end gap-2">
          {messages.slice(0, visible).map((m, i) => (
            <Bubble key={i} message={m} />
          ))}
          {typing ? (
            <li className="flex justify-end">
              <span className="flex gap-1 rounded-2xl rounded-br-md bg-brand-700 px-3.5 py-3">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="size-1.5 rounded-full bg-white/80 motion-safe:animate-pulse"
                    style={{ animationDelay: `${d * 180}ms` }}
                  />
                ))}
              </span>
            </li>
          ) : null}
          {captured ? (
            <li className="mt-1 rounded-card border border-brand-600/40 bg-brand-600/10 p-3">
              <p className="flex items-center gap-2 font-medium text-brand-300">
                <span className="grid size-4 place-items-center rounded-full bg-brand-600 text-ink-950">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
                {capture.label}
              </p>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                {capture.fields.map((f) => (
                  <div key={f.label} className="contents">
                    <dt className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{f.label}</dt>
                    <dd className="truncate">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ) : null}
        </ol>
      </div>

      <footer className="flex items-center gap-2 border-t border-border px-3 py-2.5">
        <span className="flex-1 truncate rounded-full bg-foreground/[0.06] px-3.5 py-2 text-muted-foreground">
          {ui.messagePlaceholder}
        </span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-600 text-ink-950">
          <SendHorizontal className="size-3.5" strokeWidth={2.25} />
        </span>
      </footer>
    </div>
  );
}

function Bubble({ message }: { message: ChatMessage }) {
  const agent = message.from === "agent";
  return (
    <li className={cn("flex", agent ? "justify-end" : "justify-start")}>
      <span
        className={cn(
          "max-w-[85%] rounded-2xl px-3 py-2 leading-relaxed",
          agent ? "rounded-br-md bg-brand-700 text-white" : "rounded-bl-md bg-foreground/[0.08] text-foreground",
        )}
      >
        {message.text}
        <span className={cn("ml-2 inline-block translate-y-0.5 text-[10px] tabular-nums", agent ? "text-white/60" : "text-muted-foreground")}>
          {message.time}
        </span>
      </span>
    </li>
  );
}
