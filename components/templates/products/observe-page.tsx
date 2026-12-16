import { Dashboard } from "@/components/products/observe/dashboard";
import { AlertRule, Comply, FailedCall, Scorecard, Waterfall } from "@/components/products/observe/panels";
import { SaveTest } from "@/components/products/observe/save-test";
import { TestRun } from "@/components/products/observe/test-run";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FaqList } from "@/components/ui/faq-list";
import { LeadForm } from "@/components/ui/lead-form";
import { StatusBadge } from "@/components/ui/status-badge";
import { TwoPart } from "@/components/ui/two-part";
import { forms } from "@/content/forms";
import { observePage as c } from "@/content/product-pages/observe";
import { productsCopy } from "@/content/products";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * /products/observability: the "dashboard" page (docs/PRODUCT-DESIGN.md). A split hero with the live
 * dashboard, a works-with strip, then one product screen per job: simulate (a test run), evaluate (a
 * scorecard), monitor (latency waterfall and an alert rule), comply, and debug (a failed call). Light
 * stretches are split by dotted rules rather than alternating backgrounds.
 */
export function ObservePage({ product: p }: { product: Product }) {
  return (
    <>
      {/* Hero: split, the dashboard takes 60% */}
      <section data-tone="dark" aria-labelledby="product-title" className="relative isolate overflow-hidden">
        <Container className="grid grid-cols-1 items-center gap-12 pt-32 pb-16 sm:pt-36 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14 lg:pt-36 lg:pb-24">
          <div>
            <Breadcrumb
              items={[
                { label: productsCopy.breadcrumb, href: "/#products" },
                { label: p.name, href: `/products/${p.slug}` },
              ]}
            />
            <p className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-brand-300">{p.name}</span>
              <StatusBadge status={productsCopy.statusLabel[p.status]} className="px-2.5 py-1 text-[12px]" />
            </p>
            <h1 id="product-title" className="mt-4 text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[0.98] font-bold tracking-[-0.04em] text-white">
              <TwoPart text={p.headline} payoffClassName="text-white/45" />
            </h1>
            <p className="mt-6 max-w-[34rem] text-lede text-white/70">{p.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {productsCopy.comingSoonCtas.map((cta) => (
                <CtaLink key={cta.label} cta={cta} size="lg" className={cn("w-full rounded-full sm:w-auto", cta.variant === "secondary" && "border-white/15 bg-white/5")} />
              ))}
            </div>
          </div>
          <Dashboard h={c.hero} sampleNote={c.sampleNote} />
        </Container>
      </section>

      {/* Works with: plain wordmarks, set as text */}
      <section data-tone="dark" aria-label={c.worksWith.label} className="border-y border-white/10">
        <Container className="flex flex-col items-start gap-4 py-7 sm:flex-row sm:items-center sm:gap-10">
          <p className="shrink-0 font-mono text-[12px] text-white/50 uppercase">{c.worksWith.label}</p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-3">
            {c.worksWith.items.map((w) => (
              <li key={w} className="font-display text-[1.375rem] font-bold tracking-[-0.02em] text-white/75">
                {w}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Simulate: the run table wide, three ruled columns under it */}
      <section data-tone="paper" aria-labelledby="observe-simulate" className="cv-auto">
        <Container className="py-section">
          <Head id="observe-simulate" eyebrow={c.simulate.eyebrow} title={c.simulate.title} lede={c.simulate.lede} />
          <div className="mt-12 sm:mt-14">
            <TestRun run={c.simulate.run} />
          </div>
          <Points items={c.simulate.points} />
        </Container>
      </section>

      {/* Evaluate: text beside the scorecard */}
      <section data-tone="paper" aria-labelledby="observe-evaluate" className="cv-auto">
        <Container className="border-t border-dashed border-ink-950/20 py-section">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <Head id="observe-evaluate" eyebrow={c.evaluate.eyebrow} title={c.evaluate.title} lede={c.evaluate.lede} />
              <dl className="mt-10 flex flex-col">
                {c.evaluate.points.map((pt) => (
                  <div key={pt.title} className="grid grid-cols-1 gap-1 border-t border-border py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
                    <dt className="font-semibold text-foreground">{pt.title}</dt>
                    <dd className="text-small text-muted-foreground">{pt.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Scorecard c={c.evaluate.card} />
          </div>
        </Container>
      </section>

      {/* Monitor: waterfall and alert rule */}
      <section data-tone="dark" aria-labelledby="observe-monitor" className="cv-auto">
        <Container className="py-section">
          <Head id="observe-monitor" eyebrow={c.monitor.eyebrow} title={c.monitor.title} lede={c.monitor.lede} />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-5">
            <Waterfall w={c.monitor.waterfall} />
            <AlertRule r={c.monitor.rule} />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-small text-white/60">{c.monitor.signalsLabel}</span>
            {c.monitor.signals.map((s) => (
              <span key={s} className="rounded-full border border-white/15 px-3 py-1 text-[13px] text-white/85">
                {s}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* Comply */}
      <section data-tone="dark" aria-labelledby="observe-comply" className="cv-auto">
        <Container className="border-t border-white/10 pt-20 pb-section sm:pt-24">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 id="observe-comply" className="text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-white">
              {c.comply.title}
            </h2>
            <p className="max-w-[34rem] text-lede text-white/65">{c.comply.lede}</p>
          </div>
          <div className="mt-10 sm:mt-12">
            <Comply c={c.comply} />
          </div>
        </Container>
      </section>

      {/* Debug: the failed call, the save chip, and what's extracted after every call */}
      <section data-tone="paper" aria-labelledby="observe-debug" className="cv-auto">
        <Container className="py-section">
          <Head id="observe-debug" eyebrow={c.debug.eyebrow} title={c.debug.title} lede={c.debug.lede} />
          <div className="mt-12 grid grid-cols-1 items-start gap-5 sm:mt-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="flex flex-col items-start gap-4">
              <div className="w-full">
                <FailedCall t={c.debug.timeline} />
              </div>
              <SaveTest idle={c.debug.save.idle} done={c.debug.save.done} />
            </div>
            <div aria-hidden className="rounded-[1.25rem] border border-border bg-white p-5 shadow-card sm:p-6">
              <p className="text-[14px] font-semibold text-foreground">{c.debug.analysis.title}</p>
              <dl className="mt-4 flex flex-col">
                {c.debug.analysis.fields.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-4 border-t border-border py-3">
                    <dt className="text-[12px] text-muted-foreground">{f.label}</dt>
                    <dd className="text-right font-mono text-[12px] text-foreground">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <p className="mt-6 text-[13px] text-muted-foreground">{c.sampleNote}</p>
        </Container>
      </section>

      {/* FAQ: heading on the left, held while the questions scroll */}
      {p.faq.length > 0 ? (
        <section data-tone="paper" aria-labelledby="observe-faq" className="cv-auto">
          <Container className="grid grid-cols-1 gap-10 border-t border-dashed border-ink-950/20 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="flex flex-col gap-4 lg:sticky lg:top-32 lg:self-start">
              <h2 id="observe-faq" className="text-h2 text-foreground">
                {c.faq.title}
              </h2>
              <p className="max-w-[28rem] text-body text-muted-foreground">{c.faq.lede}</p>
            </div>
            <FaqList items={p.faq} />
          </Container>
        </section>
      ) : null}

      {/* Waitlist */}
      <section id="waitlist" data-tone="dark" aria-labelledby="observe-waitlist" className="cv-auto scroll-mt-20">
        <Container className="flex flex-col items-center py-section text-center">
          <h2 id="observe-waitlist" className="max-w-[18ch] text-h2 text-white">
            {c.waitlist.title}
          </h2>
          <p className="mt-5 max-w-[34rem] text-lede text-white/65">{c.waitlist.lede}</p>
          <div className="mt-10 w-full max-w-2xl rounded-[1.25rem] border border-white/12 bg-ink-800/50 p-6 text-left sm:p-9">
            <LeadForm copy={forms.waitlist} product={p.name} />
          </div>
        </Container>
      </section>
    </>
  );
}

function Head({ id, eyebrow, title, lede }: { id: string; eyebrow?: string; title: string; lede?: string }) {
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.02] font-bold tracking-[-0.035em] text-foreground">
        {title}
      </h2>
      {lede ? <p className="max-w-[40rem] text-lede text-muted-foreground">{lede}</p> : null}
    </div>
  );
}

/** Three ruled columns of short feature text (under a wide product screen). */
function Points({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="mt-10 grid grid-cols-1 border-t border-border sm:mt-12 md:grid-cols-3">
      {items.map((pt) => (
        <li key={pt.title} className="border-b border-border py-6 md:border-b-0 md:border-l md:px-7 md:py-8 md:first:border-l-0 md:first:pl-0">
          <h3 className="text-[1.25rem] font-bold tracking-[-0.015em] text-foreground">{pt.title}</h3>
          <p className="mt-2 text-small text-muted-foreground">{pt.body}</p>
        </li>
      ))}
    </ul>
  );
}
