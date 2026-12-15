import {
  AudioLines,
  CircleCheck,
  CodeXml,
  Database,
  LayoutDashboard,
  ListChecks,
  Lock,
  PhoneCall,
  RefreshCw,
  TriangleAlert,
  X,
} from "lucide-react";
import type { ProductDiagram } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Product diagrams, drawn in HTML and CSS so the labels (from content) wrap and scale on any screen.
 * They follow the section's tone through the colour tokens. Decorative motion only: dashed lines flow,
 * one node pulses; all of it stops under reduced motion.
 */
export function ProductDiagramView({ diagram, labels, caption }: { diagram: ProductDiagram; labels: string[]; caption?: string }) {
  const Diagram = DIAGRAMS[diagram];
  return (
    <figure className="mt-12 rounded-[1.75rem] border border-border bg-foreground/[0.025] p-5 sm:mt-14 sm:p-8 lg:p-12">
      <Diagram labels={labels} />
      {caption ? <figcaption className="mt-8 text-small text-muted-foreground">{caption}</figcaption> : null}
    </figure>
  );
}

/* Shared parts ------------------------------------------------------------------------------- */
const box = "rounded-xl border border-border bg-background px-4 py-3 text-small font-semibold text-foreground";
const accent = "rounded-xl bg-ink-950 px-5 py-4 font-display text-body font-bold text-white ring-2 ring-brand-600 dark:bg-brand-300 dark:text-ink-950 dark:ring-0";
const dashH = "border-t border-dashed border-foreground/30";
const dashV = "border-l border-dashed border-foreground/30";
const label = "font-mono text-[12px] text-muted-foreground uppercase";

/* stack · On-Prem: your data center holds every layer, your phone system and your storage ------ */
function Stack({ labels }: { labels: string[] }) {
  const [boundary, ...rest] = labels;
  const yours = rest.slice(-2);
  const layers = rest.slice(0, -2);
  return (
    <div className="rounded-[1.25rem] border-2 border-dashed border-brand-600/60 p-4 sm:p-7 dark:border-brand-300/50">
      <p className="flex items-center gap-2 font-mono text-[12px] text-link uppercase">
        <Lock aria-hidden className="size-3.5" />
        {boundary}
      </p>
      <ol className="mt-5 flex flex-col gap-2">
        {layers.map((l, i) => (
          <li
            key={l}
            className={cn(i === 0 ? accent : box, "flex items-center justify-between")}
            style={{ marginInline: `${Math.min(i, 4) * 1.5}%` }}
          >
            {l}
            <span aria-hidden className={cn("size-2 rounded-full", i === 0 ? "bg-brand-300 dark:bg-ink-950" : "bg-brand-600 dark:bg-brand-300")} />
          </li>
        ))}
      </ol>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {yours.map((y, i) => (
          <p key={y} className="flex items-center gap-3 rounded-xl border border-dashed border-foreground/30 px-4 py-3 text-small font-semibold text-foreground">
            {i === 0 ? <PhoneCall aria-hidden className="size-4 text-link" /> : <Database aria-hidden className="size-4 text-link" />}
            {y}
          </p>
        ))}
      </div>
    </div>
  );
}

