import { Check, ChevronDown, Lock } from "lucide-react";
import type { ReactNode } from "react";
import type { OpsodePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type Steps = OpsodePage["steps"];

/** A small screen under each step (sample UI). */
function Screen({ children }: { children: ReactNode }) {
  return <div aria-hidden className="mt-6 flex-1 rounded-xl border border-white/10 bg-ink-800/60 p-3.5 text-[12px] text-white/80">{children}</div>;
}

function Cards({ c, i }: { c: Steps["cards"]; i: number }) {
  if (i === 0)
    return (
      <Screen>
        <p className="mb-2.5 flex items-center gap-1.5 font-semibold text-white">
          <Lock className="size-3 text-brand-300" />
          {c.vault.title}
        </p>
        <ul className="flex flex-col gap-1.5">
          {c.vault.rows.map((r) => (
            <li key={r.layer} className="flex items-center justify-between gap-2 rounded-md bg-white/[0.04] px-2 py-1">
              <span className="w-14 text-white/60">{r.layer}</span>
              <span className="font-mono text-[11px] text-white/45">{r.key}</span>
              <Check className="size-3 text-brand-300" />
            </li>
          ))}
        </ul>
      </Screen>
    );
  if (i === 1)
    return (
      <Screen>
        <span className="flex rounded-lg bg-white/[0.06] p-0.5">
          {c.build.modes.map((m, k) => (
            <span key={m} className={cn("flex-1 rounded-md py-1 text-center", k === 0 ? "bg-white/[0.12] font-semibold text-white" : "text-white/50")}>
              {m}
            </span>
          ))}
        </span>
        <span className="mt-3 flex flex-col items-start gap-1">
          {c.build.nodes.map((n, k) => (
            <span key={n} className="flex items-center gap-2">
              <span className={cn("size-2 rounded-full", k === c.build.nodes.length - 1 ? "bg-brand-300" : "bg-white/30")} />
              <span className="rounded-md border border-white/10 px-2 py-0.5">{n}</span>
            </span>
          ))}
        </span>
      </Screen>
    );
  if (i === 2)
    return (
      <Screen>
        <p className="font-mono text-[12px] text-white">{c.assign.number}</p>
        <p className="mt-0.5 text-[11px] text-white/45">{c.assign.source}</p>
        <p className="mt-3 text-[11px] text-white/45">{c.assign.agentLabel}</p>
        <span className="mt-1 flex items-center justify-between rounded-md border border-brand-300/40 bg-white/[0.04] px-2 py-1 text-white">
          {c.assign.agent}
          <ChevronDown className="size-3 text-white/40" />
        </span>
        <span className="mt-3 flex gap-1.5">
          {c.assign.directions.map((d) => (
            <span key={d} className="flex items-center gap-1 rounded-full bg-brand-300/15 px-2 py-0.5 text-[11px] text-brand-300">
              <Check className="size-3" />
              {d}
            </span>
          ))}
        </span>
      </Screen>
    );
  return (
    <Screen>
      <span className="flex items-center gap-2 font-semibold text-white">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2 rounded-full bg-brand-300" />
        </span>
        {c.live.status}
      </span>
      <dl className="mt-3 grid grid-cols-3 gap-2">
        {c.live.rows.map((r) => (
          <div key={r.label} className="rounded-md bg-white/[0.04] px-2 py-1.5">
            <dt className="text-[10px] text-white/45">{r.label}</dt>
            <dd className="font-display text-[1.25rem] font-bold text-white tabular-nums">{r.value}</dd>
          </div>
        ))}
      </dl>
    </Screen>
  );
}

/** Four steps on one horizontal line (a real sequence), each with the screen it happens on. Vertical on phones. */
export function OpsodeSteps({ s }: { s: Steps }) {
  return (
    <ol className="relative mt-14 grid grid-cols-1 gap-12 sm:mt-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      <span aria-hidden className="absolute top-[0.9375rem] right-0 left-0 hidden h-px bg-linear-to-r from-brand-300/70 via-brand-300/40 to-brand-300/10 lg:block" />
      {s.items.map((step, i) => (
        <li key={step.title} className="relative flex flex-col">
          <span className="relative flex items-center gap-3">
            <span className="grid size-[1.875rem] place-items-center rounded-full border border-brand-300 bg-ink-950 font-mono text-[12px] text-brand-300">{i + 1}</span>
          </span>
          <h3 className="mt-5 text-[1.375rem] leading-tight font-bold tracking-[-0.02em] text-white">{step.title}</h3>
          <p className="mt-2 text-small text-white/65">{step.body}</p>
          <Cards c={s.cards} i={i} />
        </li>
      ))}
    </ol>
  );
}
