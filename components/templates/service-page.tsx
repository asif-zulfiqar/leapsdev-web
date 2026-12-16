import { ArrowRight } from "lucide-react";
import { FlowDiagram } from "@/components/services/flow-diagram";
import { ProcessTimeline } from "@/components/services/process-timeline";
import { ServiceVisual } from "@/components/services/service-visual";
import { StackLayers } from "@/components/services/stack-layers";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow, numbered } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { FaqList } from "@/components/ui/faq-list";
import { LeadForm } from "@/components/ui/lead-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { TwoPart } from "@/components/ui/two-part";
import { StatusBadge } from "@/components/ui/status-badge";
import { forms } from "@/content/forms";
import { productBySlug, productsCopy } from "@/content/products";
import { groupById, serviceBySlug, servicesCopy as copy } from "@/content/services";
import type { Service } from "@/content/types";
import type { IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

/**
 * /services/[slug]. Ten sections, alternating dark / light, each with its own visual device:
 *  1–2 hero (dark): breadcrumb, H1, CTAs, animated visual · quote form on the right
 *  3 what it is (light): stack cross-section + copy
 *  4 capabilities (dark): bento grid of five, every card a different size and treatment
 *  5 flow (light): the service's own live path, drawn in SVG
 *  6 process (dark): sticky numbered timeline + mid-page CTA
 *  7 use cases (light): photo cards
 *  8 related services and products (dark): ruled index + product cards
 *  9 FAQ (light): accordion + FAQPage JSON-LD
 * 10 closing CTA (teal band)
 * The CTA appears at the top (hero), middle (process) and bottom (closing band).
 */
export function ServicePage({ service: s }: { service: Service }) {
  const group = groupById(s.group);
  const related = s.related.map(serviceBySlug).filter((x): x is Service => Boolean(x));
  const products = (group?.products ?? []).map(productBySlug).filter((p) => p !== undefined);
  const [primary, secondary] = copy.heroCtas;
  const title = (k: keyof typeof copy.titles) => (k === "related" ? copy.titles.related : (s.titles?.[k] ?? copy.titles[k]));
  const L = copy.labels;

  return (
    <>
      {/* 1–2 · Hero + quote form */}
      <section data-tone="dark" aria-labelledby="service-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:30%_40%]" />
        <Container className="grid grid-cols-1 gap-12 pt-32 pb-16 sm:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:items-start lg:gap-14 lg:pt-40 lg:pb-24 xl:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]">
          <div>
            <Breadcrumb
              items={[
                { label: copy.breadcrumb, href: "/services" },
                ...(group ? [{ label: group.name, href: `/services#${group.id}` }] : []),
                { label: s.name, href: `/services/${s.slug}` },
              ]}
            />
            <h1 id="service-title" className="mt-6 text-[clamp(2.4rem,5.2vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-foreground">
              {s.name}
            </h1>
            <p className="mt-5 max-w-[38rem] text-lede text-muted-foreground">{s.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink cta={primary} size="lg" className="w-full rounded-full sm:w-auto" />
              <CtaLink cta={secondary} size="lg" className="w-full rounded-full border-white/15 bg-white/5 sm:w-auto" />
            </div>
            <ServiceVisual visual={s.visual} className="mx-auto mt-12 max-w-[28rem] lg:mx-0 lg:mt-14 lg:max-w-[32rem]" />
          </div>

          <div
            id="quote"
            className="scroll-mt-28 rounded-[1.5rem] border border-white/12 bg-ink-950/75 p-6 shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--color-brand-600)_45%,transparent)] backdrop-blur-xl sm:p-8"
          >
            <h2 className="font-display text-h3 text-foreground">{copy.quote.title}</h2>
            <p className="mt-2 text-small text-muted-foreground">{copy.quote.body}</p>
            <LeadForm copy={forms.quote} initial={{ service: s.name }} className="mt-6" />
          </div>
        </Container>
      </section>

      {/* 3 · What it is */}
      <section data-tone="paper" aria-labelledby="service-intro" className="cv-auto relative">
        <Container className="grid grid-cols-1 items-center gap-12 py-section lg:grid-cols-2 lg:gap-20">
          <div className="lg:order-2">
            <SectionHeading id="service-intro" eyebrow={numbered(1, L.intro)} title={title("intro")} />
            <div className="mt-6 flex max-w-prose flex-col gap-5 text-lede text-muted-foreground">
              {s.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <StackLayers active={s.layers} label={copy.layersLabel} className="lg:order-1" />
        </Container>
      </section>

      {/* 4 · Capabilities: bento */}
      <section data-tone="dark" aria-labelledby="service-capabilities" className="cv-auto relative isolate">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:80%_30%]" />
        <Container className="py-section">
          <SectionHeading id="service-capabilities" eyebrow={numbered(2, L.capabilities)} title={title("capabilities")} />
          <Bento items={s.capabilities} icon={group?.icon ?? "agents"} />
        </Container>
      </section>

      {/* 5 · The service's own flow */}
      <section data-tone="paper" aria-labelledby="service-flow" className="cv-auto relative">
        <Container className="py-section">
          <SectionHeading id="service-flow" eyebrow={numbered(3, L.flow)} title={s.flow.title} lede={s.flow.body} />
          <FlowDiagram nodes={s.flow.nodes} className="mt-12 sm:mt-14" />
        </Container>
      </section>

      {/* 6 · Process: sticky timeline (mid-page CTA) */}
      <section data-tone="dark" aria-labelledby="service-process" className="relative isolate">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:15%_50%]" />
        <Container className="py-section">
          <ProcessTimeline id="service-process" eyebrow={numbered(4, L.process)} title={title("process")} steps={s.process} cta={copy.processCta} />
        </Container>
      </section>

      {/* 7 · Use cases: photo cards */}
      <section data-tone="paper" aria-labelledby="service-uses" className="cv-auto relative">
        <Container className="py-section">
          <SectionHeading id="service-uses" eyebrow={numbered(5, L.useCases)} title={title("useCases")} />
          <ul className="mt-12 grid grid-cols-1 border-t border-border sm:mt-14 md:grid-cols-2">
            {s.useCases.map((u) => (
              <li key={u.title} className="flex flex-col gap-3 border-b border-border py-8 md:px-8 md:py-10 md:odd:border-r md:odd:pl-0 md:even:pr-0">
                <span aria-hidden className="block h-1 w-10 rounded-full bg-brand-600" />
                <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-bold tracking-[-0.025em] text-foreground">{u.title}</h3>
                <p className="max-w-[46ch] text-body text-muted-foreground">{u.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 8 · Related services and products */}
      <section data-tone="dark" aria-labelledby="service-related" className="cv-auto relative isolate">
        <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-14">
          <div>
            <SectionHeading id="service-related" eyebrow={numbered(6, L.related)} title={title("related")} />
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

      {/* 9 · FAQ (+ FAQPage structured data) */}
      <section data-tone="paper" aria-labelledby="service-faq" className="cv-auto relative">
        <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading id="service-faq" eyebrow={numbered(7, L.faq)} title={title("faq")} />
          <FaqList items={s.faq} />
        </Container>
      </section>

      {/* 10 · Closing CTA */}
      <ClosingCta />
    </>
  );
}

/**
 * Five capabilities as a bento: one large lead card, two compact cards beside it, and a wide pair
 * below, each with its own treatment (tinted, glass, dashed, solid) so no two cards read the same.
 */
function Bento({ items, icon }: { items: Service["capabilities"]; icon: IconKey }) {
  const [lead, ...rest] = items;
  if (!lead) return null;
  const styles = [
    "lg:col-span-2 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-6 sm:p-7",
    "lg:col-span-2 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-6 sm:p-7",
    "lg:col-span-3 rounded-[1.25rem] border border-dashed border-white/20 p-6 sm:p-7",
    "lg:col-span-3 rounded-[1.25rem] bg-ink-800 p-6 sm:p-7",
  ];
  return (
    <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
      <li className="flex min-h-[19rem] flex-col justify-between gap-10 rounded-[1.75rem] border border-brand-300/25 bg-[linear-gradient(150deg,color-mix(in_oklab,var(--color-brand-600)_30%,transparent),transparent_72%)] p-7 sm:p-10 md:col-span-2 lg:col-span-4 lg:row-span-2">
        <span className="grid size-14 place-items-center rounded-2xl bg-brand-300 text-ink-950">
          <Icon name={icon} className="size-7" />
        </span>
        <span>
          <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] font-bold tracking-[-0.025em] text-foreground">{lead.title}</h3>
          <p className="mt-4 max-w-[44ch] text-lede text-muted-foreground">{lead.body}</p>
        </span>
      </li>
      {rest.map((c, i) => (
        <li key={c.title} className={cn("flex flex-col", styles[i])}>
          <span aria-hidden className={cn("mb-5 block h-1 w-8 rounded-full", i === 3 ? "bg-brand-300" : "bg-brand-300/60")} />
          <h3 className="text-h3 text-foreground">{c.title}</h3>
          <p className="mt-2 text-small text-muted-foreground">{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Teal band with the closing question and both CTAs (also /services, industries, about). Pass eyebrow={null} to drop the label. */
export function ClosingCta({ eyebrow = copy.eyebrow }: { eyebrow?: string | null }) {
  const [primary, secondary] = copy.closing.ctas;
  return (
    <section aria-labelledby="closing-cta" className="cv-auto relative bg-brand-600 text-ink-950">
      <Container className="flex flex-col items-start gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          {eyebrow ? <Eyebrow className="mb-4 text-ink-950/70 [&>span:first-child]:bg-ink-950 [&>span:last-child]:text-current">{eyebrow}</Eyebrow> : null}
          <h2 id="closing-cta" className="text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.04] font-bold tracking-[-0.03em]">
            <TwoPart text={copy.closing.title} payoffClassName="text-ink-950/60" />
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
