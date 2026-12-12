import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { ServiceVisual } from "@/components/services/service-visual";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { StatusBadge } from "@/components/ui/status-badge";
import { productBySlug, productsCopy } from "@/content/products";
import { groupById, serviceBySlug, servicesCopy as copy } from "@/content/services";
import { ui } from "@/content/site";
import type { Service } from "@/content/types";

/**
 * /services/[slug]. Sections alternate like the homepage:
 * hero (dark) · what we build (light) · process (dark) · who it's for (light) ·
 * related (dark) · FAQ (light) · closing CTA (teal).
 */
export function ServicePage({ service: s }: { service: Service }) {
  const group = groupById(s.group);
  const related = s.related.map(serviceBySlug).filter((x): x is Service => Boolean(x));
  const products = (group?.products ?? []).map(productBySlug).filter((p) => p !== undefined);
  const [primary, secondary] = copy.heroCtas;

  return (
    <>
      {/* 1 · Hero */}
      <section data-tone="dark" aria-labelledby="service-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:75%_45%] [mask-image:none]" />
        <Container className="grid grid-cols-1 items-center gap-10 pt-32 pb-16 sm:pt-36 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pt-40 lg:pb-24">
          <div>
            <nav aria-label={ui.breadcrumbLabel}>
              <ol className="flex flex-wrap items-center gap-1.5 text-small text-muted-foreground">
                <li>
                  <SmartLink href="/services" className="hover:text-foreground">
                    {copy.breadcrumb}
                  </SmartLink>
                </li>
                {group ? (
                  <li className="flex items-center gap-1.5">
                    <ChevronRight aria-hidden className="size-3.5" />
                    <SmartLink href={`/services#${group.id}`} className="hover:text-foreground">
                      {group.name}
                    </SmartLink>
                  </li>
                ) : null}
                <li className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden className="size-3.5" />
                  <span aria-current="page" className="text-foreground">
                    {s.name}
                  </span>
                </li>
              </ol>
            </nav>
            <h1 id="service-title" className="mt-6 text-[clamp(2.4rem,5.4vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-foreground">
              {s.name}
            </h1>
            <p className="mt-5 max-w-[38rem] text-lede text-muted-foreground">{s.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink cta={primary} size="lg" className="w-full rounded-full sm:w-auto" />
              <CtaLink cta={secondary} size="lg" className="w-full rounded-full border-white/15 bg-white/5 sm:w-auto" />
            </div>
          </div>
          <ServiceVisual group={s.group} className="mx-auto max-w-[30rem] lg:max-w-none" />
        </Container>
      </section>

      {/* 2 · What we build */}
      <section data-tone="paper" aria-labelledby="service-points" className="cv-auto relative">
        <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading id="service-points" title={copy.pointsTitle} />
          <ul className="border-t border-border">
            {s.points.map((point) => (
              <li key={point} className="flex items-start gap-4 border-b border-border py-5">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                </span>
                <span className="text-body text-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3 · Process: numbered strip */}
      <section data-tone="dark" aria-labelledby="service-process" className="cv-auto relative isolate">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:20%_60%]" />
        <Container className="py-section">
          <SectionHeading id="service-process" title={copy.processTitle} />
          <ol
            className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:mt-14 md:grid-cols-2 lg:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]"
            style={{ ["--steps" as string]: s.process.length }}
          >
            {s.process.map((step, i) => (
              <li key={step.title} className="relative border-t border-white/15 pt-6">
                <span aria-hidden className="absolute -top-px left-0 h-px w-12 bg-brand-300" />
                <span className="font-mono text-small font-medium text-brand-300">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-h3 text-foreground">{step.title}</h3>
                <p className="mt-2 text-small text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 4 · Who it's for */}
      <section data-tone="paper" aria-labelledby="service-for" className="cv-auto relative">
        <Container className="py-section">
          <SectionHeading id="service-for" title={copy.forWhoTitle} />
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-3 lg:gap-5">
            {s.forWho.map((w) => (
              <li key={w.title} className="rounded-[1.25rem] border border-border bg-white p-6 sm:p-7">
                <h3 className="text-h3 text-foreground">{w.title}</h3>
                <p className="mt-2.5 text-small text-muted-foreground">{w.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 5 · Related services and products */}
      <section data-tone="dark" aria-labelledby="service-related" className="cv-auto relative isolate">
        <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-14">
          <div>
            <SectionHeading id="service-related" title={copy.relatedTitle} />
            <ul className="mt-10 border-b border-white/10">
              {related.map((r) => (
                <li key={r.slug} className="border-t border-white/10">
                  <SmartLink href={`/services/${r.slug}`} className="group flex items-center justify-between gap-6 py-6">
                    <span>
                      <span className="block font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.02em] text-foreground group-hover:text-brand-300">
                        {r.name}
                      </span>
                      <span className="mt-1 block text-small text-muted-foreground">{r.line}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand-300" />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
          {products.length > 0 ? (
            <div>
              <h2 className="font-mono text-eyebrow tracking-[0.14em] text-muted-foreground uppercase">{copy.productsTitle}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {products.map((p) => (
                  <li key={p.slug}>
                    <SmartLink
                      href={`/products/${p.slug}`}
                      className="flex items-start gap-4 rounded-[1.1rem] border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-brand-300/40"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-600/15 text-brand-300">
                        <Icon name={p.icon} className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-body font-semibold text-foreground">{p.name}</span>
                          <StatusBadge status={productsCopy.statusLabel[p.status]} />
                        </span>
                        <span className="mt-1 block text-small text-muted-foreground">{p.line}</span>
                      </span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 6 · FAQ */}
      <section data-tone="paper" aria-labelledby="service-faq" className="cv-auto relative">
        <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading id="service-faq" title={copy.faqTitle} />
          <Accordion type="single" collapsible defaultValue="q-0" className="border-b border-border">
            {s.faq.map((item, i) => (
              <AccordionItem key={item.q} value={`q-${i}`} className="border-t border-border not-last:border-b-0">
                <AccordionTrigger className="gap-6 rounded-none py-6 font-display text-[1.15rem] leading-snug font-semibold text-foreground hover:no-underline hover:text-link focus-visible:ring-0 **:data-[slot=accordion-trigger-icon]:mt-1 **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-link">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-body text-muted-foreground">
                  <p className="max-w-[62ch]">{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>

      {/* 7 · Closing CTA */}
      <ClosingCta />
    </>
  );
}

/** Teal band with the closing question and both CTAs (also used on /services). */
export function ClosingCta() {
  const [primary, secondary] = copy.closing.ctas;
  return (
    <section aria-labelledby="closing-cta" className="cv-auto relative bg-brand-600 text-ink-950">
      <Container className="flex flex-col items-start gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <Eyebrow className="text-ink-950/70 [&>span]:bg-ink-950">{copy.eyebrow}</Eyebrow>
          <h2 id="closing-cta" className="mt-4 text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.04] font-bold tracking-[-0.03em]">
            {copy.closing.title}
          </h2>
          <p className="mt-4 max-w-prose text-lede text-ink-950/80">{copy.closing.body}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <CtaLink cta={primary} size="lg" className="w-full rounded-full bg-ink-950 text-white hover:bg-ink-800 sm:w-auto" />
          <CtaLink cta={secondary} size="lg" className="w-full rounded-full border-ink-950/30 bg-transparent text-ink-950 hover:bg-ink-950/10 sm:w-auto" />
        </div>
      </Container>
    </section>
  );
}
