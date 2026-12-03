import { home } from "@/content/home";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Logo } from "@/components/ui/logo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * TEMPORARY foundations preview (step 1). Shows the tokens and primitives in
 * each section tone with real content. Replaced section by section from step 2.
 */
export default function Home() {
  const { hero, voiceDemo, buildTeam, why } = home;

  return (
    <main id="top">
      <header data-tone="white" className="border-b border-border">
        <Container className="flex h-16 items-center">
          <Logo priority />
        </Container>
      </header>

      <Section tone="paper" labelledBy="hero-title" className="bg-dot-grid">
        <div className="flex max-w-3xl flex-col gap-6">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="text-h1 text-foreground">
            {hero.title}
          </h1>
          <p className="max-w-prose text-lede text-muted-foreground">{hero.lede}</p>
          <div className="flex flex-wrap gap-3">
            {hero.ctas.map((cta) => (
              <CtaLink key={cta.label} cta={cta} size="lg" />
            ))}
          </div>
          <p className="font-mono text-mock text-muted-foreground">
            {hero.proof.label} {hero.proof.tools.join(" · ")}
          </p>
        </div>
      </Section>

      <Section tone="dark" id={voiceDemo.id} labelledBy="demo-title">
        <SectionHeading id="demo-title" eyebrow={voiceDemo.eyebrow} title={voiceDemo.title} lede={voiceDemo.lede} />
        <div className="mt-10 flex flex-wrap gap-3">
          <CtaLink cta={home.finalCta.primary} />
          <CtaLink cta={home.finalCta.whatsapp} />
        </div>
      </Section>

      <Section tone="tint" id={buildTeam.id} labelledBy="services-title">
        <SectionHeading id="services-title" eyebrow={buildTeam.eyebrow} title={buildTeam.title} lede={buildTeam.lede} />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {buildTeam.services.map((s) => (
            <article key={s.name} className="rounded-card border border-border bg-card p-6 shadow-card">
              <h3 className="text-h3">{s.name}</h3>
              <p className="mt-2 text-small text-muted-foreground">{s.line}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white" id={why.id} labelledBy="why-title">
        <SectionHeading id="why-title" eyebrow={why.eyebrow} title={why.title} />
      </Section>
    </main>
  );
}
