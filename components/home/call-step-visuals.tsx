import { barHeights } from "@/components/ui/voice-bars";
import type { CallStep } from "@/content/landing";
import { cn } from "@/lib/utils";

/*
 * One visual per step of the call story (DESIGN-BRIEF §7.6). Each shows what that layer actually handles,
 * built from the hero's sample call. Rows enter one after another (motion-safe only); with reduced motion
 * everything is simply there.
 */

const stagger = (i: number, base = 90) => ({ animationDelay: `${i * base}ms` });

export function StepVisual({ step }: { step: CallStep }) {
  switch (step.kind) {
    case "sip":
      return <SipLog lines={step.log} />;
    case "noise":
      return <NoiseCompare before={step.before} after={step.after} />;
    case "stt":
      return <Streaming partials={step.partials} partialLabel={step.partialLabel} finalLabel={step.finalLabel} />;
    case "llm":
      return <ToolCalls calls={step.calls} />;
    case "tts":
      return <VoiceReply reply={step.reply} label={step.chunksLabel} />;
  }
}

/* A SIP exchange: the carrier's INVITE in, our answers back, then the media stream opens. */
function SipLog({ lines }: { lines: string[] }) {
  const last = lines.length - 1;
  return (
    <ol className="flex flex-col gap-2.5 font-mono text-[0.75rem] leading-relaxed sm:text-[0.8125rem]">
      {lines.map((line, i) => {
        const inbound = i === 0;
        const response = /^\d{3}\s/.test(line);
        return (
          <li key={line} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-2 motion-safe:animate-line-in" style={stagger(i, 160)}>
            <span aria-hidden className={cn(i === last ? "pt-[0.45em]" : "", "text-ash")}>
              {i === last ? <span className="block size-1.5 rounded-full bg-cobalt" /> : inbound ? "→" : response ? "←" : ""}
            </span>
            <span className={cn("break-all", inbound || i === last ? "text-foreground" : "text-muted-foreground")}>{line}</span>
          </li>
        );
      })}
    </ol>
  );
}

/* The same second of audio before and after noise removal. */
const NOISY = barHeights(72, 21);
const SPEECH = [
  [8, 22],
  [27, 44],
  [50, 63],
];
const CLEAN = barHeights(72, 5).map((h, i) => (SPEECH.some(([a, b]) => i >= a! && i <= b!) ? h : 0.05));

function NoiseCompare({ before, after }: { before: string; after: string }) {
  return (
    <div className="flex flex-col gap-7">
      {[
        { label: before, bars: NOISY.map((h, i) => (SPEECH.some(([a, b]) => i >= a! && i <= b!) ? h : h * 0.7)), tone: "bg-ash" },
        { label: after, bars: CLEAN, tone: "bg-foreground" },
      ].map((row, r) => (
        <div key={row.label} className="flex flex-col gap-3 motion-safe:animate-line-in" style={stagger(r, 220)}>
          <span className="label-mono text-muted-foreground">{row.label}</span>
          <div aria-hidden className="flex h-20 items-center justify-between">
            {row.bars.map((h, i) => (
              <span key={i} className={cn("w-[3px] rounded-full", row.tone)} style={{ height: `${Math.max(4, Math.round(h * 100))}%` }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* Streaming transcription: partial hypotheses firm up into the final line. */
function Streaming({ partials, partialLabel, finalLabel }: { partials: string[]; partialLabel: string; finalLabel: string }) {
  const last = partials.length - 1;
  return (
    <ol className="flex flex-col gap-3">
      {partials.map((text, i) => {
        const final = i === last;
        return (
          <li key={i} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-3 motion-safe:animate-line-in" style={stagger(i, 380)}>
            <span className={cn("label-mono", final ? "text-foreground" : "text-ash")}>{final ? finalLabel : partialLabel}</span>
            <span className={cn("text-[0.9375rem] leading-snug sm:text-body", final ? "text-foreground" : "text-muted-foreground")}>
              {text}
              {!final && i === last - 1 ? (
                <span aria-hidden className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-muted-foreground motion-safe:animate-caret" />
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/* Tool calls the model made, as the JSON it sent and what came back. */
function ToolCalls({ calls }: { calls: { tool: string; args: Record<string, string>; result: string }[] }) {
  return (
    <div className="flex flex-col gap-4 font-mono text-[0.75rem] leading-[1.75] sm:text-[0.8125rem]">
      {calls.map((c, i) => (
        <div key={c.tool} className="motion-safe:animate-line-in" style={stagger(i, 260)}>
          <pre className="overflow-x-auto whitespace-pre text-muted-foreground">
            <span className="text-ash">{"{"}</span>
            {"\n  "}
            <span className="text-foreground">&quot;tool&quot;</span>: &quot;{c.tool}&quot;,
            {"\n  "}
            <span className="text-foreground">&quot;args&quot;</span>: {"{ "}
            {Object.entries(c.args)
              .map(([k, v]) => `"${k}": "${v}"`)
              .join(", ")}
            {" }"}
            {"\n"}
            <span className="text-ash">{"}"}</span>
          </pre>
          <p className="mt-1 flex items-center gap-2 text-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-cobalt" />
            {c.result}
          </p>
        </div>
      ))}
    </div>
  );
}

/* The reply, streamed back as audio chunks while the sentence is still being spoken. */
function VoiceReply({ reply, label }: { reply: string; label: string }) {
  const chunks = reply.match(/[^,.]+[,.]?/g)?.map((s) => s.trim()).filter(Boolean) ?? [reply];
  return (
    <div className="flex flex-col gap-6">
      <span className="label-mono text-muted-foreground">{label}</span>
      <ol className="flex flex-col gap-4">
        {chunks.map((chunk, i) => (
          <li key={i} className="grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-3 motion-safe:animate-line-in" style={stagger(i, 420)}>
            <span className="label-mono text-ash">{String(i + 1).padStart(2, "0")}</span>
            <div className="flex flex-col gap-2">
              <div aria-hidden className="flex h-7 items-center gap-[3px]">
                {barHeights(18 + chunk.length / 2, 30 + i).map((h, j) => (
                  <span key={j} className="w-[3px] rounded-full bg-foreground" style={{ height: `${Math.round(h * 100)}%` }} />
                ))}
              </div>
              <span className="text-[0.9375rem] leading-snug text-foreground sm:text-body">{chunk}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
