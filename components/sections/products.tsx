import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { productsSection as copy } from "@/content/landing";
import { productBySlug, products, productsCopy } from "@/content/products";

/**
 * Products (DESIGN-BRIEF §7.10): Opsode, the live one, as the large ink card with its price; the products
 * coming soon as a ruled list beside it. Light section with one dark object. The live chip is the cobalt.
 */
export function Products() {
  const live = productBySlug(copy.live.slug);
  const soon = products.filter((p) => p.status === "coming-soon");
  if (!live) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="light" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} title={copy.title} lede={copy.lede} />

        <div className="mt-12 grid grid-cols-1 gap-12 sm:mt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 xl:gap-20">
          {/* The live product */}
          <article
            data-tone="dark"
            aria-labelledby="product-live-name"
            className="relative isolate flex min-h-[34rem] flex-col overflow-hidden rounded-frame bg-ink p-6 shadow-frame sm:p-10"
          >
            <div aria-hidden className="pointer-events-none absolute -top-[18%] -right-[22%] -z-10 aspect-square w-[85%] opacity-80 mix-blend-screen sm:-right-[12%] sm:w-[68%]">
              <Image src="/images/brand/voice-orb.webp" alt="" fill sizes="(min-width: 1024px) 28rem, 70vw" className="object-contain" />
            </div>

            <Chip variant="solid" live className="w-fit">
              {productsCopy.statusLabel[live.status]}
            </Chip>

            <div className="mt-auto pt-40 sm:pt-48">
              <h3 id="product-live-name" className="font-display text-[clamp(3rem,6vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.045em] text-foreground">
                {live.name}
              </h3>
              <p className="mt-4 max-w-[34ch] text-lede text-muted-foreground">{live.line}</p>

              {live.capabilities && live.capabilities.length > 0 ? (
                <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {live.capabilities.map((c) => (
                    <li key={c.title} className="flex items-center gap-2.5 text-small text-foreground">
                      <Check aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                      {c.title}
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-10 flex flex-col gap-6 border-t border-graphite pt-6 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-start xl:flex-row xl:items-end">
                <p className="flex flex-col gap-2">
                  <span className="font-display text-[2.75rem] leading-none font-medium tracking-[-0.04em] text-foreground tabular-nums">
                    {copy.live.price}
                  </span>
                  <span className="text-[0.8125rem] whitespace-nowrap text-muted-foreground">
                    {copy.live.unit}, {copy.live.plan}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:flex-nowrap">
                  <CtaLink cta={copy.live.primary} />
                  <CtaLink cta={copy.live.secondary} className="text-small" />
                </div>
              </div>
            </div>
          </article>

          {/* Coming next */}
          {soon.length > 0 ? (
            <div className="flex flex-col">
              <Eyebrow as="h3">{copy.soonLabel}</Eyebrow>
              <ul className="mt-5 border-t border-border">
                {soon.map((p) => (
                  <li key={p.slug} className="border-b border-border">
                    <SmartLink
                      href={`/products/${p.slug}`}
                      className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-start gap-x-4 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:py-7"
                    >
                      <span className="grid size-10 place-items-center rounded-control border border-border bg-card text-foreground transition-colors duration-200 group-hover:bg-foreground group-hover:text-background">
                        <Icon name={p.icon} className="size-[1.125rem]" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-1.5">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <span className="font-display text-[1.375rem] leading-tight font-medium tracking-[-0.025em] text-foreground">{p.name}</span>
                          <Chip size="sm">{productsCopy.statusLabel[p.status]}</Chip>
                        </span>
                        <span className="max-w-[44ch] text-small text-muted-foreground">{p.line}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-1 size-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
