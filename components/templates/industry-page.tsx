import { CallTranscript } from "@/components/home/call-lines";
import { FaqSplit } from "@/components/sections/faq-split";
import { PageHero } from "@/components/sections/page-hero";
import { Related } from "@/components/sections/related";
import { ClosingCta } from "@/components/templates/service-page";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { BentoCard } from "@/components/ui/bento-card";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { industriesCopy as copy } from "@/content/industries";
import { productBySlug, productsCopy } from "@/content/products";
import { serviceBySlug } from "@/content/services";
import type { DeploymentId, Industry, Product, Service } from "@/content/types";

/**
 * /industries/[slug] (REDESIGN-V2):
 *  1 hero: the industry's photo, full-bleed, dissolving into ink where the copy sits
 *  2 sample call: the whole transcript on one wide aura-ink card
 *  3 use cases: a bento of three, the first with a product screen
 *  4 deployment: a plain list of where it may run, who holds the keys and who operates it
 *  5 related services and products → FAQ → closing
 */
export function IndustryPage({ industry: x }: { industry: Industry }) {
  const services = x.services.map(serviceBySlug).filter((s): s is Service => Boolean(s));
  const products = x.products.map(productBySlug).filter((p): p is Product => Boolean(p));
  const [primary, secondary] = copy.heroCtas;
  const id = (s: string) => `industry-${s}`;

  return (
    <>
      <PageHero
        id={id("title")}
        layout="photo"
        photo={x.image}
        crumbs={[
          { label: copy.breadcrumb, href: "/#industries" },
          { label: x.name, href: `/industries/${x.slug}` },
        ]}
        title={x.name}
        lede={x.summary}
        actions={
          <>
            <CtaLink cta={primary} accent size="lg" className="w-full sm:w-auto" />
            <CtaLink cta={secondary} size="lg" className="w-full border-white/25 backdrop-blur-sm sm:w-auto dark:bg-ink/50" />
          </>
        }
      />

      <Section tone="linen" aria-labelledby={id("call")}>
        <SectionHeading id={id("call")} title={copy.titles.sampleCall} lede={copy.sampleLede} layout="split" />
        <div data-tone="dark" className="relative isolate mt-visual overflow-hidden rounded-panel p-6 sm:p-10 lg:p-14">
          <AtmosphereBg image="aura-ink" fade="none" sizes="(min-width: 1280px) 1200px, 100vw" />
          <CallTranscript call={x.sampleCall} speakers={productsCopy.speakers} />
        </div>
      </Section>

      {x.useCases.length > 0 ? (
        <Section tone="ink" aria-labelledby={id("uses")} className="cv-auto">
          <SectionHeading id={id("uses")} title={copy.titles.useCases} />
          <ul className="mt-visual grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[17rem] lg:grid-cols-3 lg:gap-5">
            {x.useCases.map((u, i) => (
              <BentoCard
                key={u.title}
                icon={u.icon}
                title={u.title}
                body={u.body}
                href={u.href}
                lead={i === 0}
                atmos={i === 0 ? "aura-cobalt" : i === 2 ? "aura-ink" : undefined}
                screen={i === 0 ? "analytics" : undefined}
                className={i === 0 ? "sm:col-span-2 lg:row-span-2" : undefined}
              />
            ))}
          </ul>
        </Section>
      ) : null}

      <Deployment id={id("deploy")} text={x.deployment} runsOn={x.runsOn} />

      <Related id={id("services")} title={copy.titles.services} services={services} products={products} productsTitle={copy.productsTitle} />

      <FaqSplit id={id("faq")} title={copy.titles.faq} items={x.faq} />

      <ClosingCta />
    </>
  );
}

/** Where the industry's calls may run, from the homepage's deployment options, then what that means for the
 * data. The data points hold only where on-premises is on offer. */
function Deployment({ id, text, runsOn }: { id: string; text: string; runsOn: DeploymentId[] }) {
  const { options, points } = home.onPrem;
  const offered = options.filter((o) => runsOn.some((r) => r === o.id));
  const rules = runsOn.includes("on-prem") ? points : [];

  return (
    <Section tone="paper" aria-labelledby={id} className="cv-auto" containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 xl:gap-24">
      <div className="flex flex-col items-start gap-9 lg:sticky lg:top-28 lg:self-start">
        <SectionHeading id={id} title={copy.labels.deployment} lede={text} />
        <CtaLink cta={copy.deploymentLink} size="lg" className="w-full sm:w-auto" />
      </div>

      <ul className="border-b border-border">
        {offered.map((o) => (
          <li key={o.id} className="grid grid-cols-[2.75rem_minmax(0,1fr)] border-t border-border py-7">
            <Icon name={o.icon} className="mt-1 size-5.5 text-foreground" />
            <div>
              <h3 className="text-h3 text-foreground">{o.name}</h3>
              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-3">
                {o.facts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-4 sm:flex-col sm:gap-1">
                    <dt className="text-small text-muted-foreground">{f.label}</dt>
                    <dd className="text-[0.9375rem] text-foreground">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
        {rules.map((p) => (
          <li key={p.title} className="grid grid-cols-[2.75rem_minmax(0,1fr)] border-t border-border py-7">
            <Icon name={p.icon} className="mt-1 size-5.5 text-foreground" />
            <div>
              <h3 className="text-h3 text-foreground">{p.title}</h3>
              <p className="mt-1.5 text-body text-muted-foreground">{p.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
