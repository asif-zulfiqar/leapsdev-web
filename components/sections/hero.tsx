import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowRight, Boxes } from "lucide-react";
import { HeroSphereLoader } from "@/components/three/hero-sphere-loader";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ShimmerLink } from "@/components/ui/shimmer-button";
import { home } from "@/content/home";

const { hero } = home;

/**
 * Left-aligned headline and CTAs; on the right an audio-reactive 3D sphere (three.js, lazy, lg+ only).
 * Phones and reduced motion get the static render of the same sphere.
 */
export function Hero() {
  const [primary, secondary] = hero.ctas;
  const fallback = existsSync(join(process.cwd(), "public", hero.sphereFallback.src)) ? (
    // eslint-disable-next-line @next/next/no-img-element -- static export, pre-rendered WebP
    <img
      src={hero.sphereFallback.src}
      alt={hero.sphereFallback.alt}
      width={hero.sphereFallback.width}
      height={hero.sphereFallback.height}
      fetchPriority="high"
      // Additive-blended points read darker once flattened to an image: lift them back to the live look.
      className="size-full object-contain brightness-[1.9] saturate-[1.3]"
    />
  ) : (
    <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_35%_30%,color-mix(in_oklab,var(--color-brand-300)_35%,transparent),transparent_65%)]" />
  );

  return (
    <section id="top" data-tone="dark" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* One soft glow behind the sphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-glow [--glow-at:72%_45%] [mask-image:none]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />
      </div>

      <Container className="grid min-h-svh grid-cols-1 items-center gap-6 pt-28 pb-14 sm:pt-32 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:pt-24 lg:pb-10">
        <div className="flex flex-col items-start">
          <a
            href={hero.eyebrow.href}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 py-1.5 pr-3.5 pl-3 text-small backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/10"
          >
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-300" />
            </span>
            <AnimatedShinyText className="font-mono text-eyebrow tracking-[0.14em] uppercase">{hero.eyebrow.label}</AnimatedShinyText>
            <ArrowRight aria-hidden className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>

          <h1 id="hero-title" className="mt-6 text-[clamp(2.6rem,6.2vw,4.6rem)] lg:text-[clamp(3rem,4.9vw,4.6rem)] leading-[0.98] font-bold tracking-[-0.035em] text-foreground">
            <span className="block">{hero.title[0]}</span>
            <span className="block text-brand-300">{hero.title[1]}</span>
          </h1>

          <p className="mt-6 max-w-[34rem] text-body text-muted-foreground sm:text-lede">{hero.lede}</p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ShimmerLink href={primary.href} className="h-12 w-full px-7 text-body sm:w-auto">
              {primary.label}
            </ShimmerLink>
            <Button asChild variant="outline" size="lg" className="w-full rounded-full border-white/15 bg-white/5 backdrop-blur-sm sm:w-auto">
              <a href={secondary.href}>
                <Boxes className="size-[18px] text-brand-300" />
                {secondary.label}
              </a>
            </Button>
          </div>
        </div>

        <HeroSphereLoader fallback={fallback} className="mx-auto aspect-[6/5] max-w-[26rem] sm:max-w-[34rem] lg:max-w-none lg:w-[112%]" />
      </Container>
    </section>
  );
}
