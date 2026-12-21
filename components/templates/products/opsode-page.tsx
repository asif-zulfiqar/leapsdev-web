import { CallPlayer } from "@/components/products/opsode/call-player";
import { OpsodePricing } from "@/components/products/opsode/pricing";
import { FaqSplit } from "@/components/sections/faq-split";
import { FormClosing } from "@/components/sections/form-closing";
import { NameStrip } from "@/components/sections/name-strip";
import { PageHero } from "@/components/sections/page-hero";
import { ScreenTabs } from "@/components/sections/screen-tabs";
import { BentoCard } from "@/components/ui/bento-card";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Photo } from "@/components/ui/photo";
import { ProductShot } from "@/components/ui/product-shot";
import { ScreenPanel } from "@/components/ui/screen-panel";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { forms } from "@/content/forms";
import { heroShot, opsodeDashboard } from "@/content/landing";
import { photos } from "@/content/photos";
import { opsodePage as c } from "@/content/product-pages/opsode";
import { productsCopy } from "@/content/products";
import { screenById } from "@/content/screens";
import type { Cta, Photo as PhotoData, Product } from "@/content/types";
import type { IconKey } from "@/lib/icons";

/** How each use case looks in the grid, in content order. A photo card is two columns wide. */
const USES: { icon?: IconKey; photo?: PhotoData }[] = [
  { photo: photos["debt-collection"] },
  { icon: "calendar" },
  { icon: "checklist" },
  { icon: "headset" },
  { icon: "bank" },
  { photo: photos.education },
];

/** Building first: the hero already shows the calls screen. */
const TABS = (["agent-builder", "analytics", "providers", "calls"] as const).map(screenById);

/**
 * /products/opsode, in the homepage's language (REDESIGN-V2): the calls screen rising out of the hero, calls
 * you can play, the app behind tabs, four steps beside the provider keys, use cases as a photo bento, pricing
 * with a calculator, enterprise on a photo, FAQ and the early-access form on the light field.
 */
