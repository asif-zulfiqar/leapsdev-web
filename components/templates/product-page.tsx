import { Info } from "lucide-react";
import type { ReactNode } from "react";
import { ProductSectionView } from "@/components/products/sections";
import { ServiceVisual } from "@/components/services/service-visual";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { numbered } from "@/components/ui/eyebrow";
import { FaqList } from "@/components/ui/faq-list";
import { LeadForm } from "@/components/ui/lead-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { TwoPart } from "@/components/ui/two-part";
import { forms } from "@/content/forms";
import { productsCopy as copy } from "@/content/products";
import type { Product } from "@/content/types";

const fill = (text: string, name: string) => text.replaceAll("{name}", name);
type Tone = "paper" | "dark";

/**
 * /products/[slug]. The hero, then the product's own sections in order (content: product.sections),
 * then the FAQ and the close: the waitlist form (coming soon) or the early-access band (private beta).
 * Sections alternate light and dark and are numbered; each kind has its own visual device.
 * Coming-soon pages say plainly that they describe a plan: no dashboards, metrics or customers.
 */
export function ProductPage({ product: p }: { product: Product }) {
  const soon = p.status === "coming-soon";
  const tone = (i: number): Tone => (i % 2 === 0 ? "paper" : "dark");
  const faqIndex = p.sections.length;

  return (
    <>
      {/* Hero */}
      <section data-tone="dark" aria-labelledby="product-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:75%_35%]" />
        <Container className="grid grid-cols-1 items-center gap-12 pt-32 pb-16 sm:pt-36 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pt-40 lg:pb-24">
          <div>
            <Breadcrumb
              items={[
                { label: copy.breadcrumb, href: "/#products" },
                { label: p.name, href: `/products/${p.slug}` },
              ]}
            />
            <p className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-display text-[1.35rem] font-bold tracking-[-0.02em] text-brand-300">{p.name}</span>
              <StatusBadge status={copy.statusLabel[p.status]} className="px-2.5 py-1 text-[12px]" />
            </p>
            <h1 id="product-title" className="mt-4 text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.98] font-bold tracking-[-0.04em] text-foreground">
              <TwoPart text={p.headline} />
            </h1>
            <p className="mt-6 max-w-[36rem] text-lede text-muted-foreground">{p.summary}</p>
            {soon ? (
              <p className="mt-6 flex max-w-[36rem] items-start gap-3 rounded-xl border border-dashed border-white/20 px-4 py-3 text-small text-muted-foreground">
                <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-300" />
                {fill(copy.plannedNote, p.name)}
              </p>
            ) : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              {(soon ? copy.comingSoonCtas : p.ctas).map((cta, i) => (
                <CtaLink
                  key={cta.label}
                  cta={cta}
                  size="lg"
                  className={
                    cta.variant === "link"
                      ? "text-small font-semibold"
                      : i === 0 && soon
                        ? "w-full rounded-full sm:w-auto"
                        : "w-full rounded-full border-white/15 bg-white/5 sm:w-auto"
                  }
                />
              ))}
            </div>
          </div>

          {soon ? (
            p.visual ? <ServiceVisual visual={p.visual} className="mx-auto max-w-[30rem] lg:max-w-[34rem]" /> : null
          ) : (
            <div
              id="early-access"
              className="scroll-mt-28 rounded-[1.5rem] border border-white/12 bg-ink-950/75 p-6 shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--color-brand-600)_45%,transparent)] backdrop-blur-xl sm:p-8"
            >
              <h2 className="font-display text-h3 text-foreground">{copy.earlyAccess.title}</h2>
              <p className="mt-2 text-small text-muted-foreground">{copy.earlyAccess.body}</p>
              <LeadForm copy={forms.earlyAccess} product={p.name} className="mt-6" />
            </div>
          )}
        </Container>
      </section>

      {/* The product's own sections */}
      {p.sections.map((s, i) => (
        <Band key={`${s.kind}-${i}`} tone={tone(i)} id={`product-s${i + 1}`}>
          <ProductSectionView section={s} n={i + 1} id={`product-s${i + 1}-title`} product={p} />
        </Band>
      ))}

      {/* FAQ */}
      {p.faq.length > 0 ? (
        <Band tone={tone(faqIndex)} id="product-faq">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <SectionHeading id="product-faq-title" eyebrow={numbered(faqIndex + 1, copy.faq.eyebrow)} title={copy.faq.title} lede={copy.faq.lede} />
            <FaqList items={p.faq} />
          </div>
        </Band>
      ) : null}

      {/* Close */}
      {soon ? <Waitlist product={p} n={faqIndex + 2} tone={tone(faqIndex + 1)} /> : <BetaClosing product={p} />}
    </>
  );
}

function Band({ tone, id, children }: { tone: Tone; id: string; children: ReactNode }) {
  return (
    <section data-tone={tone} aria-labelledby={`${id}-title`} className="cv-auto relative isolate overflow-hidden">
      {tone === "dark" ? <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:85%_20%]" /> : null}
      <Container className="py-section">{children}</Container>
    </section>
  );
}

/** Coming soon: the waitlist form, with the product's name sent in the subject. */
function Waitlist({ product: p, n, tone }: { product: Product; n: number; tone: Tone }) {
  return (
    <section id="waitlist" data-tone={tone} aria-labelledby="waitlist-title" className="cv-auto relative isolate scroll-mt-20 overflow-hidden">
      {tone === "dark" ? <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:20%_60%]" /> : null}
      <Container className="grid grid-cols-1 items-start gap-10 py-section lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <SectionHeading id="waitlist-title" eyebrow={numbered(n, copy.waitlist.eyebrow)} title={copy.waitlist.title} lede={copy.waitlist.lede} />
        <div data-tone="white" className="rounded-[1.5rem] border border-border bg-white p-6 shadow-[0_30px_80px_-40px_color-mix(in_oklab,var(--color-ink-950)_35%,transparent)] sm:p-9">
          <h3 className="font-display text-h3 text-foreground">
            {copy.waitlistTitle}: {p.name}
          </h3>
          <LeadForm copy={forms.waitlist} product={p.name} className="mt-6" />
        </div>
      </Container>
    </section>
  );
}

/** Private beta: teal band with early access and the demo. */
function BetaClosing({ product: p }: { product: Product }) {
  return (
    <section aria-labelledby="product-closing" className="cv-auto relative bg-brand-600 text-ink-950">
      <Container className="flex flex-col items-start gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <h2 id="product-closing" className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-bold tracking-[-0.035em]">
            <TwoPart text={fill(copy.betaClosing.title, p.name)} payoffClassName="text-ink-950/60" />
          </h2>
          <p className="mt-4 max-w-prose text-lede text-ink-950/80">{fill(copy.betaClosing.body, p.name)}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <CtaLink
            cta={{ label: copy.earlyAccess.title, href: "#early-access", variant: "primary" }}
            size="lg"
            className="w-full rounded-full bg-ink-950 text-white hover:bg-ink-800 sm:w-auto"
          />
          {p.ctas
            .filter((c) => c.variant !== "link")
            .map((cta) => (
              <CtaLink key={cta.label} cta={cta} size="lg" className="w-full rounded-full border-ink-950/30 bg-transparent text-ink-950 hover:bg-ink-950/10 sm:w-auto" />
            ))}
        </div>
      </Container>
    </section>
  );
}
