import { Container } from "@/components/ui/container";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

const { why } = home;

/** Six numbered glass cards (01–06) with the magic-card spotlight on hover. */
export function WhyLeapsDev() {
  if (why.items.length === 0) return null;
  const titleId = `${why.id}-title`;

  return (
    <section id={why.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-hidden bg-surface-band">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:20%_100%]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={why.eyebrow} title={why.title} lede={why.lede} />

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {why.items.map((item, i) => (
            <li key={item.title} className="rounded-frame">
              <MagicCard className="glass-surface h-full rounded-frame" gradientSize={280}>
                <div className="flex h-full flex-col p-6 sm:p-7">
                  <span aria-hidden className="font-display text-[2.5rem] leading-none font-bold tracking-tight">
                    <span className="text-gradient-brand">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <h3 className="mt-6 text-h3 text-foreground">{item.title}</h3>
                  <p className="mt-2 text-small text-muted-foreground">{item.body}</p>
                </div>
              </MagicCard>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
