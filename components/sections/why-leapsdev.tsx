import { WhyVisual } from "@/components/mockups/why-visuals";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import type { WhyVisual as WhyVisualData } from "@/content/types";
import { cn } from "@/lib/utils";

const { why } = home;

/**
 * Bento placement by visual kind. lg (4 cols): the team cell and the ownership cell are wide,
 * the tools cell is tall (its marquee runs the full height), ROI and support sit in the middle.
 * md (2 cols): team, ownership and support wide; tools and ROI side by side.
 */
const PLACE: Record<WhyVisualData["kind"], string> = {
  team: "md:col-span-2 lg:col-start-1 lg:row-start-1",
  tools: "lg:col-start-4 lg:row-start-1 lg:row-span-2",
  roi: "lg:col-start-3 lg:row-start-1",
  support: "md:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-start-2",
  ownership: "md:col-span-2 lg:col-start-1 lg:row-start-2",
};
const FEATURED: WhyVisualData["kind"] = "team";

/** Bento of five cells, each with a small live visual; magic-card hover, a border beam on the team cell. */
export function WhyLeapsDev() {
  if (why.items.length === 0) return null;
  const titleId = `${why.id}-title`;

  return (
    <section id={why.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:70%_45%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={why.eyebrow} title={why.title} lede={why.lede} />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {why.items.map((item) => (
            <li key={item.title} className={cn("relative min-w-0 rounded-frame", PLACE[item.visual.kind])}>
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
              {item.visual.kind === FEATURED ? <BorderBeam size={220} duration={10} borderWidth={1.5} /> : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
