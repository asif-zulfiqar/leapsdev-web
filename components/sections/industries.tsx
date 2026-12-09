import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { industries } from "@/content/industries";

const copy = home.industries;

/** Compact cards: icon, industry, one concrete use case, a link to its page. */
export function Industries() {
  if (industries.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:50%_70%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <li key={ind.slug} className="rounded-card">
              <MagicCard className="glass-surface h-full rounded-card" gradientSize={220}>
                <SmartLink href={`/industries/${ind.slug}`} className="group flex h-full items-start gap-4 p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                    <Icon name={ind.icon} className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-display text-body font-semibold text-foreground">{ind.name}</span>
                    <span className="mt-1 text-small text-muted-foreground">{ind.line}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-mock font-semibold text-link">
                      {copy.viewLabel}
                      <ArrowRight aria-hidden className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </SmartLink>
              </MagicCard>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
