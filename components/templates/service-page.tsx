import { ArrowRight, Check } from "lucide-react";
import { lookFor, serviceKind } from "@/components/services/looks";
import { StackLayers } from "@/components/services/stack-layers";
import { FaqSplit } from "@/components/sections/faq-split";
import { PageHero } from "@/components/sections/page-hero";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { LeadForm } from "@/components/ui/lead-form";
import { Photo } from "@/components/ui/photo";
import { ScreenCrop, ScreenPanel, screenPart } from "@/components/ui/screen-panel";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { StatusBadge } from "@/components/ui/status-badge";
import { StepsRow } from "@/components/ui/steps-row";
import { TwoPart } from "@/components/ui/two-part";
import { forms } from "@/content/forms";
import { productBySlug, productsCopy } from "@/content/products";
import { screenById, type ScreenId } from "@/content/screens";
import { groupById, serviceBySlug, servicesCopy as copy } from "@/content/services";
import { kindTitles, quotePoints, teamKeep, teamSkills } from "@/content/services/variants";
import { site } from "@/content/site";
import type { Photo as PhotoData, Service } from "@/content/types";

type TitleKey = "intro" | "capabilities" | "process" | "useCases" | "faq" | "related";

/**
 * /services/[slug] (REDESIGN-V2). Every page: hero with a product screen or a photo standing on its bottom
 * edge → the quote card → the sections of its kind → use cases on a photo → related → FAQ → closing.
 * The kind comes from the service's group (components/services/looks.ts, with the group's pictures):
 *  build    – capabilities bento, the layers it covers, delivery list, the call's path on the light field.
 *  advisory – deliverables bento, what is reviewed as a checklist, phases.
 *  team     – ways to work, steps, skills beside what you keep.
 */
