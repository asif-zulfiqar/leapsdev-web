import { Check, Lock, Phone, Receipt } from "lucide-react";
import type { WhiteLabelPage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";
import { BrandMark, THEME } from "./theme";

/* White-label screens (sample data), all under one sample agency brand: the client's sign-in page on
   the agency's domain, the client's workspace, the console built up step by step, and small drawings
   for who it's for. */

const ink = THEME.ink;

/** The client's sign-in page, on the agency's domain, beside the client's workspace. */
export function ClientScreens({ b }: { b: WhiteLabelPage["brand"] }) {
  return (
    <div aria-hidden className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="flex flex-col overflow-hidden rounded-[1.25rem] border border-border bg-white">
        <p className="flex items-center justify-center gap-1.5 border-b border-border bg-paper px-3 py-2 font-mono text-[11px] text-ink-500">
          <Lock className="size-3" />
          {b.signIn.footer}
        </p>
        <div className="flex flex-1 flex-col justify-center gap-4 p-6 sm:p-7">
          <BrandMark mark="circle" className="size-7 bg-ink-950" />
          <p className="font-display text-[1.25rem] leading-tight font-bold">{b.signIn.title}</p>
          <div>
            <p className="text-[11px] text-ink-500">{b.signIn.email}</p>
            <p className="mt-1 h-9 rounded-lg border border-border" />
          </div>
          <p className={cn("rounded-lg py-2 text-center text-[13px] font-semibold", ink.button)}>{b.signIn.button}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[1.25rem] border border-border bg-white">
        <div className={cn("flex items-center gap-2.5 px-4 py-3", ink.side)}>
          <BrandMark mark="circle" className={cn("size-4", ink.mark)} />
          <span className="text-[13px] font-semibold text-white">{b.workspace.title}</span>
        </div>
        <div className="grid grid-cols-1 gap-5 p-5">
          <div>
            <p className="text-[11px] font-medium text-ink-500">{b.workspace.agentsTitle}</p>
            <ul className="mt-2 flex flex-col gap-1.5">
              {b.workspace.agents.map((a) => (
                <li key={a.name} className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-[13px]">
                  <span className="flex items-center gap-2">
                    <Phone className="size-3.5 text-ink-500" />
                    {a.name}
                  </span>
                  <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", a.state === "Live" ? "bg-brand-50 text-brand-700" : "bg-paper text-ink-500")}>{a.state}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-medium text-ink-500">{b.workspace.rolesTitle}</p>
            <ul className="mt-2 flex flex-col">
              {b.workspace.roles.map((r) => (
                <li key={r.person} className="flex items-center justify-between border-t border-border py-2 text-[13px] first:border-t-0">
                  <span className="flex items-center gap-2">
                    <span className="grid size-6 place-items-center rounded-full bg-paper text-[10px] font-semibold text-ink-500">{r.person.slice(0, 1)}</span>
                    {r.person}
                  </span>
                  <span className="font-mono text-[11px] text-ink-500">{r.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/** One step's card: the console as it stands after that step (stage 0–3). */
export function BuildCard({ stage, c }: { stage: number; c: WhiteLabelPage["steps"]["console"] }) {
  return (
    <div aria-hidden className="overflow-hidden rounded-xl bg-white text-ink-950">
      <div className={cn("flex items-center gap-2 px-3 py-2.5", ink.side)}>
        <BrandMark mark="circle" className={cn("size-3.5", ink.mark)} />
        <span className="text-[12px] font-semibold text-white">{c.brand}</span>
      </div>
      <div className="flex min-h-[7.5rem] flex-col gap-2 p-3">
        <p className={cn("flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[10.5px]", stage === 0 ? "bg-brand-50 text-brand-700" : "text-ink-500 ring-1 ring-border")}>
          <Lock className="size-3 shrink-0" />
          <span className="truncate">{c.domain}</span>
        </p>
        {stage >= 1 ? (
          <p className="flex items-center justify-between rounded-lg border border-border px-2.5 py-1.5 text-[12px]">
            <span className="font-semibold">{c.plan}</span>
            <span className="font-mono text-[11px] text-ink-500">{c.price}</span>
          </p>
        ) : (
          <span className="h-[1.875rem] rounded-lg border border-dashed border-border" />
        )}
        {stage >= 2 ? (
          <p className="flex items-center justify-between rounded-lg border border-border px-2.5 py-1.5 text-[12px]">
            <span>{c.client}</span>
            <span className="size-1.5 rounded-full bg-brand-600" />
          </p>
        ) : (
          <span className="h-[1.875rem] rounded-lg border border-dashed border-border" />
        )}
        {stage >= 3 ? (
          <p className="flex items-center justify-between rounded-lg bg-brand-50 px-2.5 py-1.5 text-[12px] text-brand-700">
            <span className="flex items-center gap-1.5">
              <Receipt className="size-3.5" />
              {c.invoice}
            </span>
            <span className="flex items-center gap-1 font-semibold">
              <Check className="size-3.5" />
              {c.paid}
            </span>
          </p>
        ) : (
          <span className="h-[1.875rem] rounded-lg border border-dashed border-border" />
        )}
      </div>
    </div>
  );
}

/** Small drawings for the three audiences: client cards, an app with a call button, a desk phone. */
export function AudienceArt({ i }: { i: number }) {
  if (i === 0)
    return (
      <svg viewBox="0 0 160 110" aria-hidden className="h-24 w-auto">
        {[0, 1, 2].map((k) => (
          <g key={k} transform={`translate(${24 + k * 18} ${12 + k * 16})`}>
            <rect width={92} height={52} rx={8} className="fill-white stroke-brand-600" strokeWidth={1.25} />
            <circle cx={14} cy={14} r={5} className="fill-brand-600" />
            <path d="M26 14 H70 M10 34 H58" className="stroke-brand-600/40" strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 160 110" aria-hidden className="h-24 w-auto">
        <rect x={14} y={10} width={132} height={90} rx={10} className="fill-white stroke-brand-600" strokeWidth={1.25} />
        <path d="M14 28 H146" className="stroke-brand-600" strokeWidth={1.25} />
        <path d="M28 46 H90 M28 60 H76 M28 74 H84" className="stroke-brand-600/40" strokeWidth={4} strokeLinecap="round" />
        <circle cx={118} cy={72} r={14} className="fill-brand-600" />
        <path d="M112 68 q2 8 10 10 l3 -3 -4 -3 -2 2 q-3 -1 -4 -4 l2 -2 -3 -4 Z" className="fill-white" />
      </svg>
    );
  return (
    <svg viewBox="0 0 160 110" aria-hidden className="h-24 w-auto">
      <path d="M22 96 L36 46 H124 L138 96 Z" className="fill-white stroke-brand-600" strokeWidth={1.25} strokeLinejoin="round" />
      <rect x={30} y={18} width={100} height={22} rx={11} className="fill-brand-50 stroke-brand-600" strokeWidth={1.25} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((k) => <rect key={`${r}-${k}`} x={58 + k * 16} y={56 + r * 12} width={10} height={6} rx={2} className="fill-brand-600/50" />),
      )}
      <rect x={96} y={54} width={24} height={14} rx={3} className="fill-brand-600" />
    </svg>
  );
}
