"use client";

import { Check, ChevronDown, CircleAlert, CircleCheck, Lock, Server } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Connect } from "@/components/mockups/how-visuals";
import type { ProductMockup } from "@/content/types";
import { useReveal, useSequence } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Mini mockup per product: enterprise voice AI UI (agent builder, on-prem dashboard, call QA,
 * white-label workspaces, one API). Sample UI only; final static state under reduced motion.
 */
export function ProductVisual({ mockup }: { mockup: ProductMockup }) {
  switch (mockup.kind) {
    case "builder":
      return <Builder m={mockup} />;
    case "dashboard":
      return <Dashboard m={mockup} />;
    case "qa":
      return <Qa m={mockup} />;
    case "brands":
      return <Brands m={mockup} />;
    case "connect":
      return <Connect v={mockup} />;
  }
}

/* Agent builder (Opsode): provider slots connect one by one; builder/API and cloud/on-prem toggles alternate */
function Builder({ m }: { m: Extract<ProductMockup, { kind: "builder" }> }) {
  const { ref, play, live, reduced } = useReveal<HTMLDivElement>(0.5);
  const connected = useSequence(play, reduced, m.providers.length, 420, 500);
  const tick = useAlternate(live && !reduced && connected >= m.providers.length, 2600);

  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-4">
      <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{m.title}</p>
      <ul className="flex flex-col gap-2">
        {m.providers.map((p, i) => {
          const on = i < connected;
          return (
            <li
              key={p.layer}
              className={cn(
                "flex items-center gap-3 rounded-control border bg-white/[0.03] px-3 py-2 transition-colors duration-500",
                on ? "border-brand-300/30" : "border-white/10",
              )}
            >
              <span className="min-w-0 text-[12px] leading-snug font-medium text-foreground sm:text-mock">{p.layer}</span>
              <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-[0.5rem] border border-white/12 bg-ink-800 py-1 pr-1 pl-2 text-[11px] whitespace-nowrap text-muted-foreground sm:gap-1.5 sm:pr-1.5 sm:pl-2.5 sm:text-[12px]">
                {p.value}
                <ChevronDown className="size-3.5" />
              </span>
              <span
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-full bg-brand-600 text-ink-950 transition-[opacity,scale] duration-300",
                  on ? "scale-100 opacity-100" : "scale-50 opacity-0",
                )}
              >
                <Check className="size-3" strokeWidth={3.5} />
              </span>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-2.5">
        <Segmented options={m.modes} active={tick % m.modes.length} reduced={reduced} />
        <Segmented options={m.deploy} active={(tick + 1) % m.deploy.length} reduced={reduced} />
      </div>
    </div>
  );
}

function Segmented({ options, active, reduced }: { options: string[]; active: number; reduced: boolean }) {
  return (
    <span className="relative inline-flex rounded-full border border-white/12 bg-ink-800 p-0.5">
      {options.map((o, i) => (
        <span key={o} className="relative px-3 py-1 text-[12px] font-medium whitespace-nowrap">
          {i === active ? (
            <motion.span
              layoutId={`seg-${options.join("-")}`}
              className="absolute inset-0 rounded-full bg-brand-600/30 ring-1 ring-brand-300/50"
              transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
            />
          ) : null}
          <span className={cn("relative transition-colors duration-300", i === active ? "text-foreground" : "text-muted-foreground")}>
            {o}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Counts up every `every` ms while `on` (pauses otherwise). */
function useAlternate(on: boolean, every: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = window.setInterval(() => setN((v) => v + 1), every);
    return () => window.clearInterval(id);
  }, [on, every]);
  return n;
}

/* On-prem dashboard: agents running inside the client's own data center --------------------- */
function Dashboard({ m }: { m: Extract<ProductMockup, { kind: "dashboard" }> }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.5);
  const shown = useSequence(play, reduced, m.rows.length, 380);
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{m.title}</p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-300/40 bg-brand-600/15 px-2 py-0.5 text-[11px] font-semibold text-brand-300">
          <Lock className="size-3" />
          {m.location}
        </span>
      </div>
      <ul className="flex flex-col gap-2">
        {m.rows.map((r, i) => {
          const running = !/paused/i.test(r.status);
          return (
            <motion.li
              key={r.name}
              initial={false}
              animate={{ opacity: i < shown ? 1 : 0, y: i < shown ? 0 : 6 }}
              transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
              className="flex items-center gap-3 rounded-control border border-white/10 bg-white/[0.03] px-3 py-2.5"
            >
              <Server className="size-4 shrink-0 text-brand-300" strokeWidth={1.75} />
              <span className="min-w-0 text-[12px] leading-snug font-medium text-foreground sm:text-mock">{r.name}</span>
              <span
                className={cn(
                  "ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold",
                  running ? "border-brand-300/40 bg-brand-600/15 text-brand-300" : "border-white/15 bg-white/[0.05] text-muted-foreground",
                )}
              >
                {running ? (
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-70 motion-safe:animate-ping" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-brand-300" />
                  </span>
                ) : null}
                {r.status}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

/* Call QA (Observe): checks tick in one by one, then the verdict ------------------------------ */
function Qa({ m }: { m: Extract<ProductMockup, { kind: "qa" }> }) {
  const { ref, play, reduced } = useReveal<HTMLDivElement>(0.5);
  const shown = useSequence(play, reduced, m.checks.length + 1, 420);
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{m.title}</p>
        <span className="text-[11px] text-muted-foreground">{m.call}</span>
      </div>
      <ul className="flex flex-col gap-2">
        {m.checks.map((c, i) => (
          <motion.li
            key={c.label}
            initial={false}
            animate={{ opacity: i < shown ? 1 : 0.25 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
            className="flex items-start gap-2.5 rounded-control border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] leading-snug text-foreground sm:text-mock"
          >
            {c.pass ? (
              <CircleCheck className="mt-px size-4 shrink-0 text-brand-300" strokeWidth={1.75} />
            ) : (
              <CircleAlert
                className="mt-px size-4 shrink-0 text-[color-mix(in_oklab,var(--color-danger)_70%,var(--color-white))]"
                strokeWidth={1.75}
              />
            )}
            {c.label}
          </motion.li>
        ))}
      </ul>
      <motion.span
        initial={false}
        animate={{ opacity: shown > m.checks.length ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.35 }}
        className="inline-flex items-center gap-2 self-start rounded-full border border-[color-mix(in_oklab,var(--color-danger)_45%,transparent)] bg-[color-mix(in_oklab,var(--color-danger)_12%,transparent)] px-2.5 py-1 text-[11px] font-semibold text-[color-mix(in_oklab,var(--color-danger)_60%,var(--color-white))]"
      >
        {m.verdict}
      </motion.span>
    </div>
  );
}

/* White-label: the agency's workspace and its clients' workspaces on one stack ---------------- */
function Brands({ m }: { m: Extract<ProductMockup, { kind: "brands" }> }) {
  const { ref, live, reduced } = useReveal<HTMLDivElement>(0.4);
  const tick = useAlternate(live && !reduced, 1800);
  const active = tick % m.brands.length;
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-3">
      <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{m.title}</p>
      <ul className="flex flex-col gap-2">
        {m.brands.map((b, i) => (
          <li
            key={`${b}-${i}`}
            className={cn(
              "flex items-center gap-3 rounded-control border px-3 py-2.5 transition-[border-color,background-color] duration-500",
              i === active ? "border-brand-300/45 bg-brand-600/10" : "border-white/10 bg-white/[0.03]",
            )}
          >
            <span
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-md text-[10px] font-bold",
                i === 0 ? "bg-brand-600 text-ink-950" : "bg-white/10 text-foreground",
              )}
            >
              {String.fromCharCode(65 + i)}
            </span>
            <span className="text-mock font-medium text-foreground">{b}</span>
            {i === active ? <Check className="ml-auto size-3.5 text-brand-300" strokeWidth={3} /> : null}
          </li>
        ))}
      </ul>
      <p className="border-t border-white/10 pt-2.5 text-[11px] text-muted-foreground">{m.poweredBy}</p>
    </div>
  );
}
