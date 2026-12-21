import { Check } from "lucide-react";
import { CallExcerpt, lastExchange } from "@/components/home/call-excerpt";
import { CallLines } from "@/components/home/call-lines";
import { CallTimeline } from "@/components/home/call-timeline";
import { FaqSplit } from "@/components/sections/faq-split";
import { PageHero } from "@/components/sections/page-hero";
import { Related } from "@/components/sections/related";
import { ClosingCta } from "@/components/templates/service-page";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { CtaLink } from "@/components/ui/cta-link";
import { Photo } from "@/components/ui/photo";
import { PhotoCard } from "@/components/ui/photo-card";
import { ScreenStage } from "@/components/ui/screen-panel";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { industryBySlug } from "@/content/industries";
import { productBySlug, productsCopy } from "@/content/products";
import { serviceBySlug } from "@/content/services";
import type { Industry, Product, Service, UseCase } from "@/content/types";
import { useCasesCopy as copy } from "@/content/use-cases";
import { cn } from "@/lib/utils";

/**
 * /use-cases/[slug] (REDESIGN-V2):
 *  1 hero: the photo standing on its bottom edge, the end of the call on glass over it
 *  2 how the call runs: the homepage's call timeline, with the sample call split over its five steps
 *  3 the call in Opsode: one app screen on the cobalt stage
 *  4 industries: photo cards
 *  5 what the agent handles, beside the systems it needs
 *  6 related services and products → FAQ → closing
 */
export function UseCasePage({ useCase: u }: { useCase: UseCase }) {
  const industries = u.industries.map(industryBySlug).filter((i): i is Industry => Boolean(i));
  const services = u.services.map(serviceBySlug).filter((s): s is Service => Boolean(s));
  const products = u.products.map(productBySlug).filter((p): p is Product => Boolean(p));
  const [primary, secondary] = copy.heroCtas;
  const id = (s: string) => `use-case-${s}`;

  // Hand each step its share of the call's lines
  const steps = u.flow.nodes.map((node, i) => {
    const from = u.flow.nodes.slice(0, i).reduce((n, x) => n + x.lines, 0);
    return { ...node, id: `step-${i + 1}`, call: u.sampleCall.lines.slice(from, from + node.lines) };
  });

  return (
    <>
      <PageHero
        id={id("title")}
        layout="split"
        crumbs={[
          { label: copy.breadcrumb, href: "/use-cases" },
          { label: u.name, href: `/use-cases/${u.slug}` },
        ]}
        title={u.name}
        lede={u.summary}
        actions={
          <>
            <CtaLink cta={primary} accent size="lg" className="w-full sm:w-auto" />
            <CtaLink cta={secondary} size="lg" className="w-full border-white/20 sm:w-auto dark:bg-ink/40" />
          </>
        }
      >
        <div className="relative isolate flex h-[26rem] items-end overflow-hidden rounded-t-panel p-4 sm:h-[32rem] sm:p-6 lg:h-[36rem]">
          <Photo image={u.image} priority sizes="(min-width: 1024px) 620px, 100vw" className="absolute inset-0 -z-10 size-full" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-ink/60 to-transparent" />
          <div className="w-full rounded-card border border-white/20 bg-ink/40 p-5 backdrop-blur-lg backdrop-brightness-60 backdrop-saturate-150 sm:p-6">
            <CallExcerpt lines={lastExchange(u.sampleCall).slice(-2)} speakers={productsCopy.speakers} />
          </div>
        </div>
      </PageHero>

      {/* How the call runs. Not cv-auto: the timeline measures its steps */}
      <Section tone="paper" id="sample-call" aria-labelledby={id("flow")} className="scroll-mt-16">
        <SectionHeading id={id("flow")} eyebrow={copy.labels.flow} title={u.flow.title} lede={u.flow.body} />
        <CallTimeline
          compact
          label={copy.labels.flow}
          steps={steps.map((step, i) => ({
            id: step.id,
            tab: step.label,
            text: (
              <>
                <span className="text-small text-muted-foreground tabular-nums">{i + 1}</span>
                <h3 className="mt-3 text-[1.75rem] leading-[1.1] tracking-[-0.025em] text-foreground sm:text-[2rem]">{step.label}</h3>
                <p className="mt-3 text-body text-muted-foreground">{step.detail}</p>
              </>
            ),
            visual: <CallLines lines={step.call} speakers={productsCopy.speakers} context={i === 0 ? u.sampleCall.context : undefined} />,
          }))}
        />
      </Section>

      {/* The call in Opsode */}
      <Section tone="ink" width="wide" aria-labelledby={id("screen")} className="cv-auto">
        <SectionHeading id={id("screen")} title={copy.titles.sampleCall} lede={copy.sampleLede} layout="center" />
        <ScreenStage screen="calls" className="mt-visual" />
      </Section>

      {industries.length > 0 ? (
        <Section tone="linen" aria-labelledby={id("industries")} className="cv-auto">
          <SectionHeading id={id("industries")} title={copy.titles.industries} />
          <ul className={cn("mt-visual grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5", industries.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
            {industries.map((x) => (
              <li key={x.slug} className="h-[22rem] sm:h-[26rem]">
                <PhotoCard href={`/industries/${x.slug}`} photo={x.image} title={x.name} line={x.line} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* What it handles, and the systems it needs */}
      <Section tone="ink" aria-labelledby={id("tasks")} className="cv-auto" containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <SectionHeading id={id("tasks")} title={copy.titles.tasks} />
          <ul className="mt-12 border-b border-border">
            {u.tasks.map((t) => (
              <li key={t.title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] border-t border-border py-5">
                <Check aria-hidden className="mt-1 size-5 text-foreground" />
                <div>
                  <h3 className="text-h3 text-foreground">{t.title}</h3>
                  <p className="mt-1 text-body text-muted-foreground">{t.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative isolate flex flex-col justify-between gap-14 overflow-hidden rounded-panel p-7 sm:p-10">
          <AtmosphereBg image="aura-cobalt" fade="none" sizes="(min-width: 1024px) 540px, 100vw" />
          <h3 className="text-[2rem] leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[2.5rem]">{copy.titles.integrations}</h3>
          <ul>
            {u.integrations.map((s) => (
              <li key={s.name} className="border-t border-white/25 py-5 last:pb-0">
                <h4 className="text-h3 text-foreground">{s.name}</h4>
                <p className="mt-1 text-body text-foreground">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Related id={id("related")} title={copy.titles.related} services={services} products={products} productsTitle={copy.productsTitle} tone="paper" />

      <FaqSplit id={id("faq")} title={copy.titles.faq} items={u.faq} />

      <ClosingCta />
    </>
  );
}
