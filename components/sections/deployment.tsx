import { Lock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { deploymentSection as copy } from "@/content/landing";
import { cn } from "@/lib/utils";

/**
 * Deployment (DESIGN-BRIEF §7.12): cloud, private cloud and on-premises as the three columns of one ruled
 * table. Each column opens with a small diagram of the same stack inside that option's boundary: dashed
 * when it is ours, solid with a lock when it is yours. Then the facts, row for row.
 */
export function Deployment() {
  if (copy.options.length === 0) return null;
  const titleId = `${copy.id}-title`;
  const labels = copy.options[0]!.facts.map((f) => f.label);

  return (
    <section id={copy.id} data-tone="light" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} title={copy.title} lede={copy.lede} layout="split" />

        <div className="mt-12 grid grid-cols-1 border-t border-foreground sm:mt-16 md:grid-cols-3">
          {copy.options.map((o, i) => (
            <article
              key={o.id}
              aria-labelledby={`deploy-${o.id}`}
              className={cn("flex flex-col border-b border-border py-8 md:border-b-0 md:px-6 md:py-10 lg:px-8", i === 0 ? "md:pl-0" : "md:border-l", i === copy.options.length - 1 && "md:pr-0")}
            >
              <h3 id={`deploy-${o.id}`} className="flex items-center gap-3 font-display text-[1.625rem] leading-tight font-semibold tracking-[-0.03em] text-foreground">
                <Icon name={o.icon} className="size-5 text-muted-foreground" />
                {o.name}
              </h3>

              {/* Where the stack sits */}
              <figure
                aria-label={`${copy.partsLabel}: ${copy.parts.join(", ")}, in ${o.boundary}`}
                className={cn(
                  "mt-6 rounded-card border p-4",
                  o.yours ? "border-foreground bg-card" : "border-dashed border-ash/70",
                )}
              >
                <figcaption className="flex items-center gap-1.5 font-mono text-[0.75rem] text-muted-foreground">
                  {o.yours ? <Lock aria-hidden className="size-3" /> : null}
                  {o.boundary}
                </figcaption>
                <ul aria-hidden className="mt-3 grid grid-cols-4 gap-1.5 md:grid-cols-2 lg:grid-cols-4">
                  {copy.parts.map((p) => (
                    <li
                      key={p}
                      className={cn(
                        "grid h-9 place-items-center rounded-[0.5rem] font-mono text-[0.6875rem] font-medium tracking-[0.06em]",
                        o.yours ? "bg-foreground text-background" : "bg-muted text-foreground",
                      )}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </figure>

              <dl className="mt-8 flex flex-col">
                {o.facts.map((f, j) => (
                  <div key={f.label} className={cn("flex flex-col gap-1 py-3.5", j > 0 && "border-t border-border")}>
                    <dt className="label-mono text-muted-foreground">{labels[j] ?? f.label}</dt>
                    <dd className="text-body text-foreground">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <CtaLink cta={copy.link} className="text-small font-medium" />
        </div>
      </Container>
    </section>
  );
}
