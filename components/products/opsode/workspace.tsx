import { ChevronDown, KeyRound, Lock } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import type { OpsodePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";
import { LiveCall } from "./live-call";

type Workspace = OpsodePage["hero"]["workspace"];

/* Flow canvas layout (percent of the canvas): the main path runs left to right, Answer sits under
   Look up order and Escalate under Verify caller. Edges are drawn in the same coordinates. */
const POS = [
  { x: 2, y: 12 },
  { x: 35, y: 12 },
  { x: 68, y: 12 },
  { x: 68, y: 60 },
  { x: 35, y: 60 },
] as const;
const EDGES = [
  { d: "M30 22 L35 22", dashed: false },
  { d: "M63 22 L68 22", dashed: false },
  { d: "M82 37 L82 60", dashed: false },
  { d: "M49 37 L49 60", dashed: true },
  { d: "M68 72 L63 72", dashed: false },
] as const;
const ACTIVE = 2; // the live call is at "Look up order"

/**
 * The Opsode workspace as the hero's product frame: sidebar, flow canvas with five connected nodes,
 * the providers panel set to your own accounts and a live call strip. Sample UI, described for
 * screen readers by one label. On phones it simplifies to the node list and the live call.
 */
export function Workspace({ w }: { w: Workspace }) {
  return (
    <div role="img" aria-label={w.label} className="overflow-hidden rounded-[1.25rem] border border-white/12 bg-ink-950 text-left shadow-[0_60px_120px_-40px_rgb(0_0_0/0.8)]">
      {/* Window bar */}
      <div aria-hidden className="flex h-10 items-center gap-3 border-b border-white/10 bg-ink-800/60 px-4">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </span>
        <span className="mx-auto rounded-md bg-white/[0.06] px-10 py-1 font-mono text-[11px] text-white/55">{w.address}</span>
        <span className="w-12" />
      </div>

      <div aria-hidden className="grid grid-cols-1 md:grid-cols-[10.5rem_minmax(0,1fr)_15rem] lg:grid-cols-[12rem_minmax(0,1fr)_17rem]">
        {/* Sidebar */}
        <nav className="hidden flex-col gap-1 border-r border-white/10 bg-ink-800/30 p-3 md:flex">
          <span className="mb-3 px-2.5 pt-1 font-display text-[15px] font-bold tracking-[-0.02em] text-white">Opsode</span>
          {w.nav.map((item, i) => (
            <span
              key={item.label}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px]",
                i === 0 ? "bg-white/[0.08] font-medium text-white" : "text-white/55",
              )}
            >
              <Icon name={item.icon} className={cn("size-4", i === 0 && "text-brand-300")} />
              {item.label}
            </span>
          ))}
        </nav>

        {/* Canvas */}
        <div className="min-w-0 border-white/10 md:border-r">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 px-4 py-3 sm:px-5">
            <span className="font-display text-[15px] font-bold text-white">{w.agent.name}</span>
            <span className="rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-white/60">{w.agent.status}</span>
            <span className="hidden gap-1 sm:flex">
              {w.agent.tabs.map((t, i) => (
                <span key={t} className={cn("rounded-md px-2.5 py-1 text-[12px]", i === 0 ? "bg-white/[0.08] text-white" : "text-white/50")}>
                  {t}
                </span>
              ))}
            </span>
            <span className="ml-auto rounded-md bg-signal px-3 py-1 text-[12px] font-semibold text-on-signal">{w.agent.publish}</span>
          </div>

          {/* Desktop: the flow graph */}
          <div className="relative hidden h-[19rem] bg-dot-grid md:block lg:h-[21rem]">
            <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {EDGES.map((e) => (
                <path
                  key={e.d}
                  d={e.d}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={1.5}
                  strokeDasharray={e.dashed ? "4 4" : undefined}
                  className={e.dashed ? "stroke-white/30" : "stroke-brand-300/70"}
                />
              ))}
            </svg>
            {w.nodes.map((n, i) => (
              <div
                key={n.title}
                style={{ left: `${POS[i]!.x}%`, top: `${POS[i]!.y}%` }}
                className={cn(
                  "absolute w-[28%] rounded-xl border bg-ink-800 px-3 py-2.5 lg:px-3.5 lg:py-3",
                  i === ACTIVE ? "border-brand-300 shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-brand-300)_18%,transparent)]" : "border-white/12",
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-brand-300 uppercase">{n.kind}</span>
                  {i === ACTIVE ? <span className="size-1.5 rounded-full bg-brand-300 motion-safe:animate-pulse" /> : null}
                </span>
                <span className="mt-1 block text-[13px] font-semibold text-white lg:text-[14px]">{n.title}</span>
                <span className="mt-0.5 block truncate font-mono text-[11px] text-white/50">{n.detail}</span>
              </div>
            ))}
          </div>

          {/* Phones: the same flow as a list */}
          <ol className="flex flex-col p-4 md:hidden">
            {w.nodes.map((n, i) => (
              <li key={n.title} className="relative flex items-center gap-3 pb-3 last:pb-0">
                {i < w.nodes.length - 1 ? <span className="absolute top-7 bottom-0 left-[0.6875rem] w-px bg-brand-300/40" /> : null}
                <span className={cn("relative grid size-[1.375rem] shrink-0 place-items-center rounded-full border text-[10px] font-semibold", i === ACTIVE ? "border-brand-300 bg-brand-300 text-ink-950" : "border-white/25 text-white/60")}>
                  {i + 1}
                </span>
                <span className={cn("flex min-w-0 flex-1 items-baseline justify-between gap-3 rounded-lg border px-3 py-2", i === ACTIVE ? "border-brand-300/60 bg-ink-800" : "border-white/10")}>
                  <span className="text-[13px] font-semibold text-white">{n.title}</span>
                  <span className="truncate font-mono text-[10px] text-white/50 uppercase">{n.kind}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Providers */}
        <div className="border-t border-white/10 p-4 md:border-t-0 lg:p-5">
          <p className="flex items-center justify-between text-[13px] font-semibold text-white">
            {w.providers.title}
            <KeyRound className="size-3.5 text-white/40" />
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-1 lg:gap-3">
            {w.providers.rows.map((r) => (
              <li key={r.layer}>
                <span className="block text-[11px] text-white/50">{r.layer}</span>
                <span className="mt-1 flex items-center justify-between rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-[12px] text-white">
                  {r.value}
                  <ChevronDown className="size-3.5 text-white/40" />
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 hidden items-center gap-1.5 text-[11px] text-brand-300 md:flex">
            <Lock className="size-3" />
            {w.providers.vault}
          </p>
        </div>
      </div>

      <LiveCall live={w.live} />
    </div>
  );
}
