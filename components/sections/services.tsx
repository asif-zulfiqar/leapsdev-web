import { ServiceVisual } from "@/components/mockups/service-visuals";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const { services } = home;

/**
 * Bento placement by service id. lg (3 cols, 3 rows): agents wide + models tall on the right;
 * real-time and migrations below agents; on-prem and the wide telephony cell at the bottom.
 * md (2 cols): agents and telephony wide, the rest in pairs.
 */
const PLACE: Record<string, string> = {
  agents: "md:col-span-2 lg:col-start-1 lg:row-start-1",
  models: "lg:col-start-3 lg:row-start-1 lg:row-span-2",
  realtime: "lg:col-start-1 lg:row-start-2",
  migrations: "lg:col-start-2 lg:row-start-2",
  "on-prem": "lg:col-start-1 lg:row-start-3",
  telephony: "md:col-span-2 lg:col-start-2 lg:row-start-3",
};
const FEATURED = "agents";

/** Six engineering services: a live mini visual, the service, one line and its sub-items as chips. */
export function Services() {
  if (services.items.length === 0) return null;
  const titleId = `${services.id}-title`;

  return (
    <section id={services.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:15%_30%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={services.eyebrow} title={services.title} lede={services.lede} />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.items.map((s) => (
            <li
              key={s.id}
              id={`service-${s.id}`}
              className={cn("relative min-w-0 rounded-frame", PLACE[s.id])}
            >
              <article aria-labelledby={`service-${s.id}-title`} className="h-full">
                <MagicCard className="glass-surface h-full rounded-frame" gradientSize={320}>
                  <div className="flex h-full flex-col p-5 sm:p-6">
                    <div className="flex flex-1 flex-col justify-center rounded-control border border-white/[0.07] bg-ink-950/40 p-4 sm:p-5">
                      <ServiceVisual visual={s.visual} />
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-control border border-brand-600/40 bg-brand-600/15 text-brand-300">
                        <Icon name={s.icon} className="size-[18px]" />
                      </span>
                      <h3 id={`service-${s.id}-title`} className="text-h3 text-foreground">
                        {s.name}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-small text-muted-foreground">{s.line}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {s.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[12px] font-medium text-foreground/85"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </MagicCard>
              </article>
              {s.id === FEATURED ? <BorderBeam size={220} duration={10} borderWidth={1.5} /> : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
