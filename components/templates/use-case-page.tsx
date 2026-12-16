import { ArrowRight, Check } from "lucide-react";
import { FlowDiagram } from "@/components/services/flow-diagram";
import { ServiceVisual } from "@/components/services/service-visual";
import { Transcript } from "@/components/products/transcript";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { numbered } from "@/components/ui/eyebrow";
import { FaqList } from "@/components/ui/faq-list";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { StatusBadge } from "@/components/ui/status-badge";
import { industryBySlug } from "@/content/industries";
import { productBySlug, productsCopy } from "@/content/products";
import { groupById, serviceBySlug } from "@/content/services";
import type { Industry, Product, Service, UseCase } from "@/content/types";
import { useCasesCopy as copy } from "@/content/use-cases";
import { ClosingCta } from "./service-page";

/**
 * /use-cases/[slug]. Nine sections, each with its own device:
 *  1 hero (dark): breadcrumb, H1, CTAs, the animated visual
 *  2 sample call (tint): sticky heading beside the transcript
 *  3 how the call flows (light): the flow diagram
 *  4 what the agent does (dark): checked list in two columns
 *  5 integrations needed (light): a two-column table of systems
 *  6 industries it fits (dark): link tiles with the industry icon
 *  7 related services (white cards) and products (ink cards) (light)
 *  8 FAQ (dark) + FAQPage JSON-LD
 *  9 closing CTA (teal band)
 */
