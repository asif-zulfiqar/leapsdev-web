import { ArrowRight, Check } from "lucide-react";
import { ProductFrame } from "@/components/products/product-frame";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { productBySlug, productsCopy } from "@/content/products";

const copy = home.products;

/**
 * The light section: Opsode, big, with its capabilities and a tilted browser frame. The frame shows
 * public/images/opsode.png once it exists, the agent-builder UI until then (the page's only product mockup).
 */
export function Opsode() {
  const p = productBySlug("opsode");
  if (!p) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="paper" aria-labelledby={titleId} className="cv-auto relative isolate overflow-hidden">
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <div className="mt-14 grid grid-cols-1 items-center gap-14 sm:mt-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-3">
              <h3 id="product-opsode" className="text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-bold tracking-[-0.035em] text-foreground">
                {p.name}
              </h3>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-600/35 bg-brand-50 px-2.5 py-1 text-mock font-semibold text-brand-700">
                <span aria-hidden className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full rounded-full bg-brand-600 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-brand-600" />
                </span>
                {productsCopy.statusLabel[p.status]}
              </span>
            </div>
            <p className="mt-6 max-w-[34rem] text-lede text-muted-foreground">{p.summary}</p>

            <p className="mt-9 font-mono text-eyebrow tracking-[0.14em] text-muted-foreground uppercase">{copy.capabilitiesLabel}</p>
            <ul className="mt-4 flex w-full flex-col border-t border-border">
              {(p.capabilities ?? []).map((c) => (
                <li key={c.title} className="flex items-start gap-3.5 border-b border-border py-4">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  <span>
                    <span className="block font-display text-body font-semibold text-foreground">{c.title}</span>
                    <span className="mt-0.5 block text-small text-muted-foreground">{c.body}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <CtaLink
                cta={{ label: productsCopy.earlyAccess.title, href: `/products/${p.slug}#early-access`, variant: "primary" }}
                size="lg"
                className="w-full rounded-full sm:w-auto"
              />
              {p.ctas
                .filter((cta) => cta.variant !== "link")
                .map((cta) => (
                  <CtaLink key={cta.label} cta={cta} size="lg" className="w-full rounded-full sm:w-auto" />
                ))}
              <SmartLink
                href={`/products/${p.slug}`}
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-small font-semibold whitespace-nowrap text-link hover:underline"
              >
                {productsCopy.viewLabel}
                <ArrowRight aria-hidden className="size-4" />
              </SmartLink>
            </div>
          </div>

          {/* Tilted browser frame (dark app window on the light page) */}
          <ProductFrame product={p} />
        </div>
      </Container>
    </section>
  );
}
