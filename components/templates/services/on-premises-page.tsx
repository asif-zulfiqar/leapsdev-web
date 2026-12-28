import { ArrowRight, Check } from "lucide-react";
import { FaqSplit } from "@/components/sections/faq-split";
import { CompareTable } from "@/components/services/on-premises/compare-table";
import { NetworkBoundary } from "@/components/services/on-premises/network-boundary";
import { ClosingCta, ServiceJsonLd } from "@/components/templates/service-page";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { BentoCard } from "@/components/ui/bento-card";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { LeadForm } from "@/components/ui/lead-form";
import { Photo } from "@/components/ui/photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { StepsRow } from "@/components/ui/steps-row";
import { TwoPart } from "@/components/ui/two-part";
import { forms } from "@/content/forms";
import { photos } from "@/content/photos";
import { onPremisesPage as c } from "@/content/service-pages/on-premises";
import { groupById, servicesCopy } from "@/content/services";
import type { Service } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * /services/on-premises: the one service page with its own layout. A sales form beside the network boundary
 * standing in the server room → cloud against on-premises → the five layers → regulated teams → three steps →
 * security questions → closing.
 */
export function OnPremisesServicePage({ service: s }: { service: Service }) {
  const group = groupById(s.group);
  const storage = c.inside.layers.at(-1)!;

  return (
    <>
      <ServiceJsonLd service={s} />

      <section data-tone="dark" aria-labelledby="service-title" className="relative isolate overflow-hidden">
        <Container className="grid grid-cols-1 gap-16 pt-32 sm:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-20 lg:pt-[8.5rem]">
          <div className="lg:pb-24">
            <Breadcrumb
              items={[
                { label: servicesCopy.breadcrumb, href: "/services" },
                ...(group ? [{ label: group.name, href: `/services#${group.id}` }] : []),
                { label: s.name, href: `/services/${s.slug}` },
              ]}
            />
            <h1 id="service-title" className="mt-6 text-h1 text-foreground lg:text-[clamp(3.25rem,4.3vw,4rem)]">
              <TwoPart text={c.hero.title} balance payoffClassName="text-stone" />
            </h1>
            <p className="mt-6 max-w-[34rem] text-body text-pretty text-foreground/75 sm:text-lede">{s.summary}</p>
            <div id="talk-to-sales" className="mt-10 scroll-mt-28 [--input:color-mix(in_oklab,var(--color-linen)_34%,var(--color-ink))]">
              <LeadForm copy={forms.sales} product={s.name} />
            </div>
          </div>

          {/* The boundary stands in the server room; the room runs to the screen's edge */}
          <div className="relative flex items-center py-16 max-lg:-mx-gutter max-lg:px-gutter lg:-mt-[8.5rem] lg:pt-[8.5rem] lg:pb-16">
            <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-full lg:-left-10 lg:w-[calc(50vw+4rem)]">
              <Photo image={{ ...photos["server-room"], alt: "" }} priority sizes="(min-width: 1024px) 55vw, 100vw" className="size-full grayscale" />
              <span className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-ink),transparent_30%)] lg:bg-[linear-gradient(to_right,var(--color-ink),transparent_40%)]" />
            </div>
            <div className="w-full">
              <NetworkBoundary n={c.network} />
            </div>
          </div>
        </Container>
      </section>

      <Section tone="linen" aria-labelledby="onprem-compare" className="cv-auto">
        <SectionHeading id="onprem-compare" title={c.compare.title} lede={c.compare.lede} layout="split" />
        <CompareTable c={c.compare} labelledBy="onprem-compare" />
      </Section>

      {/* One card per layer; storage, where everything ends up, is the large one */}
      <Section tone="ink" aria-labelledby="onprem-inside" className="cv-auto">
        <SectionHeading id="onprem-inside" title={c.inside.title} lede={c.inside.lede} />
        <ul className="mt-visual grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {c.inside.layers.slice(0, -1).map((l) => (
            <BentoCard key={l.title} title={l.title} body={l.body} icon={l.icon} className="*:min-h-56 lg:*:min-h-64" />
          ))}
          <BentoCard lead atmos="aura-signal" title={storage.title} body={storage.body} icon={storage.icon} className="sm:col-span-2 *:min-h-64">
            <span className="flex flex-col sm:absolute sm:inset-y-9 sm:right-9 sm:w-[38%] sm:justify-between">
              {c.inside.kept.map((k) => (
                <span key={k} className="border-t border-white/30 py-3 font-medium text-foreground sm:pt-3 sm:pb-0">
                  {k}
                </span>
              ))}
            </span>
          </BentoCard>
        </ul>
      </Section>

      <Section tone="linen" aria-labelledby="onprem-regulated" className="cv-auto">
        <SectionHeading id="onprem-regulated" title={c.regulated.title} lede={c.regulated.lede} layout="split" />
        <ul className="mt-visual grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {c.regulated.teams.map((t) => (
            <li key={t.name} className="flex flex-col overflow-hidden rounded-card border border-border bg-card">
              <div data-tone="dark" className="relative isolate flex h-52 items-end justify-between gap-4 p-6 sm:h-64 sm:px-8">
                <Photo image={photos[t.photo]} sizes="(min-width: 768px) 600px, 100vw" className={cn("absolute inset-0 -z-10 size-full", t.photo === "server-room" && "grayscale")} />
                <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-ink/30 to-ink/10" />
                <h3 className="font-display text-[2rem] leading-none font-medium tracking-[-0.025em] text-foreground">{t.name}</h3>
                <Icon name={t.icon} className="size-7 text-foreground" />
              </div>
              <ul className="flex flex-col px-6 pt-3 pb-3 sm:px-8">
                {t.controls.map((x) => (
                  <li key={x} className="flex gap-3.5 border-border py-4 not-first:border-t text-body text-foreground">
                    <Check aria-hidden className="mt-1.5 size-4 shrink-0" strokeWidth={2.25} />
                    {x}
                  </li>
                ))}
              </ul>
              {t.href ? (
                <SmartLink href={t.href} className="group/link mx-6 mt-auto mb-7 inline-flex items-center gap-2 self-start sm:mx-8 text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] hover:decoration-current">
                  {c.regulated.link.replace("{name}", t.name.toLowerCase())}
                  <ArrowRight aria-hidden className="size-4 transition-[translate] duration-200 motion-safe:group-hover/link:translate-x-0.5" />
                </SmartLink>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="ink" aria-labelledby="onprem-steps" className="cv-auto overflow-hidden">
        <AtmosphereBg image="aura-ink" fade="none" />
        <SectionHeading id="onprem-steps" title={c.steps.title} lede={c.steps.lede} layout="center" className="[--muted-foreground:var(--color-fog)]" />
        {/* Numerals, lines and copy lifted a step: they sit on the atmosphere, not on plain ink */}
        <StepsRow items={c.steps.items} className="mt-visual [--border:color-mix(in_oklab,var(--color-linen)_28%,transparent)] [--muted-foreground:var(--color-fog)] [--quiet:var(--color-linen)]" />
      </Section>

      <FaqSplit id="onprem-faq" title={c.faq.title} lede={c.faq.lede} items={s.faq} />
      <ClosingCta copy={c.closing} />
    </>
  );
}
