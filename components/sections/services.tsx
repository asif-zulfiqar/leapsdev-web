import { ServiceVisual } from "@/components/mockups/service-visuals";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { serviceGroups, servicesInGroup } from "@/content/services";
import { cn } from "@/lib/utils";

const copy = home.services;

/**
 * Bento placement by group id. lg (3 cols, 3 rows): agents wide + speech tall on the right;
 * real-time and migration below agents; on-premises and the wide telephony cell at the bottom.
 * md (2 cols): agents and telephony wide, the rest in pairs.
 */
const PLACE: Record<string, string> = {
  "voice-ai-agents": "md:col-span-2 lg:col-start-1 lg:row-start-1",
  "speech-ai": "lg:col-start-3 lg:row-start-1 lg:row-span-2",
  "real-time": "lg:col-start-1 lg:row-start-2",
  migration: "lg:col-start-2 lg:row-start-2",
  "on-premises": "lg:col-start-1 lg:row-start-3",
  telephony: "md:col-span-2 lg:col-start-2 lg:row-start-3",
};
const FEATURED = "voice-ai-agents";

/** The six service groups: a live mini visual, the group, one line, and its services as linked chips. */
export function Services() {
  if (serviceGroups.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:15%_30%]" />
      <Container className="py-section">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
          <CtaLink cta={copy.all} className="shrink-0 self-start text-small font-semibold lg:self-end" />
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {serviceGroups.map((g) => (
            <li key={g.id} id={`services-${g.id}`} className={cn("relative min-w-0 rounded-frame", PLACE[g.id])}>
              <article aria-labelledby={`services-${g.id}-title`} className="h-full">
                <MagicCard className="glass-surface h-full rounded-frame" gradientSize={320}>
                  <div className="flex h-full flex-col p-5 sm:p-6">
                    <div className="flex flex-1 flex-col justify-center rounded-control border border-white/[0.07] bg-ink-950/40 p-4 sm:p-5">
                      <ServiceVisual visual={g.visual} />
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-control border border-brand-600/40 bg-brand-600/15 text-brand-300">
                        <Icon name={g.icon} className="size-[18px]" />
                      </span>
                      <h3 id={`services-${g.id}-title`} className="text-h3 text-foreground">
                        {g.name}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-small text-muted-foreground">{g.line}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {servicesInGroup(g.id).map((s) => (
                        <li key={s.slug}>
                          <SmartLink
                            href={`/services/${s.slug}`}
                            className="inline-flex rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[12px] font-medium text-foreground/85 transition-colors hover:border-brand-300/50 hover:text-brand-300"
                          >
                            {s.name}
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </MagicCard>
              </article>
              {g.id === FEATURED ? <BorderBeam size={220} duration={10} borderWidth={1.5} /> : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
