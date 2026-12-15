import { ServiceVisual } from "@/components/services/service-visual";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

const copy = home.onPrem;

/**
 * On-premises (dark): the claim and three points beside an isometric rack on your floor (the animated
 * on-premises diagram), then the three deployment options as one slim ruled row. No photos, no badges.
 */
export function OnPrem() {
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:78%_40%]" />
      <Container className="py-section">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
            <ul className="mt-10 flex flex-col gap-5">
              {copy.points.map((p) => (
                <li key={p.title} className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-brand-300/40 text-brand-300">
                    <Icon name={p.icon} className="size-[18px]" />
                  </span>
                  <span>
                    <span className="block text-body font-semibold text-foreground">{p.title}</span>
                    <span className="mt-0.5 block text-small text-muted-foreground">{p.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <ServiceVisual visual="rack" className="mx-auto max-w-[30rem] lg:max-w-none" />
        </div>

        {/* The three deployment options, as one slim row */}
        <dl className="mt-16 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 sm:mt-20 md:grid-cols-3 md:divide-x md:divide-y-0">
          {copy.options.map((o) => (
            <div key={o.id} className="flex flex-col gap-3 p-5 sm:p-6">
              <dt className="flex items-center gap-2.5 font-display text-h3 text-foreground">
                <Icon name={o.icon} className="size-5 text-brand-300" />
                {o.name}
              </dt>
              <dd className="flex flex-col gap-1 text-small">
                {o.facts.map((f) => (
                  <span key={f.label} className="flex justify-between gap-4">
                    <span className="text-muted-foreground">{f.label}</span>
                    <span className="text-right font-medium text-foreground">{f.value}</span>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <CtaLink cta={copy.cta} className="mt-8 text-small font-semibold" />
      </Container>
    </section>
  );
}