/* simulate · Observe: scripted callers run against your agent; each call passes or fails --------- */
function Simulate({ labels }: { labels: string[] }) {
  const callers = labels.slice(0, -2);
  const [agent, report] = labels.slice(-2);
  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,0.8fr)] lg:gap-0">
      <ul className="flex flex-col gap-3">
        {callers.map((c, i) => (
          <li key={c} className="flex items-center">
            <span className="rounded-full border border-border bg-background px-4 py-2 text-small font-medium text-foreground">{c}</span>
            <span aria-hidden className={cn("ml-3 hidden flex-1 lg:block", dashH)} />
            <span aria-hidden className={cn("hidden size-1.5 rounded-full bg-brand-600 lg:block dark:bg-brand-300", i % 2 && "motion-safe:animate-pulse")} />
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-center gap-3 lg:px-6">
        <span aria-hidden className={cn("h-6 lg:hidden", dashV)} />
        <p className={cn(accent, "flex flex-col items-center gap-2 px-7 py-7 text-center")}>
          <AudioLines aria-hidden className="size-7" />
          {agent}
        </p>
        <span aria-hidden className={cn("h-6 lg:hidden", dashV)} />
      </div>
      <div className="flex items-center">
        <span aria-hidden className={cn("mr-4 hidden w-10 lg:block", dashH)} />
        <p className={cn(box, "flex flex-1 items-center gap-3 py-5")}>
          <ListChecks aria-hidden className="size-5 shrink-0 text-link" />
          {report}
        </p>
      </div>
    </div>
  );
}

/* trace · Observe: one call across every layer, the failing layer called out ------------------- */
const SPANS: [number, number][] = [
  [0, 100],
  [3, 92],
  [8, 22],
  [32, 26],
  [60, 24],
  [0, 100],
];
function Trace({ labels }: { labels: string[] }) {
  const layers = labels.slice(0, -1);
  const note = labels.at(-1);
  // The failing layer is marked in content with a leading "!".
  return (
    <ol className="flex flex-col gap-3">
      {layers.map((raw, i) => {
        const fail = raw.startsWith("!");
        const name = fail ? raw.slice(1) : raw;
        const [left, width] = SPANS[i % SPANS.length]!;
        return (
          <li key={name} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-5">
            <span className={cn("text-small", fail ? "font-semibold text-foreground" : "text-muted-foreground")}>{name}</span>
            <span className="relative block h-8 rounded-lg bg-foreground/[0.05]">
              <span
                className={cn(
                  "absolute inset-y-1 rounded-md",
                  fail ? "bg-brand-600 ring-2 ring-brand-600/30 dark:bg-brand-300 dark:ring-brand-300/30" : "bg-foreground/20",
                )}
                style={{ left: `${left}%`, width: `${width}%` }}
              />
              {fail ? (
                <span className="absolute top-1/2 hidden -translate-y-1/2 items-center gap-1.5 pl-3 text-[13px] font-semibold text-foreground sm:flex" style={{ left: `${left + width}%` }}>
                  <TriangleAlert aria-hidden className="size-4 text-link" />
                  {note}
                </span>
              ) : null}
            </span>
            {fail ? (
              <span className="col-span-2 flex items-center gap-1.5 text-[13px] font-semibold text-foreground sm:hidden">
                <TriangleAlert aria-hidden className="size-4 text-link" />
                {note}
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

/* loop · Observe: a failed call becomes a test that runs before every change ------------------- */
function Loop({ labels }: { labels: string[] }) {
  // Clockwise from top left: 1 → 2 (top right) → 3 (bottom right) → 4 (bottom left).
  const spots = ["left-0 top-0", "right-0 top-0", "right-0 bottom-0", "left-0 bottom-0"];
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-3xl sm:aspect-[16/7]">
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-[14%_12%] size-auto overflow-visible" fill="none">
        <rect x="0" y="0" width="100" height="100" rx="10" vectorEffect="non-scaling-stroke" className="stroke-foreground/25" strokeWidth={1.5} />
        <rect
          x="0"
          y="0"
          width="100"
          height="100"
          rx="10"
          vectorEffect="non-scaling-stroke"
          className="animate-svc-flow stroke-brand-600 dark:stroke-brand-300"
          strokeWidth={2}
          strokeDasharray="6 18"
          strokeLinecap="round"
        />
      </svg>
      <RefreshCw aria-hidden className="absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 text-foreground/25 sm:size-14" strokeWidth={1.5} />
      <ol>
        {labels.slice(0, 4).map((l, i) => (
          <li key={l} className={cn("absolute flex max-w-[46%] items-center gap-2.5 sm:max-w-[40%]", spots[i])}>
            <span className={cn(i === 0 ? accent : box, "flex items-center gap-2.5 px-3 py-2.5 sm:px-4 sm:py-3")}>
              <span className="font-mono text-[12px] opacity-60">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[13px] leading-tight sm:text-small">{l}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* one-api · Inference: your app, one API, six layers under it ---------------------------------- */
function OneApi({ labels }: { labels: string[] }) {
  const [app, api, ...layers] = labels;
  return (
    <div className="flex flex-col items-center">
      <p className={cn(box, "flex items-center gap-2.5")}>
        <CodeXml aria-hidden className="size-4 text-link" />
        {app}
      </p>
      <span aria-hidden className={cn("h-10", dashV)} />
      <p className={cn(accent, "w-full max-w-xl text-center text-[1.35rem]")}>{api}</p>
      <span aria-hidden className={cn("h-8", dashV)} />
      <ul className={cn("grid w-full grid-cols-2 gap-x-3 gap-y-6 pt-6 sm:grid-cols-3 lg:grid-cols-6", dashH)}>
        {layers.map((l) => (
          <li key={l} className={cn(box, "text-center")}>
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* routing · Inference: a request routed to a primary, failing over to a backup ----------------- */
function Routing({ labels }: { labels: string[] }) {
  const [request, router, primary, backup, note] = labels;
  return (
    <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-0">
      <p className={cn(box, "text-center lg:shrink-0")}>{request}</p>
      <span aria-hidden className={cn("mx-auto h-6 lg:mx-0 lg:h-auto lg:min-w-10 lg:flex-1", dashV, "lg:border-l-0 lg:border-t")} />
      <p className={cn(accent, "text-center lg:shrink-0")}>{router}</p>
      <span aria-hidden className={cn("mx-auto h-6 lg:mx-0 lg:h-auto lg:min-w-10 lg:flex-1", dashV, "lg:border-l-0 lg:border-t")} />
      <div className="flex flex-col gap-3 lg:w-[22rem] lg:shrink-0">
        <p className={cn(box, "flex items-center justify-between gap-3 border-dashed text-muted-foreground line-through decoration-foreground/40")}>
          {primary}
          <X aria-hidden className="size-4 shrink-0" />
        </p>
        <p className={cn(box, "flex items-center justify-between gap-3 border-brand-600 dark:border-brand-300")}>
          {backup}
          <CircleCheck aria-hidden className="size-4 shrink-0 text-link" />
        </p>
        <p className="flex items-center gap-2 text-[13px] text-muted-foreground">
          <RefreshCw aria-hidden className="size-3.5 text-link" />
          {note}
        </p>
      </div>
    </div>
  );
}

/* workspaces · White-label: one agency console, a separate workspace per client ---------------- */
function Workspaces({ labels }: { labels: string[] }) {
  const [consoleName, ...rest] = labels;
  const note = rest.at(-1);
  const clients = rest.slice(0, -1);
  return (
    <div className="flex flex-col items-center">
      <p className={cn(accent, "flex items-center gap-3")}>
        <LayoutDashboard aria-hidden className="size-5" />
        {consoleName}
      </p>
      <span aria-hidden className={cn("h-8", dashV)} />
      <ul className={cn("grid w-full grid-cols-1 gap-4 pt-0 sm:grid-cols-3 sm:pt-8", "sm:border-t sm:border-dashed sm:border-foreground/30")}>
        {clients.map((c) => (
          <li key={c} className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-5">
            <span className="flex items-center justify-between gap-3">
              <span className="font-display text-body font-bold text-foreground">{c}</span>
              <Lock aria-hidden className="size-4 text-link" />
            </span>
            <span aria-hidden className="flex flex-col gap-1.5">
              {[72, 54, 64].map((w) => (
                <span key={w} className="h-2 rounded-full bg-foreground/10" style={{ width: `${w}%` }} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p className={cn(label, "mt-6 flex items-center gap-2 normal-case")}>
        <Lock aria-hidden className="size-3.5 text-link" />
        {note}
      </p>
    </div>
  );
}

const DIAGRAMS: Record<ProductDiagram, (p: { labels: string[] }) => React.JSX.Element> = {
  stack: Stack,
  simulate: Simulate,
  trace: Trace,
  loop: Loop,
  "one-api": OneApi,
  routing: Routing,
  workspaces: Workspaces,
};
