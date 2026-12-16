import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow, numbered } from "@/components/ui/eyebrow";
import { FaqList } from "@/components/ui/faq-list";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { Transcript } from "@/components/products/transcript";
import { industriesCopy as copy } from "@/content/industries";
import { productBySlug, productsCopy } from "@/content/products";
import { groupById, serviceBySlug } from "@/content/services";
import type { Industry, Product, Service } from "@/content/types";
import { ClosingCta } from "./service-page";

/**
 * /industries/[slug]. Seven sections:
 *  1 photo hero (dark): full-bleed photo under an ink gradient, breadcrumb, H1, CTAs
 *  2 sample call (tint): the industry's transcript, the same component as the product pages
 *  3 use cases (light): editorial ruled rows
 *  4 deployment (dark): the deployment note as one large statement
 *  5 related services (white cards) and products (ink cards) (light)
 *  6 FAQ (dark) + FAQPage JSON-LD
 *  7 closing CTA (teal band)
 */
export function IndustryPage({ industry: x }: { industry: Industry }) {
  const services = x.services.map(serviceBySlug).filter((s): s is Service => Boolean(s));
  const products = x.products.map(productBySlug).filter((p): p is Product => Boolean(p));
  const [primary, secondary] = copy.heroCtas;
  const id = (s: string) => `industry-${s}`;

  return (
    <>
      {/* 1 · Photo hero */}
      <section data-tone="dark" aria-labelledby={id("title")} className="relative isolate overflow-hidden">
        <Photo image={x.image} sizes="100vw" priority className="absolute inset-0 -z-20 size-full" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-ink-950)_0%,color-mix(in_oklab,var(--color-ink-950)_86%,transparent)_45%,color-mix(in_oklab,var(--color-ink-950)_40%,transparent)_100%)]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-ink-950/80 via-transparent to-ink-950" />
        <Container className="flex min-h-[38rem] flex-col justify-end pt-36 pb-16 sm:min-h-[42rem] lg:min-h-[46rem] lg:pb-24">
          <Breadcrumb
            items={[
              { label: copy.breadcrumb, href: "/#industries" },
              { label: x.name, href: `/industries/${x.slug}` },
            ]}
          />
          <h1 id={id("title")} className="mt-6 max-w-4xl text-[clamp(2.6rem,6vw,5rem)] leading-[1] font-bold tracking-[-0.035em] text-foreground">
            {x.name}
          </h1>
          <p className="mt-5 max-w-[38rem] text-lede text-foreground/80">{x.summary}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink cta={primary} size="lg" className="w-full rounded-full sm:w-auto" />
            <CtaLink cta={secondary} size="lg" className="w-full rounded-full border-white/20 bg-ink-950/40 backdrop-blur-sm sm:w-auto" />
          </div>
        </Container>
      </section>

      {/* 2 · Sample call */}
      <section data-tone="tint" aria-labelledby={id("call")} className="cv-auto relative">
        <Container className="grid grid-cols-1 items-start gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading
            id={id("call")}
            eyebrow={numbered(1, copy.labels.sampleCall)}
            title={copy.titles.sampleCall}
            lede={copy.sampleLede}
            className="lg:sticky lg:top-32"
          />
          <Transcript call={x.sampleCall} label={productsCopy.sampleLabel} speakers={productsCopy.speakers} />
        </Container>
      </section>

      {/* 3 · Use cases */}
      {x.useCases.length > 0 ? (
        <section data-tone="paper" aria-labelledby={id("uses")} className="cv-auto relative">
          <Container className="py-section">
            <SectionHeading id={id("uses")} eyebrow={numbered(2, copy.labels.useCases)} title={copy.titles.useCases} />
            <ul className="mt-12 border-b border-border sm:mt-14">
              {x.useCases.map((u) => (
                <li key={u.title} className="grid grid-cols-1 gap-2 border-t border-border py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:py-9">
                  <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-tight font-semibold tracking-[-0.02em] text-foreground">{u.title}</h3>
                  <p className="text-lede text-muted-foreground md:pt-1">{u.body}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* 4 · Deployment */}
      <section data-tone="dark" aria-labelledby={id("deploy")} className="cv-auto relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:85%_50%]" />
        <Container className="py-section">
          <h2 id={id("deploy")}>
            <Eyebrow as="span">{numbered(3, copy.labels.deployment)}</Eyebrow>
          </h2>
          <p className="mt-8 max-w-5xl border-l-2 border-brand-300 pl-6 font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-foreground sm:pl-8">
            {x.deployment}
          </p>
          <CtaLink cta={copy.deploymentLink} size="lg" className="mt-10 rounded-full border-white/15 bg-white/5" />
        </Container>
      </section>

      {/* 5 · Related services and products */}
      {services.length + products.length > 0 ? (
        <section data-tone="paper" aria-labelledby={id("services")} className="cv-auto relative">
          <Container className="py-section">
            <SectionHeading id={id("services")} eyebrow={numbered(4, copy.labels.services)} title={copy.titles.services} />
            <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <SmartLink
                    href={`/services/${s.slug}`}
                    className="group flex h-full flex-col gap-6 rounded-[1.25rem] border border-border bg-white p-6 transition-colors hover:border-brand-600/40 sm:p-7"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon name={groupById(s.group)?.icon ?? "agents"} className="size-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-h3 text-foreground group-hover:text-link">{s.name}</span>
                      <span className="mt-2 block text-small text-muted-foreground">{s.line}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 text-link transition-transform group-hover:translate-x-1" />
                  </SmartLink>
                </li>
              ))}
            </ul>

            {products.length > 0 ? (
              <>
                <h3 className="mt-14 text-h3 text-foreground">{copy.productsTitle}</h3>
                <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {products.map((p) => (
                    <li key={p.slug} data-tone="dark" className="rounded-[1.25rem] bg-ink-950">
                      <SmartLink href={`/products/${p.slug}`} className="group flex items-start gap-4 p-6 sm:p-7">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600/20 text-brand-300">
                          <Icon name={p.icon} className="size-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="font-display text-body font-semibold text-foreground group-hover:text-brand-300">{p.name}</span>
                            <span className="text-[12px] font-semibold text-brand-300">{productsCopy.statusLabel[p.status]}</span>
                          </span>
                          <span className="mt-1 block text-small text-muted-foreground">{p.line}</span>
                        </span>
                        <ArrowRight aria-hidden className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand-300" />
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </Container>
        </section>
      ) : null}

      {/* 6 · FAQ */}
      {x.faq.length > 0 ? (
        <section data-tone="dark" aria-labelledby={id("faq")} className="cv-auto relative isolate">
          <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading id={id("faq")} eyebrow={numbered(5, copy.labels.faq)} title={copy.titles.faq} />
            <FaqList items={x.faq} />
          </Container>
        </section>
      ) : null}

      {/* 7 · Closing CTA */}
      <ClosingCta eyebrow={null} />
    </>
  );
}
