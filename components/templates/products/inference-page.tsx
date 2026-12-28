import { Catalog } from "@/components/products/inference/catalog";
import { Code } from "@/components/products/inference/code";
import { CodePanel } from "@/components/products/inference/code-panel";
import { Router } from "@/components/products/inference/router";
import { ComingSoonHero } from "@/components/sections/coming-soon-hero";
import { FaqSplit } from "@/components/sections/faq-split";
import { FormClosing } from "@/components/sections/form-closing";
import { RISE_PAD } from "@/components/sections/page-hero";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Photo } from "@/components/ui/photo";
import { ScreenStage } from "@/components/ui/screen-panel";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StepsRow } from "@/components/ui/steps-row";
import { forms } from "@/content/forms";
import { photos } from "@/content/photos";
import { inferencePage as c } from "@/content/product-pages/inference";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * /products/inference (REDESIGN-V2), the developer page: the request in a code window and the six layers behind
 * it, a filterable catalog as one big table, a failover you can replay, your keys beside the provider screen,
 * four ways in with their code, and deployment over the server room.
 */
export function InferencePage({ product: p }: { product: Product }) {
  return (
    <>
      <ComingSoonHero product={p} />

      {/* One call, and the six layers it runs, in order */}
      <Section tone="linen" padding="bottom" aria-labelledby="inf-pipeline" containerClassName={RISE_PAD}>
        <div className="grid grid-cols-1 gap-12 xl:grid-cols-[22rem_minmax(0,1fr)] xl:items-center xl:gap-16">
          <SectionHeading id="inf-pipeline" title={c.pipeline.title} lede={c.pipeline.lede} />
          <div className="relative isolate min-w-0 overflow-hidden px-gutter py-10 max-sm:-mx-gutter sm:rounded-panel sm:p-12">
            <AtmosphereBg image="aura-signal" fade="none" sizes="(min-width: 1280px) 790px, 100vw" />
            <CodePanel h={c.hero} />
          </div>
        </div>
        <StepsRow items={c.pipeline.layers.map((l) => ({ title: l.name, body: l.body }))} className="mt-16 lg:mt-24" />
      </Section>

      {/* Model catalog */}
      <Section tone="ink" aria-labelledby="inf-catalog" className="cv-auto">
        <SectionHeading id="inf-catalog" title={c.catalog.title} lede={c.catalog.lede} />
        <Catalog c={c.catalog} labelledBy="inf-catalog" />
      </Section>

      {/* Routing and failover */}
      <Section
        tone="paper"
        aria-labelledby="inf-routing"
        className="cv-auto"
        containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16"
      >
        <div className="flex flex-col justify-between gap-12 lg:py-6">
          <SectionHeading id="inf-routing" title={c.routing.title} lede={c.routing.lede} />
          <dl className="flex flex-col">
            {c.routing.points.map((pt) => (
              <div key={pt.title} className="border-t border-border py-5 last:pb-0">
                <dt className="text-h3 text-foreground">{pt.title}</dt>
                <dd className="mt-1.5 text-body text-muted-foreground">{pt.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Router r={c.routing} className="min-h-[28rem] lg:min-h-[38rem]" />
      </Section>

      {/* Keys: yours or ours, over the screen where you connect them */}
      <Section tone="ink" aria-labelledby="inf-keys" className="cv-auto">
        <SectionHeading id="inf-keys" title={c.keys.title} lede={c.keys.lede} layout="center" />
        <ul className="mt-visual grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {c.keys.options.map((o) => (
            <li key={o.title} className="flex flex-col justify-between gap-10 rounded-card border border-border bg-card p-6 sm:p-8">
              <div>
                <h3 className="text-h3 text-foreground">{o.title}</h3>
                <p className="mt-2 max-w-[40ch] text-body text-muted-foreground">{o.body}</p>
              </div>
              <Code lines={o.code} />
            </li>
          ))}
        </ul>
        <ScreenStage screen="providers" className="mt-4 lg:mt-5" />
      </Section>

      {/* SDKs: a zigzag of wide and narrow cards */}
      <Section tone="linen" aria-labelledby="inf-sdks" className="cv-auto">
        <SectionHeading id="inf-sdks" title={c.sdks.title} lede={c.sdks.lede} layout="split" />
        <ul className="mt-visual grid grid-cols-1 gap-4 lg:grid-cols-5 lg:gap-5">
          {c.sdks.items.map((s, i) => (
            <li
              key={s.title}
              className={cn("flex min-w-0 flex-col justify-between gap-10 rounded-card border border-border bg-card p-6 sm:p-8", i % 3 === 0 ? "lg:col-span-2" : "lg:col-span-3")}
            >
              <div>
                <h3 className="text-h3 text-foreground">{s.title}</h3>
                <p className="mt-2 text-body text-muted-foreground">{s.body}</p>
              </div>
              <div data-tone="dark" className="rounded-control bg-ink px-4 py-4 sm:px-5">
                <Code lines={s.code} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-body text-muted-foreground">
          <span className="w-full sm:w-auto">{c.sdks.guidesLabel}</span>
          {c.sdks.guides.map((g) => (
            <span key={g} className="font-display text-h3 text-foreground">
              {g}
            </span>
          ))}
        </p>
      </Section>

      {/* Deploy: the two places, on glass over the server room */}
      <section data-tone="dark" aria-labelledby="inf-deploy" className="cv-auto relative isolate overflow-hidden">
        <Photo image={photos["server-room"]} className="absolute inset-0 -z-10 size-full" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-ink/80 via-ink/40 to-ink/70" />
        <Container className="flex min-h-[max(90svh,44rem)] flex-col justify-between gap-16 py-24">
          <SectionHeading id="inf-deploy" title={c.deploy.title} lede={c.deploy.lede} className="[&_p]:text-foreground/90" />
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {c.deploy.items.map((d) => (
              <li key={d.title} className="flex flex-col gap-3 rounded-card border border-white/12 bg-ink/70 p-6 backdrop-blur-xl sm:p-8">
                <h3 className="text-h3 text-foreground">{d.title}</h3>
                <p className="text-body text-foreground/85">{d.body}</p>
                {d.link ? <CtaLink cta={{ ...d.link, variant: "link" }} className="mt-3 w-fit" /> : null}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FaqSplit id="inf-faq" title={c.faq.title} lede={c.faq.lede} items={p.faq} />
      <FormClosing id="waitlist" title={c.waitlist.title} lede={c.waitlist.lede} form={forms.waitlist} product={p.name} />
    </>
  );
}
