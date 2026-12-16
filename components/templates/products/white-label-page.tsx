import { BrandConsole } from "@/components/products/white-label/brand-console";
import { MarginCalculator } from "@/components/products/white-label/margin";
import { AudienceArt, BuildCard, ClientScreens } from "@/components/products/white-label/screens";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FaqList } from "@/components/ui/faq-list";
import { Icon } from "@/components/ui/icon";
import { LeadForm } from "@/components/ui/lead-form";
import { StatusBadge } from "@/components/ui/status-badge";
import { TwoPart } from "@/components/ui/two-part";
import { forms } from "@/content/forms";
import { whiteLabelPage as c } from "@/content/product-pages/white-label";
import { productsCopy } from "@/content/products";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * /products/white-label: the "your brand" page (docs/PRODUCT-DESIGN.md). A centred hero over the
 * agency console that re-themes per brand, the client's sign-in and workspace, a plan editor with a
 * margin calculator, the stack underneath, who it's for, four steps that build the console, FAQ, waitlist.
 */
export function WhiteLabelPage({ product: p }: { product: Product }) {
  return (
    <>
      {/* Hero: centred, then the console with the brand toggle */}
      <section data-tone="dark" aria-labelledby="product-title" className="relative isolate overflow-hidden">
        <Container className="flex flex-col items-center pt-32 pb-16 text-center sm:pt-36 lg:pt-40 lg:pb-24">
          <Breadcrumb
            items={[
              { label: productsCopy.breadcrumb, href: "/#products" },
              { label: p.name, href: `/products/${p.slug}` },
            ]}
          />
          <p className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-white">{p.name}</span>
            <StatusBadge status={productsCopy.statusLabel[p.status]} className="px-2.5 py-1 text-[12px]" />
          </p>
          <h1 id="product-title" className="mt-5 max-w-[15ch] text-[clamp(2.75rem,6.6vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.045em] text-white">
            <TwoPart text={p.headline} payoffClassName="text-brand-300" />
          </h1>
          <p className="mt-6 max-w-[36rem] text-lede text-white/70">{p.summary}</p>
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            {productsCopy.comingSoonCtas.map((cta) => (
              <CtaLink key={cta.label} cta={cta} size="lg" className={cn("w-full rounded-full sm:w-auto", cta.variant === "secondary" && "border-white/15 bg-white/5")} />
            ))}
          </div>
          <div className="mt-16 w-full max-w-[68rem] sm:mt-20">
            <BrandConsole h={c.hero} />
            <p className="mt-4 text-[12px] text-white/45">{c.sampleNote}</p>
          </div>
        </Container>
      </section>

      {/* Your brand everywhere */}
      <section data-tone="paper" aria-labelledby="wl-brand" className="cv-auto">
        <Container className="grid grid-cols-1 items-center gap-12 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <div className="flex flex-col gap-5">
              {c.brand.eyebrow ? <Eyebrow>{c.brand.eyebrow}</Eyebrow> : null}
              <h2 id="wl-brand" className="text-h2 text-foreground">
                {c.brand.title}
              </h2>
              <p className="text-lede text-muted-foreground">{c.brand.lede}</p>
            </div>
            <ul className="mt-9 flex flex-col">
              {c.brand.items.map((item) => (
                <li key={item.title} className="border-t border-border py-3.5">
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="text-small text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <ClientScreens b={c.brand} />
        </Container>
      </section>

      {/* Prices and margin: the page's one other two-tone heading */}
      <section data-tone="dark" aria-labelledby="wl-pricing" className="cv-auto">
        <Container className="py-section">
          <div className="flex max-w-4xl flex-col gap-5">
            {c.pricing.eyebrow ? <Eyebrow>{c.pricing.eyebrow}</Eyebrow> : null}
            <h2 id="wl-pricing" className="text-h2 text-white">
              <TwoPart text={c.pricing.title} payoffClassName="text-white/45" />
            </h2>
            <p className="max-w-[40rem] text-lede text-white/70">{c.pricing.lede}</p>
          </div>
          <MarginCalculator p={c.pricing} />
        </Container>
      </section>

      {/* Built on the LeapsDev stack: a compact band */}
      <section data-tone="tint" aria-labelledby="wl-stack" className="cv-auto">
        <Container className="grid grid-cols-1 gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <div>
            <h2 id="wl-stack" className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] font-bold tracking-[-0.03em] text-foreground">
              {c.stack.title}
            </h2>
            <p className="mt-3 text-body text-muted-foreground">{c.stack.lede}</p>
          </div>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {c.stack.items.map((s) => (
              <li key={s.title}>
                <span className="grid size-10 place-items-center rounded-full bg-white text-brand-700">
                  <Icon name={s.icon} />
                </span>
                <p className="mt-4 font-semibold text-foreground">{s.title}</p>
                <p className="mt-1 text-small text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Who it's for: three wide rows */}
      <section data-tone="paper" aria-labelledby="wl-audience" className="cv-auto">
        <Container className="py-section">
          <div className="flex max-w-3xl flex-col gap-5">
            <h2 id="wl-audience" className="text-h2 text-foreground">
              {c.audience.title}
            </h2>
            <p className="max-w-[40rem] text-lede text-muted-foreground">{c.audience.lede}</p>
          </div>
          <ul className="mt-12 flex flex-col sm:mt-14">
            {c.audience.items.map((a, i) => (
              <li key={a.title} className="grid grid-cols-1 items-center gap-6 border-t border-border py-8 last:border-b sm:grid-cols-[10rem_minmax(0,1fr)] md:grid-cols-[12rem_minmax(0,1.2fr)_minmax(0,1fr)] md:gap-10">
                <div className="grid h-28 place-items-center rounded-2xl bg-white">
                  <AudienceArt i={i} />
                </div>
                <div>
                  <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-[-0.03em] text-foreground">{a.title}</h3>
                  <p className="mt-2 text-body text-muted-foreground">{a.body}</p>
                </div>
                <ul className="flex flex-wrap gap-2 sm:col-start-2 md:col-start-auto md:justify-end">
                  {a.detail.map((d) => (
                    <li key={d} className="rounded-full border border-border bg-white px-3 py-1 text-[13px] text-foreground">
                      {d}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Four steps, each card the console after that step */}
      <section data-tone="dark" aria-labelledby="wl-steps" className="cv-auto">
        <Container className="py-section">
          <div className="flex max-w-3xl flex-col gap-5">
            {c.steps.eyebrow ? <Eyebrow>{c.steps.eyebrow}</Eyebrow> : null}
            <h2 id="wl-steps" className="text-h2 text-white">
              {c.steps.title}
            </h2>
            <p className="max-w-[40rem] text-lede text-white/70">{c.steps.lede}</p>
          </div>
          <ol className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-[1.25rem] border border-white/12 bg-ink-800/50 p-4">
                <BuildCard stage={i} c={c.steps.console} />
                <p className="mt-5 px-1 font-mono text-[12px] text-brand-300">{`${i + 1} / ${c.steps.items.length}`}</p>
                <h3 className="mt-1 px-1 text-[1.25rem] font-bold text-white">{s.title}</h3>
                <p className="mt-1 px-1 pb-1 text-small text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ: centred */}
      {p.faq.length > 0 ? (
        <section data-tone="white" aria-labelledby="wl-faq" className="cv-auto">
          <Container className="py-section">
            <div className="mx-auto max-w-3xl">
              <h2 id="wl-faq" className="text-center text-h2 text-foreground">
                {c.faq.title}
              </h2>
              <p className="mx-auto mt-5 max-w-[34rem] text-center text-body text-muted-foreground">{c.faq.lede}</p>
              <FaqList items={p.faq} className="mt-12" />
            </div>
          </Container>
        </section>
      ) : null}

      {/* Waitlist */}
      <section id="waitlist" data-tone="tint" aria-labelledby="wl-waitlist" className="cv-auto scroll-mt-20">
        <Container className="grid grid-cols-1 items-center gap-10 py-section lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <h2 id="wl-waitlist" className="text-h2 text-foreground">
              {c.waitlist.title}
            </h2>
            <p className="mt-5 max-w-[30rem] text-lede text-muted-foreground">{c.waitlist.lede}</p>
          </div>
          <div data-tone="white" className="rounded-[1.25rem] bg-white p-6 sm:p-9">
            <LeadForm copy={forms.waitlist} product={p.name} />
          </div>
        </Container>
      </section>
    </>
  );
}
