import { WhyVisual } from "@/components/mockups/why-visuals";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const { why } = home;

/**
 * Bento placement by position (content order: stack, models, on-prem, migrations, products, operations).
 * lg (3 cols × 3 rows): the stack cell is wide, the models cell is tall (its marquee runs the full
 * height), operations is wide at the bottom. md (2 cols): stack and operations wide, the rest in pairs.
 */
const PLACE = [
  "md:col-span-2 lg:col-start-1 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1 lg:row-span-2",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "md:col-span-2 lg:col-start-2 lg:row-start-3",
];
const FEATURED = 0;

/** Bento of six cells, each with a small live visual; magic-card hover, a border beam on the first. */
export function WhyLeapsDev() {
  if (why.items.length === 0) return null;
  const titleId = `${why.id}-title`;

  return (
    <section id={why.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:70%_45%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={why.eyebrow} title={why.title} lede={why.lede} />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {why.items.map((item, i) => (
            <li key={item.title} className={cn("relative min-w-0 rounded-frame", PLACE[i])}>
              <MagicCard className="glass-surface h-full rounded-frame" gradientSize={300}>
                <div className="flex h-full flex-col p-5 sm:p-6">
                  <div className="flex flex-1 flex-col justify-center rounded-control border border-white/[0.07] bg-ink-950/40 p-4 sm:p-5">
                    <WhyVisual visual={item.visual} />
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-control border border-brand-600/40 bg-brand-600/15 text-brand-300">
                      <Icon name={item.icon} className="size-[18px]" />
                    </span>
                    <h3 className="text-h3 text-foreground">{item.title}</h3>
                  </div>
                  <p className="mt-2.5 text-small text-muted-foreground">{item.body}</p>
                </div>
              </MagicCard>
              {i === FEATURED ? <BorderBeam size={220} duration={10} borderWidth={1.5} /> : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
