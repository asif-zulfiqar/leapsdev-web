import { barHeights } from "@/components/ui/voice-bars";
import type { CallStep } from "@/content/landing";
import { opsodeDashboard } from "@/content/landing";
import { cn } from "@/lib/utils";

/*
 * One visual per step of the call story (DESIGN-BRIEF §7.6), on a dark panel. Each shows what that layer actually handles,
 * built from the hero's sample call: the caller's sentence, its transcript, the tool calls, the reply, and
 * the call's row in Opsode. Rows enter one after another (motion-safe only); with reduced motion
 * everything is simply there.
 */

/** What is said on the call, set as speech: larger than the interface text around it. */
const SENTENCE = "font-display text-[1.125rem] leading-snug tracking-[-0.01em] sm:text-[1.375rem]";

const stagger = (i: number, base = 90) => ({ animationDelay: `${i * base}ms` });

export function StepVisual({ step }: { step: CallStep }) {
  switch (step.kind) {
    case "speak":
      return <CallerSpeaks line={step.line} speaker={step.speaker} endLabel={step.latency.label} />;
    case "stt":
      return <Streaming partials={step.partials} partialLabel={step.partialLabel} finalLabel={step.finalLabel} />;
    case "llm":
      return <ToolCalls calls={step.calls} />;
    case "tts":
      return <VoiceReply reply={step.reply} label={step.chunksLabel} />;
    case "log":
      return <CallLogged />;
  }
}

/* The caller's sentence as audio: a waveform, the words under it, and the end of turn the voice activity
   detector marks when the caller stops. */
const SPOKEN = barHeights(64, 13);

function CallerSpeaks({ line, speaker, endLabel }: { line: string; speaker: string; endLabel: string }) {
  return (
    <div className="flex flex-col gap-8">
      {/* Speech, a short silence, then the end-of-turn mark right after it. Phones show every other bar. */}
      <div aria-hidden className="flex h-24 items-stretch motion-safe:animate-line-in sm:h-32">
        <div className="flex min-w-0 flex-1 items-center justify-between overflow-hidden">
          {SPOKEN.map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-foreground max-sm:even:hidden" style={{ height: `${Math.round(h * 100)}%` }} />
          ))}
        </div>
        <div className="ml-5 flex shrink-0 gap-2.5 sm:ml-8">
          <span className="w-0.5 rounded-full bg-signal" />
          <span className="text-[0.8125rem] leading-none whitespace-nowrap text-muted-foreground">{endLabel}</span>
        </div>
      </div>
      <p className={cn(SENTENCE, "text-foreground motion-safe:animate-line-in")} style={stagger(1, 220)}>
        <span className="sr-only">{speaker}: </span>
        {line}
      </p>
    </div>
  );
}

/* Streaming transcription: partial hypotheses firm up into the final line. Grey is partial, white is final. */
function Streaming({ partials, partialLabel, finalLabel }: { partials: string[]; partialLabel: string; finalLabel: string }) {
  const last = partials.length - 1;
  return (
    <ol className="flex flex-col gap-4 sm:gap-5">
      {partials.map((text, i) => {
        const final = i === last;
        return (
          <li
            key={i}
            className={cn(SENTENCE, "motion-safe:animate-line-in", final ? "text-foreground" : "text-muted-foreground")}
            style={stagger(i, 280)}
          >
            <span className="sr-only">{final ? finalLabel : partialLabel}: </span>
            {text}
            {final ? (
              <span aria-hidden className="ml-1 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-foreground motion-safe:animate-caret" />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

/* Tool calls the model made, as the JSON it sent and what came back. */
function ToolCalls({ calls }: { calls: { tool: string; args: Record<string, string>; result: string }[] }) {
  return (
    <div className="flex flex-col gap-4 font-mono text-[0.75rem] leading-[1.7] sm:text-small sm:leading-[1.65]">
      {calls.map((c, i) => (
        <div key={c.tool} className="motion-safe:animate-line-in" style={stagger(i, 260)}>
          <pre className="overflow-x-auto whitespace-pre text-muted-foreground">
            <span>{"{"}</span>
            {"\n  "}
            <span className="text-foreground">&quot;tool&quot;</span>: &quot;{c.tool}&quot;,
            {"\n  "}
            <span className="text-foreground">&quot;args&quot;</span>:{" "}
            {/* One argument stays inline; several go one per line, so the call fits a phone without scrolling */}
            {Object.keys(c.args).length > 1
              ? `{\n${Object.entries(c.args)
                  .map(([k, v]) => `    "${k}": "${v}"`)
                  .join(",\n")}\n  }`
              : `{ ${Object.entries(c.args)
                  .map(([k, v]) => `"${k}": "${v}"`)
                  .join(", ")} }`}
            {"\n"}
            <span>{"}"}</span>
          </pre>
          <p className="mt-1 flex items-center gap-2 text-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-signal" />
            {c.result}
          </p>
        </div>
      ))}
    </div>
  );
}

/* The reply, streamed back sentence by sentence as audio. */
function VoiceReply({ reply, label }: { reply: string; label: string }) {
  const chunks = reply.match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()).filter(Boolean) ?? [reply];
  return (
    <ol aria-label={label} className="flex flex-col gap-8 sm:gap-10">
      {chunks.map((chunk, i) => (
        <li key={i} className="flex flex-col gap-4 motion-safe:animate-line-in" style={stagger(i, 420)}>
          <div aria-hidden className="flex h-12 items-center gap-[3px] overflow-hidden sm:h-16 sm:gap-1">
            {barHeights(Math.round(chunk.length * 1.4), 30 + i).map((h, j) => (
              <span key={j} className="w-[3px] min-w-px rounded-full bg-foreground" style={{ height: `${Math.round(h * 100)}%` }} />
            ))}
          </div>
          <span className={cn(SENTENCE, "text-foreground")}>{chunk}</span>
        </li>
      ))}
    </ol>
  );
}

/* The call as it lands in Opsode: one row of the calls list, the same data as the dashboard below. */
function CallLogged() {
  const d = opsodeDashboard;
  const fee = ((d.call.duration / 60) * d.fee.rate).toFixed(3);
  const time = `${Math.floor(d.call.duration / 60)}:${String(d.call.duration % 60).padStart(2, "0")}`;
  // mono: ids, durations and prices only (REDESIGN-V2 §2); words stay in Inter
  const rows: [string, string, boolean][] = [
    [d.call.crumb, d.call.id, true],
    [d.meta.direction, d.call.direction, false],
    [d.fee.durationLabel, time, true],
    [d.call.status, d.call.outcome, false],
    [d.fee.title, `$${fee}`, true],
  ];
  return (
    <dl className="flex flex-col text-small sm:text-[0.9375rem]">
      {rows.map(([k, v, mono], i) => (
        <div
          key={k}
          className="flex items-baseline justify-between gap-6 border-t border-graphite py-3.5 first:border-t-0 first:pt-0 last:pb-0 motion-safe:animate-line-in"
          style={stagger(i, 120)}
        >
          <dt className="text-muted-foreground">{k}</dt>
          <dd className={cn("text-right text-foreground", mono && "font-mono text-[0.8125rem] tabular-nums sm:text-small")}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
