import { home } from "@/content/home";
import { CallMockup } from "@/components/mockups/call-mockup";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";

export function Hero() {
  const { hero } = home;

  return (
    <section id="top" data-tone="paper" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Dot grid (hero only, BRIEF §3), concentrated behind the product UI */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_55%_65%_at_75%_45%,black_30%,transparent_100%)] max-lg:[mask-image:radial-gradient(ellipse_90%_45%_at_50%_80%,black_20%,transparent_100%)]"
      />

      <Container className="relative grid grid-cols-1 items-center gap-10 pt-8 pb-20 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14 lg:pt-20 lg:pb-32">
        <div className="flex flex-col items-start">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="mt-4 text-h1 text-foreground sm:mt-5">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-[34rem] text-lede text-muted-foreground sm:mt-6">{hero.lede}</p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row">
            {hero.ctas.map((cta) => (
              <CtaLink key={cta.label} cta={cta} size="lg" />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-5 sm:pt-6 lg:mt-12">
            <span className="font-mono text-eyebrow text-muted-foreground uppercase">{hero.proof.label}</span>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {hero.proof.tools.map((tool) => (
                <li key={tool} className="font-display text-[1.0625rem] font-bold tracking-tight text-ink-500">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <CallMockup script={hero.call} caption={hero.callCaption} startAtLine={4} className="mb-8 lg:mb-0" />
      </Container>
    </section>
  );
}
