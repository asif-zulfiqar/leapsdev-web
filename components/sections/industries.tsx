import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

const { industries } = home;

/** Six compact cards: icon, industry, one concrete use case. */
export function Industries() {
  if (industries.items.length === 0) return null;
  const titleId = `${industries.id}-title`;

  return (
    <section
      id={industries.id}
      data-tone="dark"
      aria-labelledby={titleId}
      className="relative isolate overflow-hidden bg-surface-band"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:50%_100%]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={industries.eyebrow} title={industries.title} lede={industries.lede} />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {industries.items.map((item) => (
            <li key={item.name} className="rounded-card">
              <MagicCard className="glass-surface h-full rounded-card" gradientSize={220}>
                <div className="flex h-full items-start gap-4 p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-body font-semibold text-foreground">{item.name}</h3>
                    <p className="mt-1 text-small text-muted-foreground">{item.useCase}</p>
                  </div>
                </div>
              </MagicCard>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