export function OpsodePage({ product: p }: { product: Product }) {
  const early: Cta = { label: productsCopy.earlyAccess.title, href: "#early-access", variant: "primary" };
  const demo = p.ctas.find((x) => x.variant === "secondary");

  return (
    <>
      <PageHero
        id="product-title"
        layout="rise"
        crumbs={[
          { label: productsCopy.breadcrumb, href: "/#products" },
          { label: p.name, href: `/products/${p.slug}` },
        ]}
        status={<StatusBadge status={productsCopy.statusLabel[p.status]} />}
        title={p.headline}
        lede={p.summary}
        note={c.hero.reassurance}
        actions={
          <>
            <CtaLink cta={early} accent size="lg" className="w-full sm:w-auto" />
            {demo ? <CtaLink cta={demo} size="lg" className="w-full border-white/20 sm:w-auto" /> : null}
          </>
        }
      >
        <ProductShot
          src={heroShot.src}
          alt={heroShot.alt}
          width={heroShot.width}
          height={heroShot.height}
          frame={false}
          crop={heroShot.crop}
          eager
          parallax={32}
        />
      </PageHero>

      <NameStrip label={c.keys.label} items={c.keys.items} />

      {/* Calls you can play */}
      <Section tone="ink" aria-labelledby="opsode-hear" className="cv-auto">
        <CallPlayer copy={c.hear} speakers={productsCopy.speakers}>
          <SectionHeading id="opsode-hear" title={c.hear.title} lede={c.hear.lede} />
        </CallPlayer>
      </Section>

      {/* The app, behind tabs */}
      <Section tone="linen" width="full" aria-labelledby="opsode-platform" className="cv-auto">
        <Container>
          <SectionHeading id="opsode-platform" title={c.bento.title} lede={c.bento.lede} layout="split" />
        </Container>
        <Container className="max-w-wide">
          <ScreenTabs screens={TABS} label={opsodeDashboard.tabsLabel} />
        </Container>
        {p.capabilities ? (
          <Container>
            <ul className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
              {p.capabilities.map((x) => (
                <li key={x.title}>
                  <h3 className="text-body font-medium text-foreground">{x.title}</h3>
                  <p className="mt-1.5 text-body text-muted-foreground">{x.body}</p>
                </li>
              ))}
            </ul>
          </Container>
        ) : null}
      </Section>

      {/* Four steps, beside the first of them */}
      <Section
        tone="ink"
        aria-labelledby="opsode-steps"
        className="cv-auto"
        containerClassName="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16"
      >
        <ScreenPanel screen="providers" part={{ zoom: 270 }} className="h-[24rem] max-lg:order-last sm:h-[34rem] lg:h-[40rem] lg:self-center" />
        <div className="flex flex-col gap-12 lg:py-10">
          <SectionHeading id="opsode-steps" title={c.steps.title} lede={c.steps.lede} />
          <ol className="flex flex-col">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline border-t border-border py-6">
                <span aria-hidden className="font-display text-[2.5rem] leading-none font-medium tracking-[-0.04em] text-stone tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-h3 text-foreground">{s.title}</h3>
                  <p className="mt-1.5 text-body text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Use cases: a zigzag bento, photos on opposite corners */}
      <Section tone="linen" aria-labelledby="opsode-uses" className="cv-auto">
        <SectionHeading id="opsode-uses" title={c.useCases.title} lede={c.useCases.lede} />
        <ul className="mt-visual grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[20rem] lg:grid-cols-4 lg:gap-5">
          {c.useCases.items.map((u, i) => {
            const look = USES[i] ?? {};
            return (
              <BentoCard
                key={u.title}
                title={u.title}
                body={u.scenario}
                icon={look.icon}
                photo={look.photo}
                aside={u.direction}
                sizes="(min-width: 1024px) 600px, 100vw"
                className={look.photo ? "min-h-72 sm:col-span-2 *:h-full" : undefined}
              />
            );
          })}
        </ul>
      </Section>

      {/* Pricing */}
      <Section tone="ink" aria-labelledby="opsode-pricing" className="cv-auto">
        <SectionHeading id="opsode-pricing" title={c.pricing.title} lede={c.pricing.lede} layout="center" />
        <OpsodePricing p={c.pricing} />
        <p className="mt-6 text-small text-muted-foreground">{c.pricing.note}</p>
      </Section>

      {/* Enterprise: a server room, and what you decide */}
      <Section
        tone="paper"
        aria-labelledby="opsode-enterprise"
        className="cv-auto"
        containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20"
      >
        <div data-tone="dark" className="relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-large p-7 sm:p-10">
          <Photo image={photos["server-room"]} sizes="(min-width: 1024px) 600px, 100vw" className="absolute inset-0 -z-10 size-full" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/55 to-ink/10" />
          <SectionHeading id="opsode-enterprise" title={c.enterprise.title} lede={c.enterprise.lede} className="[&_p]:text-foreground/85" />
          <CtaLink cta={{ ...c.enterprise.cta, variant: "primary" }} size="lg" className="mt-8 w-full sm:w-fit" />
        </div>
        <ul className="flex flex-col justify-between border-b border-border">
          {c.enterprise.items.map((item) => (
            <li key={item.title} className="border-t border-border py-6">
              <h3 className="text-h3 text-foreground">{item.title}</h3>
              <p className="mt-1.5 text-body text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <FaqSplit id="opsode-faq" title={c.faq.title} lede={c.faq.lede} items={p.faq} />

      <FormClosing
        id="early-access"
        title={c.closing.title}
        lede={c.closing.lede}
        actions={demo ? <CtaLink cta={demo} size="lg" className="border-white/20 dark:bg-ink/50" /> : null}
        form={forms.earlyAccess}
        product={p.name}
        formTitle={c.closing.form.title}
        formBody={c.closing.form.body}
      />
    </>
  );
}