export function ServicePage({ service: s }: { service: Service }) {
  const group = groupById(s.group);
  const kind = serviceKind(s.group);
  const look = lookFor(s.group);
  const related = s.related.map(serviceBySlug).filter((x): x is Service => Boolean(x));
  const products = (group?.products ?? []).map(productBySlug).filter((p) => p !== undefined);
  const [primary, secondary] = copy.heroCtas;
  const title = (k: TitleKey) => (k !== "related" ? s.titles?.[k] : undefined) ?? kindTitles[kind][k] ?? copy.titles[k];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.summary,
          serviceType: group?.name ?? s.name,
          url: `${site.url}/services/${s.slug}/`,
          areaServed: "Worldwide",
          provider: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
        }}
      />

      <PageHero
        id="service-title"
        layout="split"
        crumbs={[
          { label: copy.breadcrumb, href: "/services" },
          ...(group ? [{ label: group.name, href: `/services#${group.id}` }] : []),
          { label: s.name, href: `/services/${s.slug}` },
        ]}
        title={s.name}
        lede={s.summary}
        actions={
          <>
            <CtaLink cta={primary} accent size="lg" className="w-full sm:w-auto" />
            <CtaLink cta={secondary} size="lg" className="w-full border-white/20 sm:w-auto dark:bg-ink/40" />
          </>
        }
      >
        {"screen" in look.hero ? (
          <ScreenPanel screen={look.hero.screen} part={{ zoom: 230 }} eager className="h-[22rem] rounded-b-none sm:h-[30rem] lg:h-[34rem]" />
        ) : (
          <Photo image={look.hero.photo} priority sizes="(min-width: 1024px) 620px, 100vw" className="h-[22rem] w-full rounded-t-panel sm:h-[30rem] lg:h-[34rem]" />
        )}
      </PageHero>

      {/* Quote: one card, the promise on cobalt and the form on white */}
      <Section tone="linen" padding="none" aria-labelledby="quote-title" className="py-16 lg:py-28">
        <div id="quote" className="grid scroll-mt-28 grid-cols-1 overflow-hidden rounded-panel border border-border bg-white lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div data-tone="dark" className="relative isolate flex flex-col justify-between gap-12 p-7 sm:p-10 lg:p-12">
            <AtmosphereBg image="aura-cobalt" fade="none" sizes="(min-width: 1024px) 520px, 100vw" />
            <div>
              <h2 id="quote-title" className="text-h2 text-foreground">
                {copy.quote.title}
              </h2>
              <p className="mt-head max-w-[30rem] text-lede text-foreground/85">{copy.quote.body}</p>
            </div>
            <ul className="flex flex-col">
              {quotePoints[kind].map((q) => (
                <li key={q} className="flex items-start gap-3 border-t border-white/25 py-4 text-body text-foreground last:pb-0">
                  <Check aria-hidden className="mt-1 size-4.5 shrink-0" />
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <div data-tone="paper" className="p-6 sm:p-10 lg:p-12">
            <LeadForm copy={forms.quote} initial={{ service: s.name }} />
          </div>
        </div>
      </Section>

      {kind === "build" ? (
        <>
          <Section tone="ink" aria-labelledby="service-capabilities" className="cv-auto">
            <SectionHeading id="service-capabilities" title={title("capabilities")} />
            <Capabilities items={s.capabilities} screen={look.lead} />
          </Section>

          <Section tone="paper" aria-labelledby="service-intro" className="cv-auto" containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
            <Intro id="service-intro" title={title("intro")} body={s.intro} />
            <StackLayers active={s.layers} label={copy.layersLabel} />
          </Section>

          <Section
            tone="linen"
            aria-labelledby="service-process"
            className="cv-auto"
            containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 xl:gap-24"
          >
            <div className="flex flex-col items-start gap-9 lg:sticky lg:top-28 lg:self-start">
              <SectionHeading id="service-process" title={title("process")} />
              <CtaLink cta={copy.processCta} size="lg" className="w-full sm:w-auto" />
            </div>
            <ol className="flex flex-col border-b border-border">
              {s.process.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline border-t border-border py-7 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
                  <span aria-hidden className="font-display text-[2.5rem] leading-none font-medium tracking-[-0.04em] text-quiet tabular-nums sm:text-[3.5rem]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-h3 text-foreground">{step.title}</h3>
                    <p className="mt-2 max-w-[52ch] text-body text-muted-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <CallPath flow={s.flow} />
        </>
      ) : null}

      {kind === "advisory" ? (
        <>
          <Section tone="ink" aria-labelledby="service-capabilities" className="cv-auto">
            <SectionHeading id="service-capabilities" title={title("capabilities")} />
            <Capabilities items={s.capabilities} screen={look.lead} />
          </Section>

          <Section tone="paper" aria-labelledby="service-intro" className="cv-auto" containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
            <Intro id="service-intro" title={title("intro")} body={s.intro} />
            <ul className="flex flex-col border-b border-border">
              {s.flow.nodes.map((node) => (
                <li key={node.label} className="grid grid-cols-[2.75rem_minmax(0,1fr)] border-t border-border py-6">
                  <Check aria-hidden className="mt-1 size-5 text-foreground" />
                  <div>
                    <h3 className="text-h3 text-foreground">{node.label}</h3>
                    <p className="mt-1.5 text-body text-muted-foreground">{node.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <Section tone="ink" aria-labelledby="service-process" className="cv-auto">
            <SectionHeading id="service-process" title={title("process")} />
            <StepsRow items={s.process} className="mt-visual" />
          </Section>
        </>
      ) : null}

      {kind === "team" ? (
        <>
          <Section tone="ink" aria-labelledby="service-capabilities" className="cv-auto">
            <SectionHeading id="service-capabilities" title={title("capabilities")} />
            <Capabilities items={s.capabilities} screen={look.lead} />
          </Section>

          <Section tone="linen" aria-labelledby="service-process" className="cv-auto">
            <SectionHeading id="service-process" title={title("process")} lede={s.intro[0]} />
            <StepsRow items={s.process} className="mt-visual" />
          </Section>

          <Section tone="ink" aria-labelledby="service-skills" className="cv-auto" containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
            <div className="flex flex-col justify-between gap-12">
              <SectionHeading id="service-skills" title={teamSkills.title} />
              <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {teamSkills.items.map((k) => (
                  <li key={k.title} className="border-t border-border py-6">
                    <h3 className="text-h3 text-foreground">{k.title}</h3>
                    <p className="mt-1.5 text-body text-muted-foreground">{k.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative isolate flex flex-col justify-between gap-14 overflow-hidden rounded-panel p-7 sm:p-10">
              <AtmosphereBg image="aura-cobalt" fade="none" sizes="(min-width: 1024px) 540px, 100vw" />
              <h3 className="text-[2rem] leading-[1.08] text-foreground sm:text-[2.5rem]">{teamKeep.title}</h3>
              <ul className="flex flex-col">
                {teamKeep.items.map((k) => (
                  <li key={k.title} className="border-t border-white/25 py-5 last:pb-0">
                    <h4 className="text-h3 text-foreground">{k.title}</h4>
                    <p className="mt-1 text-body text-foreground">{k.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        </>
      ) : null}

      <UseCases title={title("useCases")} items={s.useCases} photo={look.uses} />

      {/* Related services and products */}
      <Section tone="ink" aria-labelledby="service-related" className="cv-auto">
        <SectionHeading id="service-related" title={title("related")} />
        <div className="mt-visual grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
          <ul className="flex flex-col self-start border-b border-border">
            {related.map((r) => (
              <li key={r.slug} className="border-t border-border">
                <SmartLink
                  href={`/services/${r.slug}`}
                  className="group flex items-center justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>
                    <span className="block font-display text-h3 text-foreground">{r.name}</span>
                    <span className="mt-1.5 block text-body text-muted-foreground">{r.line}</span>
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-carbon text-foreground transition-colors duration-200 group-hover:bg-foreground group-hover:text-background">
                    <ArrowRight aria-hidden className="size-5" />
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
          {products.length > 0 ? (
            <div>
              <h3 className="text-body text-muted-foreground">{copy.productsTitle}</h3>
              <ul className="mt-5 flex flex-col gap-4">
                {products.map((p) => (
                  <li key={p.slug}>
                    <SmartLink
                      href={`/products/${p.slug}`}
                      className="group flex flex-col gap-8 rounded-card border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <span className="flex items-center justify-between gap-4">
                        <span className="grid size-11 place-items-center rounded-control bg-foreground/10 text-foreground transition-colors duration-200 group-hover:bg-foreground group-hover:text-background">
                          <Icon name={p.icon} />
                        </span>
                        <StatusBadge status={productsCopy.statusLabel[p.status]} />
                      </span>
                      <span>
                        <span className="block font-display text-h3 text-foreground">{p.name}</span>
                        <span className="mt-1.5 block text-body text-muted-foreground">{p.line}</span>
                      </span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Section>

      <FaqSplit id="service-faq" title={title("faq")} items={s.faq} />

      <ClosingCta />
    </>
  );
}

function Intro({ id, title, body }: { id: string; title: string; body: string[] }) {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeading id={id} title={title} />
      <div className="flex max-w-[36rem] flex-col gap-5 text-lede text-muted-foreground">
        {body.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </div>
  );
}

/** Five capabilities: the first beside a product screen on one wide card, four compact cards under it. */
function Capabilities({ items, screen }: { items: Service["capabilities"]; screen: ScreenId }) {
  const [lead, ...rest] = items;
  if (!lead) return null;
  const { src, alt } = screenById(screen);
  return (
    <ul className="mt-visual grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      <li className="relative isolate grid grid-cols-1 overflow-hidden rounded-panel sm:col-span-2 lg:col-span-4 lg:h-[32rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <AtmosphereBg image="aura-cobalt" fade="none" sizes="(min-width: 1280px) 1200px, 100vw" className="-scale-x-100" />
        <div className="flex flex-col gap-4 p-7 sm:p-10 lg:justify-end lg:p-12">
          <h3 className="text-[2rem] leading-[1.08] text-balance text-foreground sm:text-[2.5rem]">{lead.title}</h3>
          <p className="max-w-[40ch] text-body text-foreground">{lead.body}</p>
        </div>
        <div className="h-72 pl-7 sm:h-96 sm:pl-10 lg:h-auto lg:min-h-0 lg:pt-12 lg:pl-0">
          <ScreenCrop src={src} alt={alt} {...screenPart(screen)} sizes="(min-width: 1024px) 1300px, 250vw" />
        </div>
      </li>
      {rest.map((c) => (
        <li key={c.title} className="flex flex-col gap-2 rounded-card border border-border bg-card p-6 sm:p-7">
          <h3 className="text-h3 text-foreground">{c.title}</h3>
          <p className="text-[0.9375rem] leading-normal text-muted-foreground">{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** The service's own flow: the light field, and the call's path across it as one glass strip. */
function CallPath({ flow }: { flow: Service["flow"] }) {
  return (
    <section data-tone="dark" aria-labelledby="service-flow" className="cv-auto relative isolate overflow-hidden">
      <AtmosphereBg image="hero-field-dark" fade="both" position="60% 50%" className="top-[20%] -scale-x-100" />
      <Container className="py-section">
        <SectionHeading id="service-flow" title={flow.title} lede={flow.body} layout="center" className="[&_p]:text-foreground/80" />
        <ol className="mt-visual grid grid-cols-1 overflow-hidden rounded-large border border-white/12 bg-ink/65 backdrop-blur-xl lg:grid-cols-5">
          {flow.nodes.map((node, i) => (
            <li key={node.label} className="relative flex flex-col gap-2 border-white/12 p-6 not-first:border-t sm:p-7 lg:min-h-60 lg:justify-end lg:not-first:border-t-0 lg:not-first:border-l">
              {/* The hand-over to the next step */}
              {i > 0 ? (
                <span aria-hidden className="absolute top-0 left-7 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-foreground text-background lg:top-10 lg:left-0 lg:-translate-x-1/2 lg:translate-y-0">
                  <ArrowRight className="size-4 max-lg:rotate-90" />
                </span>
              ) : null}
              <h3 className="text-h3 text-foreground">{node.label}</h3>
              <p className="text-[0.9375rem] leading-normal text-foreground/80">{node.detail}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Four use cases beside a photo of the people who make these calls. */
function UseCases({ title, items, photo }: { title: string; items: Service["useCases"]; photo: PhotoData }) {
  return (
    <Section tone="linen" aria-labelledby="service-uses" className="cv-auto">
      <SectionHeading id="service-uses" title={title} />
      <div className="mt-visual grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <Photo image={photo} sizes="(min-width: 1024px) 560px, 100vw" className="h-80 w-full rounded-large sm:h-[28rem] lg:h-full lg:min-h-[34rem]" />
        <ul className="flex flex-col justify-between border-b border-border">
          {items.map((u) => (
            <li key={u.title} className="border-t border-border py-6 lg:py-7">
              <h3 className="text-h3 text-foreground">{u.title}</h3>
              <p className="mt-2 max-w-[52ch] text-body text-muted-foreground">{u.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/**
 * The closing question on the light field with both CTAs, like the homepage's (also /services, industries,
 * use cases, about). `eyebrow` adds a quiet label.
 */
export function ClosingCta({ eyebrow = null }: { eyebrow?: string | null }) {
  const [primary, secondary] = copy.closing.ctas;
  return (
    <section data-tone="dark" aria-labelledby="closing-cta" className="relative isolate flex min-h-[max(70svh,34rem)] flex-col justify-center overflow-hidden">
      <AtmosphereBg image="hero-field-dark" fade="none" position="72% 50%" className="inset-auto top-[14%] left-0 h-[125%] w-full -scale-x-100 max-sm:top-[30%]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(38rem_16rem_at_50%_46%,color-mix(in_oklab,var(--color-ink)_74%,transparent)_30%,transparent)]"
      />
      <Container className="flex flex-col items-center py-24 text-center">
        {eyebrow ? <Eyebrow className="mb-5">{eyebrow}</Eyebrow> : null}
        <h2 id="closing-cta" className="text-h1 text-foreground">
          <TwoPart text={copy.closing.title} balance payoffClassName="" />
        </h2>
        <p className="mt-6 max-w-[34rem] text-lede text-balance text-foreground/85">{copy.closing.body}</p>
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <CtaLink cta={primary} accent size="lg" className="w-full sm:w-auto" />
          <CtaLink cta={secondary} size="lg" className="w-full border-white/20 sm:w-auto dark:bg-ink/50 dark:hover:bg-ink/80" />
        </div>
      </Container>
    </section>
  );
}
