import { Check, PhoneIncoming, PhoneOutgoing } from "lucide-react";
import { CallPlayer } from "@/components/products/opsode/call-player";
import { OpsodeBento } from "@/components/products/opsode/bento";
import { OpsodePricing } from "@/components/products/opsode/pricing";
import { OpsodeSteps } from "@/components/products/opsode/steps";
import { TiltFrame } from "@/components/products/opsode/tilt-frame";
import { Workspace } from "@/components/products/opsode/workspace";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FaqJsonLd } from "@/components/ui/faq-list";
import { LeadForm } from "@/components/ui/lead-form";
import { StatusBadge } from "@/components/ui/status-badge";
import { TwoPart } from "@/components/ui/two-part";
import { forms } from "@/content/forms";
import { opsodePage as c } from "@/content/product-pages/opsode";
import { productsCopy } from "@/content/products";
import type { Cta, Product } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * /products/opsode: the "platform" page (docs/PRODUCT-DESIGN.md). A centred hero over the full-width
 * workspace, a teal band with the keys you bring, sample calls that play, the platform bento, four
 * steps, use cases, pricing with a calculator, enterprise, a two-column FAQ and the early-access close.
 */
export function OpsodePage({ product: p }: { product: Product }) {
  const early: Cta = { label: productsCopy.earlyAccess.title, href: "#early-access", variant: "primary" };
  const demo = p.ctas.find((x) => x.variant === "secondary");

  return (
    <>
      {/* Hero: centred, the workspace under it on a teal floor */}
      <section data-tone="dark" aria-labelledby="product-title" className="relative isolate overflow-hidden">
        <Container className="flex flex-col items-center pt-32 text-center sm:pt-36 lg:pt-40">
          <Breadcrumb
            items={[
              { label: productsCopy.breadcrumb, href: "/#products" },
              { label: p.name, href: `/products/${p.slug}` },
            ]}
          />
          <p className="mt-8 flex items-center gap-3">
            <span className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-white">{p.name}</span>
            <StatusBadge status={productsCopy.statusLabel[p.status]} className="px-2.5 py-1 text-[12px]" />
          </p>
          <h1 id="product-title" className="mt-5 max-w-[17ch] text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.96] font-bold tracking-[-0.045em] text-white">
            <TwoPart text={p.headline} />
          </h1>
          <p className="mt-6 max-w-[40rem] text-lede text-white/70">{p.summary}</p>
          <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            <CtaLink cta={early} size="lg" className="w-full rounded-full sm:w-auto" />
            {demo ? <CtaLink cta={demo} size="lg" className="w-full rounded-full border-white/15 bg-white/5 sm:w-auto" /> : null}
          </div>
          <p className="mt-4 text-[13px] text-white/50">{c.hero.reassurance}</p>
        </Container>

        <div className="relative mt-14 sm:mt-16">
          <div aria-hidden className="absolute inset-x-0 top-[42%] bottom-0 -z-10 bg-brand-700" />
          <div className="mx-auto max-w-[75rem] px-3 sm:px-5 md:px-8">
            <TiltFrame>
              <Workspace w={c.hero.workspace} />
            </TiltFrame>
          </div>
          {/* Keys you bring: provider types, never vendor logos */}
          <Container className="flex flex-col items-center gap-4 py-10 sm:flex-row sm:justify-center sm:gap-6 sm:py-12">
            <p className="text-small font-semibold text-white">{c.keys.label}</p>
            <ul className="flex flex-wrap justify-center gap-2">
              {c.keys.items.map((k) => (
                <li key={k} className="rounded-full border border-white/35 px-3.5 py-1.5 text-[13px] font-medium text-white">
                  {k}
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </section>

      {/* Hear it: three sample calls */}
      <section data-tone="dark" aria-labelledby="opsode-hear" className="cv-auto relative">
        <Container className="py-section">
          <Head id="opsode-hear" eyebrow={c.hear.eyebrow} title={c.hear.title} lede={c.hear.lede} />
          <CallPlayer copy={c.hear} label={productsCopy.sampleLabel} speakers={productsCopy.speakers} />
        </Container>
      </section>

      {/* Platform bento */}
      <section data-tone="paper" aria-labelledby="opsode-platform" className="cv-auto relative">
        <Container className="py-section">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Head id="opsode-platform" eyebrow={c.bento.eyebrow} title={c.bento.title} lede={c.bento.lede} />
            <p className="shrink-0 text-[13px] text-muted-foreground">{c.bento.note}</p>
          </div>
          <OpsodeBento b={c.bento} />
        </Container>
      </section>

      {/* Four steps */}
      <section data-tone="dark" aria-labelledby="opsode-steps" className="cv-auto relative">
        <Container className="py-section">
          <Head id="opsode-steps" title={c.steps.title} lede={c.steps.lede} />
          <OpsodeSteps s={c.steps} />
        </Container>
      </section>

      {/* Use cases on a light band */}
      <section data-tone="tint" aria-labelledby="opsode-uses" className="cv-auto relative">
        <Container className="py-20 sm:py-24">
          <Head id="opsode-uses" title={c.useCases.title} lede={c.useCases.lede} align="center" />
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {c.useCases.items.map((u) => {
              const out = u.direction === "Outbound";
              const Dir = out ? PhoneOutgoing : PhoneIncoming;
              return (
                <li key={u.title} className="flex flex-col rounded-[1.25rem] bg-white p-6 sm:p-7">
                  <span className="flex items-center gap-2 text-[12px] font-medium text-brand-700">
                    <Dir aria-hidden className="size-3.5" />
                    {u.direction}
                  </span>
                  <h3 className="mt-8 text-[1.625rem] leading-tight font-bold tracking-[-0.025em] text-foreground sm:mt-10">{u.title}</h3>
                  <p className="mt-2 text-small text-muted-foreground">{u.scenario}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Pricing: the one other two-tone heading on this page */}
      <section data-tone="dark" aria-labelledby="opsode-pricing" className="cv-auto relative">
        <Container className="py-section">
          <div className="flex max-w-4xl flex-col gap-5">
            {c.pricing.eyebrow ? <Eyebrow>{c.pricing.eyebrow}</Eyebrow> : null}
            <h2 id="opsode-pricing" className="text-h2 text-white">
              <TwoPart text={c.pricing.title} payoffClassName="text-white/45" />
            </h2>
            <p className="max-w-[40rem] text-lede text-white/70">{c.pricing.lede}</p>
          </div>
          <OpsodePricing p={c.pricing} />
          <p className="mt-6 text-[13px] text-white/50">{c.pricing.note}</p>
        </Container>
      </section>

      {/* Enterprise: split */}
      <section data-tone="paper" aria-labelledby="opsode-enterprise" className="cv-auto relative">
        <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="flex flex-col items-start gap-6">
            <Head id="opsode-enterprise" eyebrow={c.enterprise.eyebrow} title={c.enterprise.title} lede={c.enterprise.lede} />
            <CtaLink cta={c.enterprise.cta} className="px-0 text-small font-semibold" />
          </div>
          <ul className="flex flex-col border-t border-border">
            {c.enterprise.items.map((item) => (
              <li key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 border-b border-border py-5">
                <span className="mt-0.5 grid size-6 place-items-center rounded-full bg-brand-700 text-white">
                  <Check aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                <span>
                  <span className="block font-display text-[1.125rem] font-bold text-foreground">{item.title}</span>
                  <span className="mt-1 block text-small text-muted-foreground">{item.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ: two columns, every answer open */}
      {p.faq.length > 0 ? (
        <section data-tone="dark" aria-labelledby="opsode-faq" className="cv-auto relative">
          <FaqJsonLd items={p.faq} />
          <Container className="py-section">
            <Head id="opsode-faq" title={c.faq.title} lede={c.faq.lede} />
            <dl className="mt-12 grid grid-cols-1 gap-x-16 sm:mt-14 md:grid-cols-2">
              {p.faq.map((f) => (
                <div key={f.q} className="border-t border-white/12 py-6">
                  <dt className="font-display text-[1.1875rem] leading-snug font-bold text-white">{f.q}</dt>
                  <dd className="mt-2 text-body text-white/65">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      ) : null}

      {/* Close: a big centred line, both buttons, and the early-access form */}
      <section aria-labelledby="opsode-close" className="cv-auto relative bg-brand-600 text-ink-950">
        <Container className="flex flex-col items-center py-20 text-center sm:py-28">
          <h2 id="opsode-close" className="max-w-[16ch] text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em]">
            {c.closing.title}
          </h2>
          <p className="mt-5 max-w-prose text-lede text-ink-950/75">{c.closing.lede}</p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <CtaLink cta={early} size="lg" className="w-full rounded-full bg-ink-950 text-white hover:bg-ink-800 sm:w-auto" />
            {demo ? <CtaLink cta={demo} size="lg" className="w-full rounded-full border-ink-950/30 bg-transparent text-ink-950 hover:bg-ink-950/10 sm:w-auto" /> : null}
          </div>
          <div id="early-access" data-tone="white" className="mt-14 w-full max-w-2xl scroll-mt-28 rounded-[1.5rem] bg-white p-6 text-left sm:mt-16 sm:p-9">
            <h3 className="font-display text-h3 text-foreground">{c.closing.form.title}</h3>
            <p className="mt-2 text-small text-muted-foreground">{c.closing.form.body}</p>
            <LeadForm copy={forms.earlyAccess} product={p.name} className="mt-6" />
          </div>
        </Container>
      </section>
    </>
  );
}

/** A one-colour section heading (this page keeps the two-tone style for the hero and pricing only). */
function Head({ id, eyebrow, title, lede, align = "left" }: { id: string; eyebrow?: string; title: string; lede?: string; align?: "left" | "center" }) {
  return (
    <div className={cn("flex max-w-3xl flex-col gap-5", align === "center" && "mx-auto items-center text-center")}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="text-h2 text-foreground">
        {title}
      </h2>
      {lede ? <p className="max-w-[40rem] text-lede text-muted-foreground">{lede}</p> : null}
    </div>
  );
}
