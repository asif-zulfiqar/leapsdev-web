import { Boundary } from "@/components/mockups/service-visuals";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

const { enterprise } = home;
const FEATURED = "on-prem";

/**
 * Three deployment options, each drawn as the same stack inside a different boundary
 * (ours vs. the client's own), then the three commitments that hold for all of them.
 * No certifications or compliance badges (BRIEF §1).
 */
export function Enterprise() {
  if (enterprise.options.length === 0) return null;
  const titleId = `${enterprise.id}-title`;

  return (
    <section id={enterprise.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:70%_40%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={enterprise.eyebrow} title={enterprise.title} lede={enterprise.lede} />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-3 lg:gap-5">
          {enterprise.options.map((o) => (
            <li key={o.id} className="relative min-w-0 rounded-frame">
              <MagicCard className="glass-surface h-full rounded-frame" gradientSize={300}>
                <div className="flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-control border border-brand-600/40 bg-brand-600/15 text-brand-300">
                      <Icon name={o.icon} className="size-[18px]" />
                    </span>
                    <h3 className="text-h3 text-foreground">{o.name}</h3>
                  </div>
                  <p className="mt-3 text-small text-muted-foreground">{o.body}</p>
                  <Boundary label={o.boundary} parts={enterprise.parts} yours={o.yours} className="mt-auto pt-6" />
                </div>
              </MagicCard>
              {o.id === FEATURED ? <BorderBeam size={200} duration={10} borderWidth={1.5} /> : null}
            </li>
          ))}
        </ul>

        <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/10 pt-10 sm:mt-12 md:grid-cols-3">
          {enterprise.points.map((p) => (
            <li key={p.title} className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-brand-300/40 bg-brand-600/15 text-brand-300 shadow-[0_0_28px_-10px_var(--color-brand-600)]">
                <Icon name={p.icon} className="size-[18px]" />
              </span>
              <div>
                <h3 className="text-body font-semibold text-foreground">{p.title}</h3>
                <p className="mt-1 text-small text-muted-foreground">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
