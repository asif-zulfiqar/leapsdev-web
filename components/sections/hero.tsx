import { HeroStage } from "@/components/home/hero-stage";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ProductShot } from "@/components/ui/product-shot";
import { VoiceBars } from "@/components/ui/voice-bars";
import { home } from "@/content/home";
import { heroCtas, heroShot } from "@/content/landing";

const { hero } = home;

/**
 * Hero (REDESIGN-V2 §1.8, §2). Full-bleed ink with the cobalt light field behind it: dark on the left where
 * the copy sits, streaks glowing on the right. The copy is left-aligned in a 640px column, short enough that the
 * product screen itself (not only its backdrop) is inside the first viewport.
 * The sample call waits behind one pill and opens as a contained glass panel. Then Opsode's calls screen
 * rises out of the bottom of the hero and overlaps the logo strip by --spacing-overlap (the strip pads for
 * it); the section sits above the strip (z-10) so the shot paints over it.
 *
 * The field is the LCP image: priority, never lazy. Below lg it is anchored lower, behind the buttons and
 * the panel, so the body copy stays on near-black.
 */
export function Hero() {
  return (
    // flow-root: the shot's negative bottom margin must not collapse through the section, so the section's
    // ink box ends where the strip begins and only the shot itself overlaps the strip.
    <section id="top" data-tone="dark" aria-labelledby="hero-title" className="relative isolate z-10 flow-root overflow-x-clip">
      {/* The light field, clipped to the hero. A left scrim keeps the copy on near-black from lg. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-[24rem] h-[44rem] sm:top-[22rem] lg:top-0 lg:h-[min(100svh,62rem)]">
          <AtmosphereBg image="hero-field-dark" priority fade="both" position="72% 50%" />
          <div className="absolute inset-y-0 left-0 hidden w-[62%] bg-[linear-gradient(to_right,var(--color-ink)_0%,color-mix(in_oklab,var(--color-ink)_88%,transparent)_52%,transparent)] lg:block" />
        </div>
      </div>

      <Container className="pt-[8.5rem] pb-16 sm:pt-40 lg:pt-[6.25rem] lg:pb-0">
        <HeroStage>
          <Eyebrow>
            <a href={hero.eyebrow.href} className="transition-colors duration-200 hover:text-foreground">
              {hero.eyebrow.label}
            </a>
          </Eyebrow>

          <h1 id="hero-title" className="mt-6 text-hero-fit text-foreground">
            <span className="block whitespace-nowrap">{hero.title[0]}</span>
            <span className="block whitespace-nowrap text-stone">{hero.title[1]}</span>
          </h1>

          <p className="mt-6 max-w-[32rem] text-body text-muted-foreground sm:text-lede">{hero.lede}</p>

          <div className="mt-9 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <CtaLink cta={heroCtas.talk} accent size="lg" className="w-full sm:w-auto">
              <VoiceBars count={5} seed={11} className="h-3.5" />
            </CtaLink>
            <CtaLink cta={heroCtas.build} size="lg" className="w-full sm:w-auto" />
          </div>
        </HeroStage>
      </Container>

      {/* The product, rising out of the fold and over the strip below */}
      <Container className="relative max-w-wide -mb-overlap lg:mt-4">
        <div className="motion-safe:animate-rise">
          <ProductShot
            src={heroShot.src}
            alt={heroShot.alt}
            width={heroShot.width}
            height={heroShot.height}
            frame={false}
            crop={heroShot.crop}
            eager
            parallax={32}
          />
        </div>
      </Container>
    </section>
  );
}
