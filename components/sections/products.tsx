import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ProductVisual } from "@/components/mockups/product-visuals";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { StatusBadge } from "@/components/ui/status-badge";
import { home } from "@/content/home";
import { products, productsCopy } from "@/content/products";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

const copy = home.products;

/** Products bento: Opsode is the wide feature cell, the four coming-soon products sit below in pairs. */
export function Products() {
  if (products.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:80%_35%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:gap-5">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} feature={i === 0} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProductCard({ product: p, feature }: { product: Product; feature: boolean }) {
  const waitlist = p.status === "coming-soon";
  return (
    <article
      id={`product-${p.slug}`}
      aria-labelledby={`product-${p.slug}-title`}
      className={cn("relative min-w-0 rounded-frame", feature && "md:col-span-2")}
    >
      <MagicCard className="glass-surface h-full rounded-frame" gradientSize={340}>
        <div
          className={cn(
            "flex h-full flex-col gap-7 p-5 sm:p-7",
            feature && "lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12 lg:p-10",
          )}
        >
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-control border border-brand-600/40 bg-brand-600/15 text-brand-300 shadow-[0_0_32px_-12px_var(--color-brand-600)]">
                <Icon name={p.icon} className="size-5" />
              </span>
              <h3 id={`product-${p.slug}-title`} className={cn("text-foreground", feature ? "text-h3 lg:text-[1.75rem]" : "text-h3")}>
                {p.name}
              </h3>
              <StatusBadge status={productsCopy.statusLabel[p.status]} />
            </div>
            <p className={cn("mt-4 max-w-[52ch] text-muted-foreground", feature ? "text-body lg:text-lede" : "text-small")}>
              {feature ? p.summary : p.line}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {p.ctas.map((cta) => (
                <CtaLink
                  key={cta.label}
                  cta={cta}
                  className={cn("rounded-full", cta.variant === "secondary" && "border-white/15 bg-white/5")}
                />
              ))}
              {waitlist ? (
                <SmartLink
                  href={`/products/${p.slug}`}
                  className="inline-flex items-center gap-1.5 text-small font-semibold text-link hover:underline"
                >
                  {productsCopy.waitlistTitle}
                  <ArrowRight aria-hidden className="size-4" />
                </SmartLink>
              ) : (
                <SmartLink
                  href={`/products/${p.slug}`}
                  className="inline-flex items-center gap-1.5 self-center px-2 text-small font-semibold text-link hover:underline"
                >
                  {productsCopy.viewLabel}
                  <ArrowRight aria-hidden className="size-4" />
                </SmartLink>
              )}
            </div>
          </div>

          <div className={cn("rounded-control border border-white/[0.07] bg-ink-950/40", !feature && "mt-auto", p.screenshot ? "p-1.5" : "p-4 sm:p-5")}>
            {p.screenshot ? (
              <Image
                src={p.screenshot.src}
                alt={p.screenshot.alt}
                width={p.screenshot.width}
                height={p.screenshot.height}
                className="h-auto w-full rounded-[0.6rem]"
              />
            ) : (
              <ProductVisual mockup={p.mockup} />
            )}
          </div>
        </div>
      </MagicCard>
      {feature ? <BorderBeam size={240} duration={11} borderWidth={1.5} /> : null}
    </article>
  );
}
