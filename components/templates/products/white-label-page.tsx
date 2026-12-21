import { MarginCalculator } from "@/components/products/white-label/margin";
import { ComingSoonHero } from "@/components/sections/coming-soon-hero";
import { FaqSplit } from "@/components/sections/faq-split";
import { FormClosing } from "@/components/sections/form-closing";
import { RISE_PAD } from "@/components/sections/page-hero";
import { BentoCard } from "@/components/ui/bento-card";
import { Photo } from "@/components/ui/photo";
import { ScreenPanel } from "@/components/ui/screen-panel";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StepsRow } from "@/components/ui/steps-row";
import { forms } from "@/content/forms";
import { photos } from "@/content/photos";
import { whiteLabelPage as c } from "@/content/product-pages/white-label";
import type { Product } from "@/content/types";
import type { IconKey } from "@/lib/icons";

/** Icons for the brand cards after the lead one, in content order. */
const BRAND_ICONS: IconKey[] = ["sparkles", "network", "greeting", "agency"];
/** Agencies, SaaS and CRM companies, PBX and VoIP providers. */
const AUDIENCE_PHOTOS = [photos.agencies, photos["debt-collection"], photos.telecom];

/**
 * /products/white-label (REDESIGN-V2): your name as the lead card of the brand bento, the margin calculator,
 * the stack underneath beside the agent builder, the three kinds of reseller as photo cards, four steps.
 */
export function WhiteLabelPage({ product: p }: { product: Product }) {
  const [lead, ...items] = c.brand.items;
  const yours = c.hero.themes.find((t) => t.id === "yours");

  return (
    <>
      <ComingSoonHero product={p} />

      {/* Your brand everywhere */}
      <Section tone="linen" padding="bottom" aria-labelledby="wl-brand" containerClassName={RISE_PAD}>
        <SectionHeading id="wl-brand" title={c.brand.title} lede={c.brand.lede} />
        <ul className="mt-visual grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[17rem] lg:gap-5">
          {lead ? (
            <BentoCard title={lead.title} body={lead.body} atmos="aura-cobalt" lead className="*:min-h-[26rem] sm:col-span-2 lg:row-span-2">
              {yours ? (
                // The name and the address your clients would see, set as the visual
                <span aria-hidden className="flex flex-col gap-3">
                  <span className="font-display text-[clamp(3.25rem,6.4vw,5.75rem)] leading-[0.9] font-medium tracking-[-0.05em] text-foreground">{yours.name}</span>
                  <span className="text-lede text-foreground/85">{yours.domain}</span>
                </span>
              ) : null}
            </BentoCard>
          ) : null}
          {items.map((item, i) => (
            <BentoCard key={item.title} title={item.title} body={item.body} icon={BRAND_ICONS[i]} />
          ))}
        </ul>
      </Section>

      {/* Prices and margin */}
      <Section tone="ink" aria-labelledby="wl-pricing" className="cv-auto">
        <SectionHeading id="wl-pricing" title={c.pricing.title} lede={c.pricing.lede} />
        <MarginCalculator p={c.pricing} />
      </Section>

      {/* The stack underneath */}
      <Section
        tone="paper"
        aria-labelledby="wl-stack"
        className="cv-auto"
        containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16"
      >
        <ScreenPanel screen="agent-builder" part={{ zoom: 215 }} className="h-[24rem] max-lg:order-last sm:h-[34rem] lg:h-[35rem]" />
        <div className="flex flex-col justify-between gap-12 lg:py-6">
          <SectionHeading id="wl-stack" title={c.stack.title} lede={c.stack.lede} />
          <ul className="flex flex-col">
            {c.stack.items.map((s) => (
              <li key={s.title} className="border-t border-border py-5 last:pb-0">
                <h3 className="text-h3 text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-body text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Who it's for: a photo over what each of them gets */}
      <Section tone="ink" aria-labelledby="wl-audience" className="cv-auto">
        <SectionHeading id="wl-audience" title={c.audience.title} lede={c.audience.lede} layout="split" />
        <ul className="mt-visual grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-x-5 md:gap-y-0">
          {c.audience.items.map((a, i) => (
            <li key={a.title} className="row-span-4 grid grid-rows-subgrid gap-0">
              <Photo image={AUDIENCE_PHOTOS[i]!} sizes="(min-width: 768px) 400px, 100vw" className="aspect-[4/3] w-full rounded-card md:aspect-[4/5]" />
              <h3 className="mt-7 text-h3 text-foreground">{a.title}</h3>
              <p className="mt-2 text-body text-muted-foreground">{a.body}</p>
              <ul className="mt-6 flex flex-col">
                {a.detail.map((d) => (
                  <li key={d} className="border-t border-border py-3 text-body text-foreground">
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="linen" aria-labelledby="wl-steps" className="cv-auto">
        <SectionHeading id="wl-steps" title={c.steps.title} lede={c.steps.lede} />
        <StepsRow items={c.steps.items} className="mt-visual" />
      </Section>

      <FaqSplit id="wl-faq" title={c.faq.title} lede={c.faq.lede} items={p.faq} tone="paper" />
      <FormClosing id="waitlist" title={c.waitlist.title} lede={c.waitlist.lede} form={forms.waitlist} product={p.name} />
    </>
  );
}
