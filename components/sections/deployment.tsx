import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { deploymentSection as copy } from "@/content/landing";
import { cn } from "@/lib/utils";

/**
 * Deployment (REDESIGN-V2): cloud, private cloud and on-premises as three tall cards that overlap a
 * full-width photo band. Each card draws the same four layers inside a boundary, dashed when it is ours and
 * solid when it is yours, with the place written on the boundary line. Dark section over the quiet ink aura.
 */
export function Deployment() {
  if (copy.options.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate border-b border-graphite py-section">
      <AtmosphereBg image="aura-ink" className="opacity-60" />
      <Container>
        <SectionHeading id={titleId} title={copy.title} lede={copy.lede} layout="split" />
      </Container>

      {/* Masked, not overlaid, so it dissolves into the aura without a seam */}
      <Photo image={copy.photo} sizes="100vw" className="mt-10 h-44 w-full mask-b-from-25% mask-b-to-100% object-[50%_38%] sm:mt-16 lg:h-80" />

      <Container className="relative -mt-16 lg:-mt-40">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {copy.options.map((o) => (
            <article
              key={o.id}
              aria-labelledby={`deploy-${o.id}`}
              className="grid grid-cols-1 content-start gap-8 rounded-card border border-graphite bg-carbon p-6 sm:max-lg:grid-cols-2 sm:max-lg:gap-x-10 sm:p-8 lg:max-xl:p-6"
            >
              <h3 id={`deploy-${o.id}`} className="text-h3 text-foreground sm:max-lg:col-span-2">
                {o.name}
              </h3>

              <figure
                aria-label={`${copy.partsLabel}: ${copy.parts.join(", ")}, in ${o.boundary}`}
                className={cn("relative rounded-card border px-5 pt-9 pb-5", o.yours ? "border-foreground" : "border-dashed border-foreground/60")}
              >
                <figcaption className="absolute -top-2.5 left-5 bg-carbon px-2 text-small leading-5 text-foreground">{o.boundary}</figcaption>
                <ul aria-hidden className="grid grid-cols-2 gap-2.5">
                  {copy.parts.map((p) => (
                    <li key={p} className="grid h-14 place-items-center rounded-control bg-foreground/9 text-small font-medium text-foreground">
                      {p}
                    </li>
                  ))}
                </ul>
              </figure>

              <dl className="flex flex-col">
                {o.facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-4 border-t border-foreground/12 py-3.5 last:pb-0">
                    <dt className="shrink-0 text-small text-muted-foreground">{f.label}</dt>
                    <dd className="text-right text-[0.9375rem] text-foreground">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        {/* Under the on-premises card, in line with its text */}
        <div className="mt-8 lg:grid lg:grid-cols-3 lg:gap-4">
          <CtaLink cta={copy.link} className="w-fit text-small font-medium lg:col-start-3 lg:ml-6 xl:ml-8" />
        </div>
      </Container>
    </section>
  );
}
