import { ChapterDrawing } from "@/components/products/on-prem/drawings";
import { IsoHero } from "@/components/products/on-prem/iso-stack";
import { StackSwitcher } from "@/components/products/on-prem/stack-switcher";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FaqList } from "@/components/ui/faq-list";
import { LeadForm } from "@/components/ui/lead-form";
import { TwoPart } from "@/components/ui/two-part";
import { forms } from "@/content/forms";
import { onPremPage as c } from "@/content/product-pages/on-prem";
import { productsCopy } from "@/content/products";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

/** Chapters whose drawing needs the full width sit under their text instead of beside it. */
const WIDE = new Set(["contact-center", "topologies"]);

/**
 * /products/on-prem: the "editorial / technical" page (docs/PRODUCT-DESIGN.md), the only light product
 * page. Hero over the building drawing, the stack switcher, five numbered chapters with technical
 * drawings, the delivery line, the FAQ and a quiet waitlist panel. Sections are split by hairlines.
 */
export function OnPremPage({ product: p }: { product: Product }) {
  return (
    <div data-tone="paper" className="bg-paper text-foreground">
      {/* Hero */}
      <section aria-labelledby="product-title" className="relative">
        <Container className="pt-32 sm:pt-36 lg:pt-40">
          <Breadcrumb
            items={[
              { label: productsCopy.breadcrumb, href: "/#products" },
              { label: p.name, href: `/products/${p.slug}` },
            ]}
          />
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <div>
              <p className="flex flex-wrap items-center gap-3">
                <span className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-brand-700">{p.name}</span>
                <span className="rounded-full border border-ink-950/15 px-2.5 py-0.5 text-[12px] font-semibold text-muted-foreground">{productsCopy.statusLabel[p.status]}</span>
              </p>
              <h1 id="product-title" className="mt-5 text-[clamp(2.75rem,6.2vw,5.75rem)] leading-[0.95] font-bold tracking-[-0.045em] text-foreground">
                <TwoPart text={p.headline} payoffClassName="text-brand-700" />
              </h1>
            </div>
            <div className="lg:pb-3">
              <p className="text-lede text-muted-foreground">{p.summary}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                {productsCopy.comingSoonCtas.map((cta) => (
                  <CtaLink key={cta.label} cta={cta} size="lg" className={cn("w-full rounded-full sm:w-auto", cta.variant === "secondary" && "border-ink-950/20 bg-transparent")} />
                ))}
              </div>
            </div>
          </div>
        </Container>
        <Container className="mt-14 pb-16 sm:mt-16 sm:pb-20">
          <IsoHero {...c.hero} />
        </Container>
      </section>

      {/* The stack you bring */}
      <section data-tone="white" aria-labelledby="onprem-stack" className="cv-auto border-y border-border">
        <Container className="py-section">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div className="flex flex-col gap-5">
              {c.stack.eyebrow ? <Eyebrow>{c.stack.eyebrow}</Eyebrow> : null}
              <h2 id="onprem-stack" className="text-h2 text-foreground">
                {c.stack.title}
              </h2>
            </div>
            <p className="max-w-[34rem] text-lede text-muted-foreground lg:self-end">{c.stack.lede}</p>
          </div>
          <StackSwitcher s={c.stack} />
        </Container>
      </section>

      {/* Numbered chapters */}
      {c.chapters.map((ch, i) => {
        const wide = WIDE.has(ch.drawing);
        const flip = i % 2 === 1;
        const id = `onprem-ch-${ch.n}`;
        return (
          <section key={ch.n} aria-labelledby={id} className="cv-auto border-b border-border">
            <Container className={cn("grid grid-cols-1 gap-10 py-20 sm:py-24 lg:gap-x-16", wide ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" : "lg:grid-cols-2 lg:items-center")}>
              <div className={cn("grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 sm:gap-x-8", !wide && flip && "lg:order-2")}>
                <span aria-hidden className="font-display text-[clamp(4rem,10vw,8.5rem)] leading-[0.8] font-bold tracking-[-0.06em] text-brand-600 tabular-nums">
                  {ch.n}
                </span>
                <h2 id={id} className="pt-1 text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] font-bold tracking-[-0.035em] text-foreground">
                  <span className="sr-only">{ch.n}. </span>
                  {ch.title}
                </h2>
                <div className="col-span-2 mt-5 flex max-w-[34rem] flex-col gap-1 text-body text-muted-foreground sm:col-span-1 sm:col-start-2 sm:mt-4">
                  {ch.body.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
              <div className={cn(wide ? "lg:col-span-2" : "mx-auto w-full max-w-[30rem]", !wide && flip && "lg:order-1")}>
                <ChapterDrawing chapter={ch} />
              </div>
            </Container>
          </section>
        );
      })}

      {/* Delivery: a thin line with four milestones (no dates) */}
      <section aria-labelledby="onprem-delivery" className="cv-auto border-b border-border">
        <Container className="py-section">
          <div className="flex max-w-3xl flex-col gap-5">
            {c.delivery.eyebrow ? <Eyebrow>{c.delivery.eyebrow}</Eyebrow> : null}
            <h2 id="onprem-delivery" className="text-h2 text-foreground">
              {c.delivery.title}
            </h2>
            {c.delivery.lede ? <p className="max-w-[40rem] text-lede text-muted-foreground">{c.delivery.lede}</p> : null}
          </div>
          <ol className="relative mt-14 grid grid-cols-1 gap-8 border-l border-ink-950/25 pl-6 sm:mt-16 md:grid-cols-4 md:gap-6 md:border-t md:border-l-0 md:pt-8 md:pl-0">
            {c.delivery.items.map((d, i) => (
              <li key={d.title} className="relative">
                <span aria-hidden className="absolute top-1.5 -left-[1.8rem] size-2.5 rounded-full bg-brand-600 md:-top-[2.3rem] md:left-0" />
                <span className="font-mono text-[12px] text-brand-700">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-[1.5rem] leading-tight font-bold tracking-[-0.02em] text-foreground">{d.title}</h3>
                <p className="mt-2 max-w-[17rem] text-small text-muted-foreground">{d.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      {p.faq.length > 0 ? (
        <section data-tone="white" aria-labelledby="onprem-faq" className="cv-auto border-b border-border">
          <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="flex flex-col gap-5">
              <h2 id="onprem-faq" className="text-h2 text-foreground">
                {c.faq.title}
              </h2>
              <p className="max-w-[28rem] text-lede text-muted-foreground">{c.faq.lede}</p>
            </div>
            <FaqList items={p.faq} />
          </Container>
        </section>
      ) : null}

      {/* Waitlist: a quiet bordered panel */}
      <section id="waitlist" aria-labelledby="onprem-waitlist" className="cv-auto scroll-mt-20">
        <Container className="py-section">
          <div className="grid grid-cols-1 gap-10 rounded-[1.25rem] border border-ink-950/20 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:p-14">
            <div>
              <h2 id="onprem-waitlist" className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] font-bold tracking-[-0.035em] text-foreground">
                {c.waitlist.title}
              </h2>
              <p className="mt-4 max-w-[28rem] text-body text-muted-foreground">{c.waitlist.lede}</p>
            </div>
            <LeadForm copy={forms.waitlist} product={p.name} />
          </div>
        </Container>
      </section>
    </div>
  );
}
