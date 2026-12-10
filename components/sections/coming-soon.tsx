import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { products, productsCopy } from "@/content/products";

const copy = home.comingSoon;

/** The coming-soon products as a clean numbered list (02–05, after Opsode): no cards, no mockups. */
export function ComingSoon() {
  const items = products.map((p, i) => ({ p, n: i + 1 })).filter(({ p }) => p.status === "coming-soon");
  if (items.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <ol className="mt-12 border-b border-white/10 sm:mt-16">
          {items.map(({ p, n }) => (
            <li key={p.slug} className="border-t border-white/10">
              <SmartLink
                href={`/products/${p.slug}`}
                className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-3 py-8 transition-colors hover:bg-white/[0.02] sm:gap-x-8 md:grid-cols-[5rem_3.5rem_minmax(0,1fr)_auto] md:py-10"
              >
                <span className="font-mono text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-medium text-muted-foreground/60 transition-colors group-hover:text-brand-300">
                  {String(n).padStart(2, "0")}
                </span>
                <span className="hidden text-brand-300 md:block">
                  <Icon name={p.icon} className="size-10" />
                </span>
                <span className="col-span-2 flex flex-col gap-1.5 md:col-span-1">
                  <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-tight font-semibold tracking-[-0.02em] text-foreground">
                      {p.name}
                    </span>
                    <span className="font-mono text-mock text-muted-foreground uppercase">{productsCopy.statusLabel[p.status]}</span>
                  </span>
                  <span className="max-w-[52ch] text-body text-muted-foreground">{p.line}</span>
                </span>
                <span className="col-span-2 inline-flex items-center gap-2 text-small font-semibold text-link md:col-span-1">
                  {productsCopy.waitlistTitle}
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </SmartLink>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
