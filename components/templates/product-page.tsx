import { ArrowRight, Info } from "lucide-react";
import { ProductFrame } from "@/components/products/product-frame";
import { FlowDiagram } from "@/components/services/flow-diagram";
import { ServiceVisual } from "@/components/services/service-visual";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { FaqList } from "@/components/ui/faq-list";
import { Icon } from "@/components/ui/icon";
import { LeadForm } from "@/components/ui/lead-form";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { StatusBadge } from "@/components/ui/status-badge";
import { forms } from "@/content/forms";
import { photos } from "@/content/photos";
import { productsCopy as copy } from "@/content/products";
import { serviceBySlug } from "@/content/services";
import type { Product, Service } from "@/content/types";

const fill = (text: string, name: string) => text.replaceAll("{name}", name);

/**
 * /products/[slug]. Seven sections, alternating dark / light:
 *  1 hero (dark): breadcrumb, H1, status, summary, CTAs; the product frame (Opsode) or its own visual
 *  2 what it does / will do (light): capabilities as a two-column ruled list
 *  3 how it works (dark): the product's flow, drawn like the service flows
 *  4 who it's for (light): photo cards
 *  5 how it relates to our services (dark): one sentence + service rows
 *  6 FAQ (light) + FAQPage JSON-LD
 *  7 closing: the waitlist form (coming soon) or the early-access band (private beta)
 * Coming-soon pages say plainly that they describe a plan: no dashboards, metrics or customers.
 */
