import { ArrowRight, Check, CircleCheck, TriangleAlert } from "lucide-react";
import { CtaLink } from "@/components/ui/cta-link";
import { numbered } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { industryBySlug } from "@/content/industries";
import { productsCopy } from "@/content/products";
import type { Industry, Product, ProductSection } from "@/content/types";
import { cn } from "@/lib/utils";
import { ProductDiagramView } from "./diagrams";
import { ProductFrame } from "./product-frame";
import { SampleCalls } from "./sample-calls";
import { Transcript } from "./transcript";

/**
 * The body of one product-page section, by kind. Every kind has its own visual device; the template
 * wraps it in a <section> with the tone and passes its number for the eyebrow.
 */
export function ProductSectionView({ section: s, n, id, product }: { section: ProductSection; n: number; id: string; product: Product }) {
  const head = <SectionHeading id={id} eyebrow={numbered(n, s.head.eyebrow)} title={s.head.title} lede={s.head.lede} />;

  switch (s.kind) {
    case "calls":
      return (
        <>
          {head}
          <SampleCalls calls={s.calls} label={productsCopy.sampleLabel} speakers={productsCopy.speakers} />
        </>
      );

    case "scored-call": {
      const checks = s.call.lines.flatMap((l) => (l.check ? [l.check] : []));
      return (
        <>
          {head}
          <div className="mt-12 grid grid-cols-1 items-start gap-8 sm:mt-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-12">
            <Transcript call={s.call} label={productsCopy.sampleLabel} speakers={productsCopy.speakers} checks />
            <div className="lg:sticky lg:top-32">
              <h3 className="text-h3 text-foreground">{s.scorecardTitle}</h3>
              <ul className="mt-5 border-t border-border">
                {checks.map((c) => (
                  <li key={c.label} className="flex items-center justify-between gap-4 border-b border-border py-4 text-body text-foreground">
                    {c.label}
                    {c.ok ? (
                      <CircleCheck aria-label="Passed" className="size-5 shrink-0 text-link" />
                    ) : (
                      <TriangleAlert aria-label="Missed" className="size-5 shrink-0 text-foreground" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      );
    }

    case "providers":
      return (
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            {head}
            <ul className="mt-10 border-t border-border">
              {s.rows.map((r) => (
                <li key={r.layer} className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-4 border-b border-border py-5">
                  <span className="grid size-11 place-items-center rounded-xl bg-ink-950 text-brand-300">
                    <Icon name={r.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display text-[1.35rem] leading-tight font-bold tracking-[-0.02em] text-foreground">{r.layer}</span>
                    <span className="mt-0.5 block text-small text-muted-foreground">{r.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <ProductFrame product={product} />
        </div>
      );

    case "steps":
      return (
        <>
          {head}
          <ol className="mt-12 grid grid-cols-1 gap-8 sm:mt-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {s.steps.map((step, i) => (
              <li key={step.title} className="relative lg:pr-8">
                <span className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-brand-600 font-display text-[1.35rem] font-bold text-foreground tabular-nums dark:border-brand-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < s.steps.length - 1 ? (
                    <span aria-hidden className="hidden flex-1 items-center lg:flex">
                      <span className="h-px flex-1 bg-foreground/20" />
                      <ArrowRight className="-ml-1 size-4 text-foreground/40" />
                    </span>
                  ) : null}
                </span>
                <h3 className="mt-6 font-display text-[1.6rem] leading-tight font-bold tracking-[-0.02em] text-foreground">{step.title}</h3>
                <p className="mt-2 max-w-[30ch] text-body text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </>
      );

    case "pillars":
      return (
        <>
          {head}
          <ul className="mt-12 grid grid-cols-1 border-t border-border sm:mt-16 lg:grid-cols-3">
            {s.items.map((p) => (
              <li key={p.title} className="border-b border-border py-10 lg:border-b-0 lg:px-10 lg:py-12 lg:first:pl-0 lg:not-first:border-l lg:last:pr-0">
                <h3 className="font-display text-[clamp(3.25rem,7vw,5.5rem)] leading-[0.9] font-bold tracking-[-0.045em] text-foreground">{p.title}</h3>
                <p className="mt-5 text-lede text-foreground">{p.body}</p>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-body text-muted-foreground">
                      <Check aria-hidden className="size-4 shrink-0 text-link" strokeWidth={2.5} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </>
      );

    case "features": {
      const [lead, ...rest] = s.items;
      if (!lead) return head;
      return (
        <>
          {head}
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            <li className="flex min-h-[18rem] flex-col justify-between gap-10 rounded-[1.75rem] bg-ink-950 p-7 text-white sm:p-9 md:col-span-2 lg:row-span-2" data-tone="dark">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-300 text-ink-950">
                <Icon name={lead.icon} className="size-7" />
              </span>
              <span>
                <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] font-bold tracking-[-0.03em]">{lead.title}</h3>
                <p className="mt-3 max-w-[40ch] text-lede text-muted-foreground">{lead.body}</p>
              </span>
            </li>
            {rest.map((f) => (
              <li key={f.title} className="flex flex-col gap-5 rounded-[1.25rem] border border-border p-6">
                <Icon name={f.icon} className="size-7 text-link" />
                <span>
                  <h3 className="text-h3 text-foreground">{f.title}</h3>
                  <p className="mt-1.5 text-small text-muted-foreground">{f.body}</p>
                </span>
              </li>
            ))}
          </ul>
        </>
      );
    }

    case "checklist":
      return (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">{head}</div>
          <ul className="border-t border-border">
            {s.items.map((it) => (
              <li key={it.title} className="flex items-start gap-5 border-b border-border py-7">
                <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-brand-600 text-white dark:bg-brand-300 dark:text-ink-950">
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                </span>
                <span>
                  <h3 className="font-display text-[1.5rem] leading-tight font-bold tracking-[-0.02em] text-foreground">{it.title}</h3>
                  <p className="mt-1.5 text-body text-muted-foreground">{it.body}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "options":
      return (
        <>
          {head}
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 lg:grid-cols-3 lg:gap-5">
            {s.options.map((o, i) => (
              <li key={o.name} className={cn("flex flex-col gap-6 rounded-[1.5rem] border p-7", i === 0 ? "border-brand-600 dark:border-brand-300" : "border-border")}>
                <span className="flex items-center justify-between">
                  <span className="font-display text-[1.9rem] leading-none font-bold tracking-[-0.03em] text-foreground">{o.name}</span>
                  <Icon name={o.icon} className="size-7 text-link" />
                </span>
                <dl className="border-t border-border text-small">
                  <div className="flex justify-between gap-4 border-b border-border py-3">
                    <dt className="text-muted-foreground">{s.labels.where}</dt>
                    <dd className="text-right font-semibold text-foreground">{o.where}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border py-3">
                    <dt className="text-muted-foreground">{s.labels.who}</dt>
                    <dd className="text-right font-semibold text-foreground">{o.who}</dd>
                  </div>
                </dl>
                <p className="text-body text-muted-foreground">{o.body}</p>
              </li>
            ))}
          </ul>
        </>
      );

    case "industries": {
      const list = s.slugs.map(industryBySlug).filter((x): x is Industry => Boolean(x));
      return (
        <>
          {head}
          <ul className="mt-12 grid grid-cols-1 gap-x-10 border-t border-border sm:mt-14 md:grid-cols-2">
            {list.map((x) => (
              <li key={x.slug} className="border-b border-border">
                <SmartLink href={`/industries/${x.slug}`} className="group flex items-center gap-5 py-6">
                  <Icon name={x.icon} className="size-8 shrink-0 text-link" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.5rem] leading-tight font-bold tracking-[-0.02em] text-foreground group-hover:text-link">{x.name}</span>
                    <span className="mt-1 block text-small text-muted-foreground">{x.line}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-link" />
                </SmartLink>
              </li>
            ))}
          </ul>
        </>
      );
    }

    case "audience":
      return (
        <>
          {head}
          <ul className="mt-12 border-t border-border sm:mt-14">
            {s.items.map((a) => (
              <li key={a.title} className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-5 gap-y-2 border-b border-border py-8 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-x-8">
                <Icon name={a.icon} className="size-9 text-link md:size-11" />
                <h3 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.02] font-bold tracking-[-0.03em] text-foreground">{a.title}</h3>
                <p className="col-start-2 text-lede text-muted-foreground md:col-start-3">{a.body}</p>
              </li>
            ))}
          </ul>
        </>
      );

    case "integrations":
      return (
        <>
          {head}
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {s.items.map((it, i) => (
              <li
                key={it.name}
                className={cn(
                  "flex min-h-[12rem] flex-col justify-between gap-8 rounded-[1.25rem] border p-6",
                  i === s.items.length - 1 ? "border-dashed border-foreground/30" : "border-border",
                )}
              >
                <span className="font-display text-[2.25rem] leading-none font-bold tracking-[-0.04em] text-foreground">{it.name}</span>
                <span className="text-small text-muted-foreground">{it.body}</span>
              </li>
            ))}
          </ul>
        </>
      );

    case "catalog":
      return (
        <>
          {head}
          <div className="mt-12 overflow-hidden rounded-[1.5rem] border border-border sm:mt-14">
            <table className="w-full text-left">
              <thead className="hidden bg-foreground/[0.04] sm:table-header-group">
                <tr>
                  <th scope="col" className="w-[30%] px-6 py-4 font-mono text-[12px] font-medium text-muted-foreground uppercase">
                    {s.labels.layer}
                  </th>
                  <th scope="col" className="px-6 py-4 font-mono text-[12px] font-medium text-muted-foreground uppercase">
                    {s.labels.options}
                  </th>
                </tr>
              </thead>
              <tbody>
                {s.rows.map((r) => (
                  <tr key={r.layer} className="flex flex-col border-t border-border first:border-t-0 sm:table-row sm:first:border-t">
                    <th scope="row" className="px-5 pt-5 font-display text-[1.25rem] font-bold tracking-[-0.02em] text-foreground sm:px-6 sm:py-5">
                      {r.layer}
                    </th>
                    <td className="px-5 pt-3 pb-5 sm:px-6 sm:py-5">
                      <span className="flex flex-wrap gap-2">
                        {r.options.map((o) => (
                          <span key={o} className="rounded-full border border-border bg-background px-3 py-1 text-small text-foreground">
                            {o}
                          </span>
                        ))}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );

    case "diagram":
      return (
        <>
          {head}
          <ProductDiagramView diagram={s.diagram} labels={s.labels} caption={s.caption} />
        </>
      );

    case "use-cases":
      return (
        <>
          {head}
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] border border-border bg-border sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {s.items.map((u) => (
              <li key={u.title} className="flex flex-col gap-6 bg-background p-7 sm:gap-10 sm:p-8">
                <span className="grid size-12 place-items-center rounded-full border border-border text-link">
                  <Icon name={u.icon} className="size-5" />
                </span>
                <span>
                  <h3 className="font-display text-[1.75rem] leading-tight font-bold tracking-[-0.025em] text-foreground">{u.title}</h3>
                  <p className="mt-2 text-body text-muted-foreground">{u.body}</p>
                </span>
              </li>
            ))}
          </ul>
        </>
      );

    case "pricing":
      return (
        <>
          {head}
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2 lg:gap-5">
            {s.plans.map((plan) => (
              <li
                key={plan.name}
                data-tone={plan.featured ? "dark" : undefined}
                className={cn(
                  "flex flex-col gap-8 rounded-[1.75rem] border p-7 sm:p-9",
                  plan.featured ? "border-brand-300/40 bg-ink-950 text-foreground" : "border-border bg-card",
                )}
              >
                <span>
                  <h3 className="font-display text-[1.5rem] leading-tight font-bold tracking-[-0.02em] text-foreground">{plan.name}</h3>
                  <p className="mt-1.5 text-small text-muted-foreground">{plan.body}</p>
                </span>
                <p className="flex items-baseline gap-3">
                  <span className="font-display text-[clamp(3.5rem,7vw,5.5rem)] leading-[0.9] font-bold tracking-[-0.05em] text-foreground tabular-nums">{plan.price}</span>
                  <span className="text-body text-muted-foreground">{plan.unit}</span>
                </p>
                <ul className="flex-1 border-t border-border">
                  {plan.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 border-b border-border py-3 text-body text-foreground">
                      <Check aria-hidden className="size-4 shrink-0 text-link" strokeWidth={2.5} />
                      {it}
                    </li>
                  ))}
                </ul>
                <CtaLink cta={{ ...plan.cta, variant: plan.featured ? "primary" : "secondary" }} size="lg" className="self-start rounded-full" />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-small text-muted-foreground">{s.note}</p>
        </>
      );
  }
}