export function UseCasePage({ useCase: u }: { useCase: UseCase }) {
  const industries = u.industries.map(industryBySlug).filter((i): i is Industry => Boolean(i));
  const services = u.services.map(serviceBySlug).filter((s): s is Service => Boolean(s));
  const products = u.products.map(productBySlug).filter((p): p is Product => Boolean(p));
  const [primary, secondary] = copy.heroCtas;
  const L = copy.labels;
  const id = (s: string) => `use-case-${s}`;

  return (
    <>
      {/* 1 · Hero */}
      <section data-tone="dark" aria-labelledby={id("title")} className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:75%_45%]" />
        <Container className="grid grid-cols-1 items-center gap-12 pt-32 pb-16 sm:pt-36 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pt-40 lg:pb-24">
          <div>
            <Breadcrumb
              items={[
                { label: copy.breadcrumb, href: "/use-cases" },
                { label: u.name, href: `/use-cases/${u.slug}` },
              ]}
            />
            <span className="mt-8 grid size-12 place-items-center rounded-2xl bg-brand-300 text-ink-950">
              <Icon name={u.icon} className="size-6" />
            </span>
            <h1 id={id("title")} className="mt-6 text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1] font-bold tracking-[-0.035em] text-foreground">
              {u.name}
            </h1>
            <p className="mt-5 max-w-[38rem] text-lede text-muted-foreground">{u.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink cta={primary} size="lg" className="w-full rounded-full sm:w-auto" />
              <CtaLink cta={secondary} size="lg" className="w-full rounded-full border-white/15 bg-white/5 sm:w-auto" />
            </div>
          </div>
          <ServiceVisual visual={u.visual} className="mx-auto max-w-[26rem] lg:max-w-[32rem]" />
        </Container>
      </section>

      {/* 2 · Sample call */}
      <section id="sample-call" data-tone="tint" aria-labelledby={id("call")} className="cv-auto relative scroll-mt-20">
        <Container className="grid grid-cols-1 items-start gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading
            id={id("call")}
            eyebrow={numbered(1, L.sampleCall)}
            title={copy.titles.sampleCall}
            lede={copy.sampleLede}
            className="lg:sticky lg:top-32"
          />
          <Transcript call={u.sampleCall} label={productsCopy.sampleLabel} speakers={productsCopy.speakers} />
        </Container>
      </section>

      {/* 3 · How the call flows */}
      <section data-tone="paper" aria-labelledby={id("flow")} className="cv-auto relative">
        <Container className="py-section">
          <SectionHeading id={id("flow")} eyebrow={numbered(2, L.flow)} title={u.flow.title} lede={u.flow.body} />
          <FlowDiagram nodes={u.flow.nodes} className="mt-12 sm:mt-14" />
        </Container>
      </section>

      {/* 4 · What the agent does */}
      {u.tasks.length > 0 ? (
        <section data-tone="dark" aria-labelledby={id("tasks")} className="cv-auto relative isolate">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:20%_40%]" />
          <Container className="py-section">
            <SectionHeading id={id("tasks")} eyebrow={numbered(3, L.tasks)} title={copy.titles.tasks} />
            <ul className="mt-12 grid grid-cols-1 gap-x-12 sm:mt-14 md:grid-cols-2">
              {u.tasks.map((t) => (
                <li key={t.title} className="flex gap-4 border-t border-white/10 py-6">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-300/15 text-brand-300">
                    <Check aria-hidden className="size-4" strokeWidth={2.5} />
                  </span>
                  <span>
                    <h3 className="text-h3 text-foreground">{t.title}</h3>
                    <p className="mt-1.5 text-body text-muted-foreground">{t.body}</p>
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* 5 · Integrations needed */}
      {u.integrations.length > 0 ? (
        <section data-tone="paper" aria-labelledby={id("systems")} className="cv-auto relative">
          <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading id={id("systems")} eyebrow={numbered(4, L.integrations)} title={copy.titles.integrations} />
            <table className="w-full self-start text-left">
              <thead>
                <tr className="font-mono text-[12px] text-muted-foreground uppercase">
                  <th scope="col" className="pb-3 font-medium">
                    {copy.integrationsColumns.system}
                  </th>
                  <th scope="col" className="pb-3 pl-6 font-medium">
                    {copy.integrationsColumns.role}
                  </th>
                </tr>
              </thead>
              <tbody>
                {u.integrations.map((s) => (
                  <tr key={s.name} className="border-t border-border align-top">
                    <th scope="row" className="py-5 pr-2 font-display text-[1.125rem] font-semibold text-foreground sm:w-[42%] sm:text-[1.25rem]">
                      {s.name}
                    </th>
                    <td className="py-5 pl-6 text-body text-muted-foreground">{s.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Container>
        </section>
      ) : null}

      {/* 6 · Industries it fits */}
      {industries.length > 0 ? (
        <section data-tone="dark" aria-labelledby={id("industries")} className="cv-auto relative isolate">
          <Container className="py-section">
            <SectionHeading id={id("industries")} eyebrow={numbered(5, L.industries)} title={copy.titles.industries} />
            <ul className="mt-12 grid grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <SmartLink
                    href={`/industries/${ind.slug}`}
                    className="group flex h-full flex-col gap-6 rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-300/40"
                  >
                    <Icon name={ind.icon} className="size-8 text-brand-300" />
                    <span className="flex-1">
                      <span className="block font-display text-[1.375rem] leading-tight font-bold tracking-[-0.02em] text-foreground group-hover:text-brand-300">
                        {ind.name}
                      </span>
                      <span className="mt-2 block text-small text-muted-foreground">{ind.line}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand-300" />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* 7 · Related services and products */}
      {services.length + products.length > 0 ? (
        <section data-tone="paper" aria-labelledby={id("related")} className="cv-auto relative">
          <Container className="py-section">
            <SectionHeading id={id("related")} eyebrow={numbered(6, L.related)} title={copy.titles.related} />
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
                            <StatusBadge status={productsCopy.statusLabel[p.status]} />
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

      {/* 8 · FAQ */}
      {u.faq.length > 0 ? (
        <section data-tone="dark" aria-labelledby={id("faq")} className="cv-auto relative isolate">
          <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading id={id("faq")} eyebrow={numbered(7, L.faq)} title={copy.titles.faq} />
            <FaqList items={u.faq} />
          </Container>
        </section>
      ) : null}

      {/* 9 · Closing CTA */}
      <ClosingCta eyebrow={null} />
    </>
  );
}
