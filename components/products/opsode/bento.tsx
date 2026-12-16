import { ArrowRight, CircleCheck, GitBranch, Globe, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import type { OpsodePage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";
import { CallsChart } from "./calls-chart";

type Bento = OpsodePage["bento"];

function Tile({ title, icon, className, children }: { title: string; icon: ReactNode; className?: string; children: ReactNode }) {
  return (
    <li className={cn("flex min-w-0 flex-col overflow-hidden rounded-[1.25rem] border border-border bg-white", className)}>
      <h3 className="flex items-center gap-2 border-b border-border px-5 py-3.5 font-sans text-[14px] font-semibold text-foreground">
        <span className="text-brand-700">{icon}</span>
        {title}
      </h3>
      <div className="flex flex-1 flex-col p-5">{children}</div>
    </li>
  );
}

/**
 * The platform as a bento of mini screens (sample data): the node editor, a REST call, numbers,
 * call analytics and uptime. Mixed sizes: editor and API on top, numbers and analytics, then uptime.
 */
export function OpsodeBento({ b }: { b: Bento }) {
  return (
    <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 lg:grid-cols-6 lg:gap-5">
      {/* Flow builder: a node and its settings */}
      <Tile title={b.flow.title} icon={<GitBranch className="size-4" />} className="lg:col-span-4">
        <div aria-hidden className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="relative flex flex-col items-center justify-center gap-3 rounded-xl bg-paper bg-dot-grid p-5">
            <span className="rounded-lg border border-border bg-white px-3 py-1.5 text-[12px] text-muted-foreground">{b.flow.from}</span>
            <span className="h-4 w-px bg-brand-600/50" />
            <span className="rounded-lg border-2 border-brand-600 bg-white px-4 py-2 text-[13px] font-semibold text-foreground shadow-card">{b.flow.node}</span>
            <span className="flex w-full max-w-[15rem] justify-between">
              <span className="ml-8 h-4 w-px bg-brand-600/50" />
              <span className="mr-8 h-4 w-px border-l border-dashed border-ink-500/50" />
            </span>
            <span className="flex w-full max-w-[15rem] justify-between gap-2">
              {b.flow.branches.map((br) => (
                <span key={br.to} className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-[12px] text-muted-foreground">
                  {br.to}
                </span>
              ))}
            </span>
          </div>
          <dl className="flex flex-col gap-3 text-[13px]">
            {b.flow.fields.map((f) => (
              <div key={f.label}>
                <dt className="text-[11px] font-medium text-muted-foreground">{f.label}</dt>
                <dd className="mt-1 rounded-lg border border-border bg-paper px-3 py-2 text-foreground">{f.value}</dd>
              </div>
            ))}
            <div>
              <dt className="text-[11px] font-medium text-muted-foreground">{b.flow.transitions}</dt>
              <dd className="mt-1 flex flex-col gap-1.5">
                {b.flow.branches.map((br) => (
                  <span key={br.to} className="flex items-center gap-2 text-foreground">
                    <span className="rounded bg-brand-50 px-1.5 py-0.5 font-mono text-[11px] text-brand-700">{br.when}</span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                    {br.to}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </Tile>

      {/* REST API */}
      <Tile title={b.api.title} icon={<span className="font-mono text-[11px] font-bold">{"{}"}</span>} className="lg:col-span-2">
        <pre aria-hidden className="flex-1 overflow-x-auto rounded-xl bg-ink-950 p-4 font-mono text-[12px] leading-[1.7] text-white/80">
          <span className="text-brand-300">{b.api.method}</span> {b.api.path}
          {"\n{\n"}
          {b.api.body.map((line) => `  ${line}\n`).join("")}
          {"}\n\n"}
          <span className="text-brand-300">{"← "}</span>
          {b.api.response}
        </pre>
      </Tile>

      {/* Numbers */}
      <Tile title={b.numbers.title} icon={<span className="font-mono text-[11px] font-bold">#</span>} className="lg:col-span-3">
        <table className="mb-5 w-full text-left text-[12.5px]">
          <thead>
            <tr className="text-[11px] text-muted-foreground">
              {b.numbers.columns.map((c, i) => (
                <th key={c} scope="col" className={cn("pb-2 font-medium", i === 2 && "hidden sm:table-cell")}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.numbers.rows.map((r) => (
              <tr key={r.number} className="border-t border-border">
                <td className="py-2.5 pr-3 font-mono text-[12px] whitespace-nowrap text-foreground">{r.number}</td>
                <td className="py-2.5 pr-3">
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-brand-700">{r.source}</span>
                </td>
                <td className="hidden py-2.5 pr-3 text-foreground sm:table-cell">{r.agent}</td>
                <td className="py-2.5 whitespace-nowrap text-muted-foreground">{r.direction}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p aria-hidden className="mt-auto flex items-center justify-center gap-2 rounded-lg border border-dashed border-border py-2.5 text-[12px] text-muted-foreground">
          <span className="text-[14px] leading-none text-brand-700">+</span>
          {b.numbers.add}
        </p>
      </Tile>

      {/* Analytics */}
      <Tile title={b.analytics.title} icon={<span className="font-mono text-[11px] font-bold">%</span>} className="lg:col-span-3">
        <div className="flex items-end justify-between gap-4">
          <p>
            <span className="block text-[11px] text-muted-foreground">{b.analytics.rate.label}</span>
            <span className="font-display text-[2rem] leading-none font-bold tracking-[-0.03em] text-foreground">{b.analytics.rate.value}</span>
          </p>
          <span className="rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground">{b.analytics.range}</span>
        </div>
        <CallsChart calls={b.analytics.calls} days={b.analytics.days} axis={b.analytics.axis} />
      </Tile>

      {/* Reliability: regions and the retry log */}
      <Tile title={b.reliability.title} icon={<Globe className="size-4" />} className="lg:col-span-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div aria-hidden className="relative h-44 overflow-hidden rounded-xl bg-ink-950 [background-image:radial-gradient(color-mix(in_oklab,var(--color-white)_14%,transparent)_1.2px,transparent_1.2px)] [background-size:14px_14px] sm:h-52">
            <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M27 40 Q38 18 49 31" fill="none" vectorEffect="non-scaling-stroke" strokeWidth={1.5} strokeDasharray="4 4" className="stroke-brand-300/70" />
              <path d="M49 31 Q62 30 70 52" fill="none" vectorEffect="non-scaling-stroke" strokeWidth={1.5} strokeDasharray="4 4" className="stroke-white/30" />
            </svg>
            {b.reliability.regions.map((r) => (
              <span key={r.name} style={{ left: `${r.x}%`, top: `${r.y}%` }} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5">
                <span className="relative flex size-3">
                  {r.status === "primary" ? <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-60 motion-safe:animate-ping" /> : null}
                  <span className={cn("relative inline-flex size-3 rounded-full border-2", r.status === "primary" ? "border-brand-300 bg-brand-300" : "border-white/50 bg-ink-950")} />
                </span>
                <span className="rounded bg-ink-800 px-1.5 py-0.5 font-mono text-[10px] text-white/80">{r.name}</span>
              </span>
            ))}
          </div>
          <ol aria-hidden className="flex flex-col justify-center gap-2.5 font-mono text-[12px]">
            {b.reliability.log.map((l) => (
              <li key={l.time + l.text} className="flex items-start gap-3">
                <span className="text-muted-foreground tabular-nums">{l.time}</span>
                {l.ok ? <CircleCheck className="mt-px size-3.5 shrink-0 text-brand-700" /> : <TriangleAlert className="mt-px size-3.5 shrink-0 text-danger" />}
                <span className="text-foreground">{l.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </Tile>
    </ul>
  );
}
