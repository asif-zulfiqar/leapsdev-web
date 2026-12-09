import { ArrowRight } from "lucide-react";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { CtaLink } from "@/components/ui/cta-link";
import { ProductStatus } from "@/components/ui/product-status";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { products, productsCopy } from "@/content/products";

const copy = home.products;

/** Opsode as the lead (copy + its browser frame), then the coming-soon products in hairline columns. */
export function ProductsOverview() {
  const [lead, ...next] = products;
  if (!lead) return null;
  const titleId = `${copy.id}-title`;

  return (
    <Section id={copy.id} labelledBy={titleId}>
      <SectionHeading id={titleId} title={copy.title} lede={copy.lede} split />

      <Reveal className="mt-16 grid grid-cols-1 gap-12 sm:mt-20 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-5">
          <ProductStatus status={lead.status} />
          <h3 className="mt-4 text-[2.5rem] leading-none font-bold tracking-[-0.03em] text-foreground">{lead.name}</h3>
          <p className="mt-5 max-w-[34rem] text-lede text-muted-foreground">{lead.summary}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {lead.ctas.map((cta) => (
              <CtaLink key={cta.label} cta={cta} className="w-full sm:w-auto" />
            ))}
          </div>
        </div>
        <BrowserFrame label={lead.frameLabel ?? lead.name} screenshot={lead.screenshot} className="lg:col-span-7" />
      </Reveal>

      {next.length > 0 ? (
        <div className="mt-20 sm:mt-24">
          <h3 className="text-small font-medium text-muted-foreground">{copy.comingSoonTitle}</h3>
          <ul className="mt-5 grid grid-cols-1 border-b border-border md:grid-cols-2 md:border-r lg:grid-cols-4">
            {next.map((p) => (
              <li
                key={p.slug}
                className="border-t border-border md:border-l"
              >
                <SmartLink href={`/products/${p.slug}`} className="group flex h-full flex-col gap-3 py-7 transition-colors hover:bg-white/[0.03] md:px-6">
                  <span className="font-display text-h3 text-foreground">{p.name}</span>
                  <span className="text-small text-muted-foreground">{p.line}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-small text-foreground group-hover:text-link">
                    {productsCopy.waitlistTitle}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
