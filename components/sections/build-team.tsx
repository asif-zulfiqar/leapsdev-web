import { ArrowRight, Check } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const { buildTeam } = home;

/** "We also build it for you": four service tiles, then the two engagement models (the full-delivery one highlighted). */
export function BuildTeam() {
  if (buildTeam.services.length === 0) return null;
  const titleId = `${buildTeam.id}-title`;
  const engagementId = `${buildTeam.id}-engagement`;
  const { engagement } = buildTeam;

  return (
    <section id={buildTeam.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:80%_25%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={buildTeam.eyebrow} title={buildTeam.title} lede={buildTeam.lede} />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {buildTeam.services.map((s) => (
            <li key={s.name} className="rounded-frame">
              <MagicCard className="glass-surface h-full rounded-frame" gradientSize={260}>
                <div className="flex h-full flex-col p-6">
                  <span className="grid size-11 place-items-center rounded-control border border-brand-600/40 bg-brand-600/15 text-brand-300">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 text-h3 text-foreground">{s.name}</h3>
                  <p className="mt-2 text-small text-muted-foreground">{s.line}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-mock text-foreground/85"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </MagicCard>
            </li>
          ))}
        </ul>

        {engagement.models.length > 0 ? (
          <div className="mt-20 sm:mt-24">
            <h3 id={engagementId} className="text-center text-h3 text-foreground sm:text-[1.75rem]">
              {engagement.title}
            </h3>
            {engagement.lede ? (
              <p className="mx-auto mt-3 max-w-prose text-center text-body text-muted-foreground">{engagement.lede}</p>
            ) : null}

            <ul aria-labelledby={engagementId} className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
              {engagement.models.map((m) => {
                const featured = m.cta.variant === "primary";
                return (
                  <li key={m.name} className="relative rounded-frame">
                    <MagicCard
                      className={cn("h-full rounded-frame", featured ? "[--background:var(--color-ink-800)]" : "glass-surface")}
                      gradientSize={320}
                    >
                      <div className="flex h-full flex-col p-7 sm:p-9">
                        <h4 className="font-display text-[1.5rem] leading-tight font-bold tracking-tight text-foreground">
                          {m.name}
                        </h4>
                        <p className="mt-3 text-body text-muted-foreground">{m.body}</p>
                        <ul className="mt-6 flex flex-col gap-2.5">
                          {m.points.map((pt) => (
                            <li key={pt} className="flex items-center gap-2.5 text-small text-foreground/90">
                              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-brand-600/20 text-brand-300">
                                <Check className="size-2.5" strokeWidth={3} />
                              </span>
                              {pt}
                            </li>
                          ))}
                        </ul>
                        <CtaLink
                          cta={m.cta}
                          size="lg"
                          className={cn("mt-8 w-full rounded-full sm:w-auto sm:self-start", !featured && "border-white/15 bg-white/5")}
                        >
                          <ArrowRight className="order-last size-4" />
                        </CtaLink>
                      </div>
                    </MagicCard>
                    {featured ? <BorderBeam size={200} duration={9} borderWidth={1.5} /> : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
