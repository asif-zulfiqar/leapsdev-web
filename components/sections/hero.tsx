import { ArrowRight, AudioLines } from "lucide-react";
import { VoiceOrb } from "@/components/mockups/voice-orb";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { FlipWords } from "@/components/ui/flip-words";
import { ShimmerLink } from "@/components/ui/shimmer-button";
import { Spotlight } from "@/components/ui/spotlight-new";
import { home } from "@/content/home";

/* Spotlight beams in brand teal (the component defaults are blue). */
const tealBeam = (a: number, b: number) =>
  `color-mix(in oklab, var(--color-brand-300) ${a}%, transparent) 0, color-mix(in oklab, var(--color-brand-600) ${b}%, transparent)`;

export function Hero() {
  const { hero } = home;
  const [primary, secondary] = hero.ctas;

  return (
    <section
      id="top"
      data-tone="dark"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      {/* Background: flickering grid (radial fade) + teal glow + moving spotlight */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <FlickeringGrid
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_40%,black,transparent)]"
          color="var(--color-brand-300)"
          squareSize={3}
          gridGap={8}
          flickerChance={0.18}
          maxOpacity={0.22}
        />
        <div className="absolute inset-0 bg-glow [--glow-at:50%_-5%] [mask-image:none]" />
        <Spotlight
          gradientFirst={`radial-gradient(68.54% 68.72% at 55.02% 31.46%, ${tealBeam(16, 6)} 50%, transparent 80%)`}
          gradientSecond={`radial-gradient(50% 50% at 50% 50%, ${tealBeam(10, 4)} 80%, transparent 100%)`}
          gradientThird={`radial-gradient(50% 50% at 50% 50%, ${tealBeam(7, 3)} 80%, transparent 100%)`}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />
      </div>

      <Container className="flex flex-1 flex-col items-center pt-28 pb-8 text-center sm:pt-[7.5rem] lg:pt-[6.75rem]">
        <a
          href={hero.announcement.href}
          className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 py-1.5 pr-3.5 pl-3 text-small backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/10"
        >
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-brand-300" />
          </span>
          <AnimatedShinyText>{hero.announcement.label}</AnimatedShinyText>
          <ArrowRight
            aria-hidden
            className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>

        {/* Desktop: two lines ("AI agents that [word]" / "for you."). Below lg the word gets its own line.
            The word slot is as wide as the longest phrase, so the line never shifts; on desktop the word
            sits at the slot's start (no gap after "that"), on its own line it is centred. */}
        <h1 id="hero-title" className="mt-5 text-h1 text-foreground lg:text-[clamp(2.75rem,5.2vw,4.75rem)]">
          <span className="sr-only">{hero.title.sr}</span>
          <span aria-hidden className="block">
            <span className="block lg:inline">{hero.title.lead} </span>
            <FlipWords
              words={hero.title.rotate}
              duration={2500}
              className="align-baseline"
              wordClassName="justify-self-center text-brand-300 lg:justify-self-start"
            />
            <span className="block">{hero.title.tail}</span>
          </span>
        </h1>

        <p className="mt-5 max-w-[44rem] text-body text-balance text-muted-foreground sm:text-lede">{hero.lede}</p>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row">
          <ShimmerLink href={primary.href} className="h-12 w-full px-7 text-body sm:w-auto">
            {primary.label}
          </ShimmerLink>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full rounded-full border-white/15 bg-white/5 backdrop-blur-sm sm:w-auto"
          >
            <a href={secondary.href}>
              <AudioLines className="size-[18px] text-brand-300" />
              {secondary.label}
            </a>
          </Button>
        </div>

        <VoiceOrb script={hero.call} chips={hero.chips} className="mt-2 sm:mt-4" />
      </Container>
    </section>
  );
}