export function ProductPage({ product: p }: { product: Product }) {
  const soon = p.status === "coming-soon";
  const ctas = soon ? copy.comingSoonCtas : p.ctas;
  const services = p.services.map(serviceBySlug).filter((x): x is Service => Boolean(x));
  const id = (s: string) => `product-${s}`;

  return (
    <>
      {/* 1 · Hero */}
      <section data-tone="dark" aria-labelledby={id("title")} className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:75%_40%]" />
        <Container className="grid grid-cols-1 items-center gap-14 pt-32 pb-16 sm:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:pt-40 lg:pb-24">
          <div>
            <Breadcrumb
              items={[
                { label: copy.breadcrumb, href: "/#products" },
                { label: p.name, href: `/products/${p.slug}` },
              ]}
            />
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
              <h1 id={id("title")} className="text-[clamp(2.6rem,5.6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-foreground">
                {p.name}
              </h1>
              <StatusBadge status={copy.statusLabel[p.status]} className="px-2.5 py-1 text-[12px]" />
            </div>
            <p className="mt-5 max-w-[36rem] text-lede text-muted-foreground">{p.summary}</p>
            {soon ? (
              <p className="mt-6 flex max-w-[36rem] items-start gap-3 rounded-xl border border-dashed border-white/20 px-4 py-3 text-small text-muted-foreground">
                <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-300" />
                {fill(copy.plannedNote, p.name)}
              </p>
            ) : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {ctas.map((cta, i) => (
                <CtaLink
                  key={cta.label}
                  cta={cta}
                  size="lg"
                  className={i === 0 ? "w-full rounded-full sm:w-auto" : "w-full rounded-full border-white/15 bg-white/5 sm:w-auto"}
                />
              ))}
            </div>
          </div>
          {p.mockup || p.screenshot ? (
            <ProductFrame product={p} priority className="mx-auto w-full max-w-[36rem] lg:max-w-none" />
          ) : p.visual ? (
            <ServiceVisual visual={p.visual} className="mx-auto max-w-[30rem] lg:max-w-[34rem]" />
          ) : null}
        </Container>
      </section>

      {/* 2 · What it does / will do */}
      <section data-tone="paper" aria-labelledby={id("does")} className="cv-auto relative">
        <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <SectionHeading id={id("does")} title={copy.capabilitiesTitle[p.status]} />
          <ul className="grid grid-cols-1 border-t border-border sm:grid-cols-2 sm:gap-x-10">
            {p.capabilities.map((c) => (
              <li key={c.title} className="border-b border-border py-7 sm:odd:last:col-span-2">
                <span aria-hidden className="block h-1 w-8 rounded-full bg-brand-600" />
                <h3 className="mt-5 text-h3 text-foreground">{c.title}</h3>
                <p className="mt-2 text-body text-muted-foreground">{c.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3 · How it works */}
      <section data-tone="dark" aria-labelledby={id("flow")} className="cv-auto relative isolate">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:20%_30%]" />
        <Container className="py-section">
          <SectionHeading id={id("flow")} title={p.flow.title} lede={p.flow.body} />
          <FlowDiagram nodes={p.flow.nodes} className="mt-12 sm:mt-14" />
        </Container>
      </section>

      {/* 4 · Who it's for */}
      {p.audience.length > 0 ? (
        <section data-tone="paper" aria-labelledby={id("audience")} className="cv-auto relative">
          <Container className="py-section">
            <SectionHeading id={id("audience")} title={copy.audienceTitle} />
            <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:mt-14 md:grid-cols-3">
              {p.audience.map((a) => (
                <li key={a.title}>
                  <Photo image={photos[a.photo]} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[3/2] w-full rounded-2xl" />
                  <h3 className="mt-5 text-h3 text-foreground">{a.title}</h3>
                  <p className="mt-2 text-small text-muted-foreground">{a.body}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* 5 · How it relates to our services */}
      {services.length > 0 ? (
        <section data-tone="dark" aria-labelledby={id("services")} className="cv-auto relative isolate">
          <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <SectionHeading id={id("services")} title={copy.servicesTitle} lede={p.servicesNote} />
            <ul className="border-b border-white/10">
              {services.map((s) => (
                <li key={s.slug} className="border-t border-white/10">
                  <SmartLink href={`/services/${s.slug}`} className="group flex items-center justify-between gap-6 py-6">
                    <span>
                      <span className="block font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.02em] text-foreground group-hover:text-brand-300">
                        {s.name}
                      </span>
                      <span className="mt-1 block text-small text-muted-foreground">{s.line}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand-300" />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* 6 · FAQ */}
      {p.faq.length > 0 ? (
        <section data-tone="paper" aria-labelledby={id("faq")} className="cv-auto relative">
          <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading id={id("faq")} title={copy.faqTitle} />
            <FaqList items={p.faq} />
          </Container>
        </section>
      ) : null}

      {/* 7 · Closing */}
      {soon ? <Waitlist product={p} /> : <BetaClosing product={p} />}
    </>
  );
}

/** Coming soon: the waitlist form, with the product's name sent in the subject. */
function Waitlist({ product: p }: { product: Product }) {
  return (
    <section id="waitlist" data-tone="dark" aria-labelledby="product-waitlist" className="cv-auto relative isolate scroll-mt-20 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:20%_60%]" />
      <Container className="grid grid-cols-1 items-start gap-10 py-section lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="flex flex-col gap-6">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-300 text-ink-950">
            <Icon name={p.icon} className="size-7" />
          </span>
          <h2 id="product-waitlist" className="text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.04] font-bold tracking-[-0.03em] text-foreground">
            {copy.waitlist.title}
          </h2>
          <p className="max-w-prose text-lede text-muted-foreground">{copy.waitlist.body}</p>
        </div>
        <div className="rounded-[1.5rem] border border-white/12 bg-ink-950/75 p-6 backdrop-blur-xl sm:p-8">
          <h3 className="font-display text-h3 text-foreground">
            {copy.waitlistTitle}: {p.name}
          </h3>
          <LeadForm copy={forms.waitlist} product={p.name} className="mt-6" />
        </div>
      </Container>
    </section>
  );
}

/** Private beta: teal band with early access and the demo (external links). */
function BetaClosing({ product: p }: { product: Product }) {
  return (
    <section aria-labelledby="product-closing" className="cv-auto relative bg-brand-600 text-ink-950">
      <Container className="flex flex-col items-start gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="product-closing" className="text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.04] font-bold tracking-[-0.03em]">
            {fill(copy.betaClosing.title, p.name)}
          </h2>
          <p className="mt-4 max-w-prose text-lede text-ink-950/80">{fill(copy.betaClosing.body, p.name)}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          {p.ctas.map((cta, i) => (
            <CtaLink
              key={cta.label}
              cta={cta}
              size="lg"
              className={
                i === 0
                  ? "w-full rounded-full bg-ink-950 text-white hover:bg-ink-800 sm:w-auto"
                  : "w-full rounded-full border-ink-950/30 bg-transparent text-ink-950 hover:bg-ink-950/10 sm:w-auto"
              }
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
