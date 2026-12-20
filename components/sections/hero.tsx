import { HeroCall } from "@/components/home/hero-call";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { VoiceBars } from "@/components/ui/voice-bars";
import { home } from "@/content/home";
import { heroCtas } from "@/content/landing";

const { hero } = home;

/**
 * Hero, the hook (DESIGN-BRIEF §7.3): the approved tagline on the left, and on the right the sample call
 * with one question. Light page, one dark object: the call card is the only thing that moves on load.
 */
export function Hero() {
  return (
    <section id="top" data-tone="light" aria-labelledby="hero-title" className="relative isolate overflow-x-clip">
      <Container className="grid grid-cols-1 items-center gap-14 pt-[8.5rem] pb-16 [--hero-card:24rem] [--hero-gap:3rem] sm:pt-40 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_var(--hero-card)] lg:gap-x-(--hero-gap) lg:pt-44 lg:pb-24 xl:[--hero-card:31rem] xl:[--hero-gap:5rem]">
        <div className="flex flex-col items-start">
          <Eyebrow>
            <a href={hero.eyebrow.href} className="transition-colors duration-200 hover:text-foreground">
              {hero.eyebrow.label}
            </a>
          </Eyebrow>

          <h1 id="hero-title" className="mt-7 text-hero-fit text-foreground sm:mt-8">
            <span className="block whitespace-nowrap">{hero.title[0]}</span>
            <span className="block whitespace-nowrap text-quiet">{hero.title[1]}</span>
          </h1>

          <p className="mt-7 max-w-[32rem] text-body text-muted-foreground sm:mt-8 sm:text-lede">{hero.lede}</p>

          <div className="mt-9 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <CtaLink cta={heroCtas.talk} accent size="lg" className="w-full sm:w-auto">
              <VoiceBars count={5} seed={11} className="h-3.5" />
            </CtaLink>
            <CtaLink cta={heroCtas.build} size="lg" className="w-full sm:w-auto" />
          </div>
        </div>

        <HeroCall />
      </Container>
    </section>
  );
}
