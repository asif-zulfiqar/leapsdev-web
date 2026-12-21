import { StackSwitcher } from "@/components/products/on-prem/stack-switcher";
import { ComingSoonHero } from "@/components/sections/coming-soon-hero";
import { FaqSplit } from "@/components/sections/faq-split";
import { FormClosing } from "@/components/sections/form-closing";
import { RISE_PAD } from "@/components/sections/page-hero";
import { BentoCard } from "@/components/ui/bento-card";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StepsRow } from "@/components/ui/steps-row";
import { forms } from "@/content/forms";
import { photos } from "@/content/photos";
import { onPremPage as c } from "@/content/product-pages/on-prem";
import type { Product } from "@/content/types";

const chapter = (drawing: string) => {
  const ch = c.chapters.find((x) => x.drawing === drawing);
  if (!ch) throw new Error(`On-Prem page: no "${drawing}" chapter in content`);
  return ch;
};

/** One photo per regulated team, in content order: banks, insurers, BPOs, healthcare. */
const TEAM_PHOTOS = [photos.banking, photos.insurance, photos["call-centers"], photos.healthcare];

/**
 * /products/on-prem (REDESIGN-V2): the layers you pick, the promise over a full-bleed server room, models and
 * contact center as a bento, three ways to run it, the teams it is for as photo cards, then delivery steps.
 */
export function OnPremPage({ product: p }: { product: Product }) {
  const data = chapter("perimeter");
  const models = chapter("rack");
  const center = chapter("contact-center");
  const ways = chapter("topologies");
  const teams = chapter("regulated");
  // labels: three groups of [name, where it runs, who operates it], then the two row headings
  const places = [0, 3, 6].map((i) => ways.labels.slice(i, i + 3));
  const [whereLabel, whoLabel] = ways.labels.slice(9);

  return (
    <>
      <ComingSoonHero product={p} />

      <Section tone="linen" padding="bottom" aria-labelledby="onprem-stack" containerClassName={RISE_PAD}>
        <SectionHeading id="onprem-stack" title={c.stack.title} lede={c.stack.lede} layout="split" />
        <StackSwitcher s={c.stack} />
      </Section>

      {/* Data never leaves: one statement over the room it stays in */}
      <section data-tone="dark" aria-labelledby="onprem-data" className="cv-auto relative isolate flex min-h-[max(80svh,38rem)] flex-col justify-end overflow-hidden">
        <Photo image={photos["server-room"]} className="absolute inset-0 -z-10 size-full" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-ink/20" />
        <Container className="grid grid-cols-1 gap-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="onprem-data" className="text-h1 text-foreground">
            {data.title}
          </h2>
          <Lines body={data.body} className="text-lede text-foreground/90 lg:pb-2" />
        </Container>
      </section>

      {/* Models and contact center */}
      <Section tone="paper" aria-label={`${models.title} ${center.title}`} className="cv-auto">
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          <BentoCard heading="h2" lead atmos="aura-ink" title={models.title} body={models.body.join(" ")} icon="llm" className="*:min-h-[34rem]">
            <Names items={[...new Set(models.labels.slice(0, 5))]} />
          </BentoCard>
          <BentoCard heading="h2" lead photo={photos["debt-collection"]} title={center.title} body={center.body.join(" ")} icon="telephony" className="*:min-h-[34rem]" />
        </ul>
      </Section>

      {/* Three ways to run it, as one table */}
      <Section tone="ink" aria-labelledby="onprem-ways" className="cv-auto">
        <SectionHeading id="onprem-ways" title={ways.title} lede={ways.body.join(" ")} layout="center" />
        <ul className="mt-visual grid grid-cols-1 border-y border-border md:grid-cols-3">
          {places.map(([name, where, who]) => (
            <li key={name} className="flex flex-col gap-10 border-border py-9 not-first:border-t md:px-9 md:not-first:border-t-0 md:not-first:border-l md:first:pl-0 lg:gap-16 lg:py-12">
              <h3 className="font-display text-[2rem] leading-tight font-medium tracking-[-0.025em] text-foreground">{name}</h3>
              <dl className="flex flex-col gap-5">
                <div>
                  <dt className="text-small text-muted-foreground">{whereLabel}</dt>
                  <dd className="mt-1 text-lede text-foreground">{where}</dd>
                </div>
                <div>
                  <dt className="text-small text-muted-foreground">{whoLabel}</dt>
                  <dd className="mt-1 text-lede text-foreground">{who}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </Section>

      {/* Regulated teams */}
      <Section tone="linen" aria-labelledby="onprem-teams" className="cv-auto">
        <SectionHeading id="onprem-teams" title={teams.title} lede={teams.body.join(" ")} layout="split" />
        <ul className="mt-visual grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {(teams.rows ?? []).map((row, i) => (
            <BentoCard
              key={row.name}
              title={row.name}
              body={row.detail}
              photo={TEAM_PHOTOS[i]}
              sizes="(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw"
              className="*:min-h-80 lg:*:min-h-[28rem]"
            />
          ))}
        </ul>
      </Section>

      <Section tone="ink" aria-labelledby="onprem-delivery" className="cv-auto">
        <SectionHeading id="onprem-delivery" title={c.delivery.title} lede={c.delivery.lede} />
        <StepsRow items={c.delivery.items} className="mt-visual" />
      </Section>

      <FaqSplit id="onprem-faq" title={c.faq.title} lede={c.faq.lede} items={p.faq} />
      <FormClosing id="waitlist" title={c.waitlist.title} lede={c.waitlist.lede} form={forms.waitlist} product={p.name} />
    </>
  );
}

function Lines({ body, className }: { body: string[]; className?: string }) {
  return (
    <div className={className}>
      {body.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  );
}

/** What runs on the machine, as a plain list of large names. */
function Names({ items }: { items: string[] }) {
  return (
    <span className="flex flex-col">
      {items.map((x) => (
        <span key={x} className="border-t border-white/15 py-3.5 text-h3 text-foreground last:border-b">
          {x}
        </span>
      ))}
    </span>
  );
}
