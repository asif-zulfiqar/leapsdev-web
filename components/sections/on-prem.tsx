import { Boundary } from "@/components/mockups/service-visuals";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

const copy = home.onPrem;
const FEATURED = "on-prem";

/**
 * Three deployment options, each drawn as the same stack inside a different boundary (ours vs.
 * the client's own) with the facts that differ, then the three commitments that hold for all of them.
 * No certifications or compliance badges (BRIEF §1).
 */
export function OnPrem() {
  if (copy.options.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:70%_40%]" />
      <Container className="py-section">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
          <CtaLink cta={copy.cta} className="shrink-0 self-start text-small font-semibold lg:self-end" />
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-3 lg:gap-5">
          {copy.options.map((o) => (
            <li key={o.id} className="relative min-w-0 rounded-frame">
              <MagicCard className="glass-surface h-full rounded-frame" gradientSize={300}>
                <div className="flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-control border border-brand-600/40 bg-brand-600/15 text-brand-300">
                      <Icon name={o.icon} className="size-[18px]" />
                    </span>
                    <h3 className="text-h3 text-foreground">{o.name}</h3>
                  </div>
                  <dl className="mt-5 flex flex-col divide-y divide-white/[0.07] border-y border-white/[0.07] text-small">
                    {o.facts.map((f) => (
                      <div key={f.label} className="flex justify-between gap-4 py-2.5">
                        <dt className="text-muted-foreground">{f.label}</dt>
                        <dd className="text-right font-medium text-foreground">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <Boundary label={o.boundary} parts={copy.parts} yours={o.yours} className="mt-auto pt-6" />
                </div>
              </MagicCard>
              {o.id === FEATURED ? <BorderBeam size={200} duration={10} borderWidth={1.5} /> : null}
            </li>
          ))}
        </ul>

        <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/10 pt-10 sm:mt-12 md:grid-cols-3">
          {copy.points.map((p) => (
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
