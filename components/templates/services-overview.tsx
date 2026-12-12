import { ArrowRight } from "lucide-react";
import { ServiceVisual } from "@/components/services/service-visual";
import { ClosingCta } from "@/components/templates/service-page";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { serviceGroups, servicesCopy as copy, servicesInGroup } from "@/content/services";
import { cn } from "@/lib/utils";

/**
 * /services: the service groups, each as its own band (alternating dark / light) with the group's
 * diagram, its line and its services as rows linking to their pages.
 */
export function ServicesOverview() {
  const [primary, secondary] = copy.heroCtas;

  return (
    <>
      <section data-tone="dark" aria-labelledby="services-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:30%_30%] [mask-image:none]" />
        <Container className="pt-32 pb-16 sm:pt-36 lg:pt-40 lg:pb-20">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1 id="services-title" className="mt-5 max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.035em] text-foreground">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-[40rem] text-lede text-muted-foreground">{copy.lede}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink cta={primary} size="lg" className="w-full rounded-full sm:w-auto" />
            <CtaLink cta={secondary} size="lg" className="w-full rounded-full border-white/15 bg-white/5 sm:w-auto" />
          </div>
          {/* Jump links to the groups */}
          <ul className="mt-14 flex flex-wrap gap-2">
            {serviceGroups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 py-2 pr-4 pl-2.5 text-small text-foreground transition-colors hover:border-brand-300/50"
                >
                  <Icon name={g.icon} className="size-4 text-brand-300" />
                  {g.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {serviceGroups.map((g, i) => {
        const light = i % 2 === 0;
        return (
          <section
            key={g.id}
            id={g.id}
            data-tone={light ? "paper" : "dark"}
            aria-labelledby={`${g.id}-title`}
            className="cv-auto relative isolate"
          >
            <Container
              className={cn(
                "grid grid-cols-1 items-center gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16",
                !light && "lg:[&>*:first-child]:order-last",
              )}
            >
              <div
                className={cn(
                  "rounded-[1.5rem] p-6 sm:p-10",
                  light ? "bg-ink-950" : "border border-white/10 bg-white/[0.02]",
                )}
                data-tone="dark"
              >
                <ServiceVisual visual={g.visual} />
              </div>
              <div>
                <span className="flex items-center gap-3">
                  <span className={cn("grid size-10 place-items-center rounded-xl", light ? "bg-brand-50 text-brand-700" : "bg-brand-600/15 text-brand-300")}>
                    <Icon name={g.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-small text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h2 id={`${g.id}-title`} className="mt-5 text-[clamp(2rem,4vw,3.25rem)] leading-[1.04] font-bold tracking-[-0.03em] text-foreground">
                  {g.name}
                </h2>
                <p className="mt-3 max-w-prose text-lede text-muted-foreground">{g.line}</p>
                <ul className="mt-8 border-b border-border">
                  {servicesInGroup(g.id).map((s) => (
                    <li key={s.slug} className="border-t border-border">
                      <SmartLink href={`/services/${s.slug}`} className="group flex items-center justify-between gap-6 py-5">
                        <span>
                          <span className="block font-display text-[1.3rem] leading-tight font-semibold text-foreground group-hover:text-link">
                            {s.name}
                          </span>
                          <span className="mt-1 block text-small text-muted-foreground">{s.line}</span>
                        </span>
                        <ArrowRight aria-hidden className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-link" />
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </section>
        );
      })}

      <ClosingCta />
    </>
  );
}
