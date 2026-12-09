import { ArrowRight, Boxes } from "lucide-react";
import { VoiceOrb } from "@/components/mockups/voice-orb";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { ShimmerLink } from "@/components/ui/shimmer-button";
import { Spotlight } from "@/components/ui/spotlight-new";
import { TextTicker } from "@/components/ui/text-ticker";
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

      <Container className="flex flex-1 flex-col items-center pt-28 pb-8 text-center sm:pt-[7.5rem] lg:pt-24">
        <a
          href={hero.eyebrow.href}
          className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 py-1.5 pr-3.5 pl-3 text-small backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/10"
        >
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-brand-300" />
          </span>
          <AnimatedShinyText className="font-mono text-eyebrow tracking-[0.14em] uppercase">{hero.eyebrow.label}</AnimatedShinyText>
          <ArrowRight
            aria-hidden
            className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>

        {/* Line 1 is fixed; line 2 is a one-line window that cycles complete phrases. Neither line,
            nor anything below, moves when the phrase changes. Screen readers get the sentence once. */}
        <h1 id="hero-title" className="mt-5 w-full text-hero text-foreground lg:mt-4">
          <span className="sr-only">{hero.title.sr}</span>
          <span aria-hidden className="block">
            <span className="block">{hero.title.lead}</span>
            {/* Phones: a two-line window (the longest phrase can't fit one line at a readable size). */}
            <TextTicker
              phrases={hero.title.rotate}
              interval={2800}
              className="text-brand-300 [--ticker-lines:2] [--ticker-ws:normal] sm:[--ticker-lines:1] sm:[--ticker-ws:nowrap]"
            />
          </span>
        </h1>

        <p className="mt-5 max-w-[44rem] text-body text-balance text-muted-foreground sm:text-lede lg:mt-3">{hero.lede}</p>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row lg:mt-7">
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
              <Boxes className="size-[18px] text-brand-300" />
              {secondary.label}
            </a>
          </Button>
        </div>

        <VoiceOrb script={hero.call} chips={hero.chips} className="mt-2 sm:mt-4 lg:mt-2" />
      </Container>
    </section>
  );
}
