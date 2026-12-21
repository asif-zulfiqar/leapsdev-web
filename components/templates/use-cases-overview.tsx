import { lastExchange } from "@/components/home/call-excerpt";
import { PageHero } from "@/components/sections/page-hero";
import { ClosingCta } from "@/components/templates/service-page";
import { CtaLink } from "@/components/ui/cta-link";
import { PhotoCard } from "@/components/ui/photo-card";
import { Section } from "@/components/ui/section";
import { productsCopy } from "@/content/products";
import { servicesCopy } from "@/content/services";
import { useCases, useCasesCopy as copy } from "@/content/use-cases";
import { cn } from "@/lib/utils";

/**
 * /use-cases (REDESIGN-V2: image cards). The hero on the light field, then every use case as a photo card that
 * opens the end of its call on hover. Three columns; the first card is twice as wide and already open, so eight
 * cards close three full rows and the first shows what the others do.
 */
export function UseCasesOverview() {
  const [primary, secondary] = servicesCopy.closing.ctas;
  return (
    <>
      <PageHero
        id="use-cases-title"
        eyebrow={copy.index.eyebrow}
        title={copy.index.title}
        lede={copy.index.lede}
        actions={
          <>
            <CtaLink cta={primary} accent size="lg" className="w-full sm:w-auto" />
            <CtaLink cta={secondary} size="lg" className="w-full border-white/20 sm:w-auto dark:bg-ink/40" />
          </>
        }
      />

      <Section tone="linen" aria-label={copy.index.eyebrow}>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {useCases.map((u, i) => (
            <li key={u.slug} className={cn("min-h-[28rem] lg:h-[29rem]", i === 0 && "lg:col-span-2")}>
              <PhotoCard
                heading="h2"
                href={`/use-cases/${u.slug}`}
                photo={u.image}
                icon={u.icon}
                title={u.name}
                line={u.line}
                lines={lastExchange(u.sampleCall).slice(-2)}
                speakers={productsCopy.speakers}
                open={i === 0}
                sizes={i === 0 ? "(min-width: 1024px) 800px, (min-width: 640px) 50vw, 100vw" : undefined}
              />
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta />
    </>
  );
}
