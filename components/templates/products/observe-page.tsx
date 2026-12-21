import { Check } from "lucide-react";
import { ComingSoonHero } from "@/components/sections/coming-soon-hero";
import { FaqSplit } from "@/components/sections/faq-split";
import { FormClosing } from "@/components/sections/form-closing";
import { NameStrip } from "@/components/sections/name-strip";
import { BentoCard } from "@/components/ui/bento-card";
import { Photo } from "@/components/ui/photo";
import { ScreenPanel, ScreenStage } from "@/components/ui/screen-panel";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { VoiceBars } from "@/components/ui/voice-bars";
import { forms } from "@/content/forms";
import { photos } from "@/content/photos";
import { observePage as c } from "@/content/product-pages/observe";
import type { Product } from "@/content/types";

/**
 * /products/observability (REDESIGN-V2): simulated callers as a bento, scoring beside a call's transcript, the
 * analytics screen at full width for monitoring, compliance as photo and paper cards, and one misheard number,
 * set large, for debugging.
 */
export function ObservePage({ product: p }: { product: Product }) {
  const [lead, ...points] = c.simulate.points;
  const { heard, heardLabel, said, saidLabel, title: failedAt } = c.debug.timeline.failure;

  return (
    <>
      <ComingSoonHero product={p} />
      <NameStrip label={c.worksWith.label} items={c.worksWith.items} />

      {/* Simulate: the callers on a cobalt card, two plain ones beside it */}
      <Section tone="ink" aria-labelledby="observe-simulate" className="cv-auto">
        <SectionHeading id="observe-simulate" title={c.simulate.title} lede={c.simulate.lede} layout="split" />
        <ul className="mt-visual grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:grid-rows-2 lg:gap-5">
          {lead ? (
            <BentoCard title={lead.title} body={lead.body} atmos="aura-cobalt" lead className="lg:row-span-2">
              <span className="flex flex-col">
                {c.simulate.run.callers.map((caller, i) => (
                  <span key={caller.name} className="flex items-center gap-5 border-t border-white/20 py-3.5 first:border-t-0 first:pt-0">
                    <VoiceBars count={22} seed={i + 2} className="h-6 shrink-0 gap-[3px] text-foreground" />
                    <span className="min-w-0 flex-1 truncate text-body font-medium text-foreground">{caller.name}</span>
                    <span className="hidden text-small text-foreground sm:block">{caller.accent}</span>
                  </span>
                ))}
              </span>
            </BentoCard>
          ) : null}
          {points.map((pt, i) => (
            <BentoCard key={pt.title} title={pt.title} body={pt.body} icon={i === 0 ? "noise" : "renew"} />
          ))}
        </ul>
      </Section>

      {/* Evaluate: beside a call and its transcript */}
      <Section
        tone="linen"
        aria-labelledby="observe-evaluate"
        className="cv-auto"
        containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16"
      >
        <div className="flex flex-col justify-between gap-12 lg:py-6">
          <SectionHeading id="observe-evaluate" title={c.evaluate.title} lede={c.evaluate.lede} />
          <dl className="flex flex-col">
            {c.evaluate.points.map((pt) => (
              <div key={pt.title} className="border-t border-border py-5 last:pb-0">
                <dt className="text-h3 text-foreground">{pt.title}</dt>
                <dd className="mt-1.5 text-body text-muted-foreground">{pt.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ScreenPanel screen="calls" part={{ zoom: 235 }} className="h-[26rem] sm:h-[34rem] lg:h-[42rem]" />
      </Section>

      {/* Monitor: the analytics screen, as wide as the page allows */}
      <Section tone="ink" width="wide" aria-labelledby="observe-monitor" className="cv-auto">
        <SectionHeading id="observe-monitor" title={c.monitor.title} lede={c.monitor.lede} layout="center" />
        <ScreenStage screen="analytics" className="mt-visual" />
        <div className="mx-auto mt-12 flex max-w-page flex-col gap-4 lg:flex-row lg:items-baseline lg:gap-14 lg:px-gutter">
          <h3 className="shrink-0 text-body text-muted-foreground">{c.monitor.signalsLabel}</h3>
          <ul className="flex flex-1 flex-wrap gap-x-8 gap-y-2 lg:justify-between">
            {c.monitor.signals.map((s) => (
              <li key={s} className="font-display text-[1.25rem] font-medium tracking-[-0.02em] text-foreground">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Comply: what is said, on a photo; what is checked and kept, on paper */}
      <Section tone="paper" aria-labelledby="observe-comply" className="cv-auto">
        <SectionHeading id="observe-comply" title={c.comply.title} lede={c.comply.lede} />
        <div className="mt-visual grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-5">
          <div data-tone="dark" className="relative isolate flex min-h-[32rem] flex-col justify-end overflow-hidden rounded-large p-4 sm:p-6">
            <Photo image={photos.banking} sizes="(min-width: 1024px) 700px, 100vw" className="absolute inset-0 -z-10 size-full" />
            <div className="rounded-card border border-white/12 bg-ink/75 p-6 backdrop-blur-xl sm:p-7">
              <h3 className="text-small text-foreground/80">{c.comply.redactedTitle}</h3>
              <dl className="mt-4 flex flex-col gap-3">
                {c.comply.redacted.map((line) => {
                  const [before, after] = line.text.split("{redacted}");
                  return (
                    <div key={line.text} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3 text-body">
                      <dt className="text-foreground/75">{line.who}</dt>
                      <dd className="text-foreground">
                        {before}
                        {after !== undefined ? (
                          <>
                            <span className="rounded-md bg-foreground px-2 py-0.5 text-small font-medium text-background">{c.comply.redactedMark}</span>
                            {after}
                          </>
                        ) : null}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
            <div className="flex flex-col justify-between gap-8 rounded-large border border-border bg-white p-6 sm:p-7">
              <h3 className="text-h3 text-foreground">{c.comply.checksTitle}</h3>
              <ul className="flex flex-col gap-3">
                {c.comply.checks.map((x) => (
                  <li key={x.label} className="flex items-start gap-3 text-body text-foreground">
                    <Check aria-hidden className="mt-1 size-4.5 shrink-0" />
                    {x.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-8 rounded-large border border-border bg-white p-6 sm:p-7">
              <h3 className="text-h3 text-foreground">{c.comply.auditTitle}</h3>
              <ol className="flex flex-col gap-3">
                {c.comply.audit.map((a) => (
                  <li key={a.time} className="grid grid-cols-[4rem_minmax(0,1fr)] items-baseline gap-3 text-body text-foreground">
                    <span className="font-mono text-small text-muted-foreground tabular-nums">{a.time}</span>
                    {a.text}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Section>

      {/* Debug: the digit that went missing */}
      <Section tone="ink" aria-labelledby="observe-debug" className="cv-auto">
        <SectionHeading id="observe-debug" title={c.debug.title} lede={c.debug.lede} />
        <div className="mt-visual grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-20">
          <figure className="flex flex-col">
            <figcaption className="text-body text-muted-foreground">{failedAt}</figcaption>
            <Digits label={saidLabel} text={said} missing={heard} mark className="mt-8" />
            <Digits label={heardLabel} text={heard} className="mt-10 border-t border-border pt-10" />
          </figure>
          <div>
            <h3 className="text-h3 text-foreground">{c.debug.analysis.title}</h3>
            <dl className="mt-6 flex flex-col border-b border-border">
              {c.debug.analysis.fields.map((f) => (
                <div key={f.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-4 text-body">
                  <dt className="text-muted-foreground">{f.label}</dt>
                  <dd className="text-foreground sm:text-right">{f.value.replaceAll("_", " ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <FaqSplit id="observe-faq" title={c.faq.title} lede={c.faq.lede} items={p.faq} />
      <FormClosing id="waitlist" title={c.waitlist.title} lede={c.waitlist.lede} form={forms.waitlist} product={p.name} />
    </>
  );
}

/** "Account number 4 8 2 1" with the digits set as the visual. With `mark`, a digit absent from `missing` is filled. */
function Digits({ label, text, missing = "", mark = false, className }: { label: string; text: string; missing?: string; mark?: boolean; className?: string }) {
  const first = text.search(/\d/);
  const words = text.slice(0, first).trim();
  const digits = text.slice(first).split(" ");
  const kept: string[] = missing.match(/\d/g) ?? [];
  return (
    <div className={className}>
      <p className="text-body text-muted-foreground">{label}</p>
      <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="text-h3 text-foreground max-sm:basis-full">{words}</span>
        <span className="flex gap-2 font-display text-[clamp(3.5rem,8vw,6.5rem)] leading-none font-medium tracking-[-0.04em] text-foreground tabular-nums sm:gap-3">
          {digits.map((d, i) => (
            <span
              key={i}
              className={mark && !kept.includes(d) ? "rounded-control bg-highlight px-3 text-highlight-foreground sm:px-4" : "px-1"}
            >
              {d}
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}
