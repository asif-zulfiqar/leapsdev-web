import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { home } from "@/content/home";

const copy = home.onPrem;

/**
 * Full-bleed photo section: a server room under a dark ink gradient, the claim and three points on top,
 * then the three deployment options as one slim ruled row. No certifications or badges (BRIEF §1).
 */
export function OnPrem() {
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate overflow-hidden">
      <Photo image={copy.image} sizes="100vw" className="absolute inset-0 -z-20 size-full" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-ink-950)_0%,color-mix(in_oklab,var(--color-ink-950)_88%,transparent)_45%,color-mix(in_oklab,var(--color-ink-950)_55%,transparent)_100%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-ink-950 via-transparent to-ink-950" />

      <Container className="py-section">
        <div className="max-w-2xl">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h2 id={titleId} className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.03em] text-foreground">
            {copy.title}
          </h2>
          {copy.lede ? <p className="mt-5 max-w-prose text-lede text-foreground/80">{copy.lede}</p> : null}

          <ul className="mt-10 flex flex-col gap-5">
            {copy.points.map((p) => (
              <li key={p.title} className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-brand-300/40 bg-ink-950/60 text-brand-300 backdrop-blur-sm">
                  <Icon name={p.icon} className="size-[18px]" />
                </span>
                <span>
                  <span className="block text-body font-semibold text-foreground">{p.title}</span>
                  <span className="mt-0.5 block text-small text-foreground/70">{p.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* The three deployment options, as one slim row */}
        <dl className="mt-16 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 bg-ink-950/55 backdrop-blur-md sm:mt-20 md:grid-cols-3 md:divide-x md:divide-y-0">
          {copy.options.map((o) => (
            <div key={o.id} className="flex flex-col gap-3 p-5 sm:p-6">
              <dt className="flex items-center gap-2.5 font-display text-h3 text-foreground">
                <Icon name={o.icon} className="size-5 text-brand-300" />
                {o.name}
              </dt>
              <dd className="flex flex-col gap-1 text-small">
                {o.facts.map((f) => (
                  <span key={f.label} className="flex justify-between gap-4">
                    <span className="text-foreground/60">{f.label}</span>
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
