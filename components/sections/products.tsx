import Image from "next/image";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { productsSection as copy } from "@/content/landing";
import { productBySlug, products, productsCopy } from "@/content/products";
import { cn } from "@/lib/utils";

/**
 * Products (REDESIGN-V2: bento). Three columns on a six-track grid: Opsode takes two columns and two rows,
 * two coming-soon products stack beside it and the last two share the row below, so the grid closes without
 * a hole. Dark section: the cobalt card is the one light source, the coming-soon cards stay carbon around it.
 */
export function Products() {
  const live = productBySlug(copy.live.slug);
  const soon = products.filter((p) => p.status === "coming-soon");
  if (!live) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} title={copy.title} lede={copy.lede} />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-6 sm:max-lg:grid-rows-[38rem] lg:grid-rows-[19rem_19rem_auto]">
          {/* The live product */}
          <article
            data-tone="dark"
            aria-labelledby="product-live-name"
            className="relative isolate flex flex-col overflow-hidden rounded-card sm:col-span-2 lg:col-span-4 lg:row-span-2"
          >
            {/* Oversized and pulled up, so the glow breaks above the screen and not behind it */}
            <AtmosphereBg
              image="aura-dawn"
              fade="none"
              className="inset-auto -top-[55%] -left-[35%] h-[160%] w-[170%]"
              sizes="(min-width: 1024px) 1360px, 200vw"
            />
            <div className="flex flex-col gap-6 p-6 sm:p-10 sm:pb-0">
              <div className="flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 id="product-live-name" className="text-[3rem] leading-none tracking-[-0.035em] text-foreground sm:text-[3.5rem]">
                  {live.name}
                </h3>
                <p className="font-display text-h3 text-foreground tabular-nums">{copy.live.price}</p>
              </div>
              <p className="text-body text-foreground/80">{live.line}</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <CtaLink cta={copy.live.primary} className="max-sm:px-3.5" />
                <CtaLink cta={copy.live.secondary} className="border-white/20 max-sm:px-3.5 dark:bg-ink/35 dark:hover:bg-ink/55" />
              </div>
            </div>

            {/* The composed shot, enlarged so the UI reads, and cropped out of its own backdrop so it sits on the
                card's: the builder starts 19.45% in and 7.18% (of the width) down. Runs off the right and bottom. */}
            <div className="mt-9 min-h-0 flex-1 pl-6 [--shot:330%] max-sm:h-80 max-sm:flex-none sm:pl-10 sm:[--shot:172%] md:max-lg:[--shot:153%] xl:[--shot:153%]">
              <div className="h-full overflow-hidden rounded-tl-shot border-t border-l border-white/15 shadow-shot">
                <Image
                  src={copy.live.shot.src}
                  alt={copy.live.shot.alt}
                  width={copy.live.shot.width}
                  height={copy.live.shot.height}
                  sizes="(min-width: 1024px) 1210px, 320vw"
                  loading="lazy"
                  className="mt-[calc(var(--shot)*-0.0718)] ml-[calc(var(--shot)*-0.1945)] h-auto w-(--shot) max-w-none"
                />
              </div>
            </div>
          </article>

          {/* Coming next */}
          {soon.map((p, i) => (
            <SmartLink
              key={p.slug}
              href={`/products/${p.slug}`}
              className={cn(
                "group relative isolate flex min-h-52 flex-col justify-between gap-10 overflow-hidden rounded-card border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/25 sm:p-7",
                i < 2 ? "lg:col-span-2" : "lg:col-span-3",
              )}
            >
              {i % 3 === 0 ? <AtmosphereBg image="aura-ink" fade="none" sizes="(min-width: 1024px) 600px, 100vw" /> : null}
              <span className="flex items-center justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-control bg-foreground/9 text-foreground transition-colors duration-200 group-hover:bg-foreground group-hover:text-background">
                  <Icon name={p.icon} className="size-5" />
                </span>
                <span className="text-small text-muted-foreground">{productsCopy.statusLabel[p.status]}</span>
              </span>
              <span className="flex flex-col gap-2">
                <h3 className="text-h3 text-foreground">{p.name}</h3>
                <span className="max-w-[40ch] text-[0.9375rem] leading-normal text-muted-foreground">{p.line}</span>
              </span>
            </SmartLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
