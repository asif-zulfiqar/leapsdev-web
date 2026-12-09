import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { home } from "@/content/home";

const { hero, stack } = home;

/**
 * Left-aligned editorial hero. The six stack layers sit in a ruled strip at the bottom, and their
 * column rules run faintly up through the hero: the page's grid is the stack itself.
 */
export function Hero() {
  const [primary, secondary] = hero.ctas;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <Container className="relative flex min-h-[88svh] flex-col pt-32 sm:pt-40 lg:pt-44">
        {/* Column rules: the strip's six columns, continued upward and fading out towards the top */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-5 left-5 -z-10 hidden grid-cols-6 [mask-image:linear-gradient(to_bottom,transparent,black_75%)] md:right-8 md:left-8 md:grid"
        >
          {stack.layers.map((l) => (
            <span key={l.id} className="border-l border-border last:border-r" />
          ))}
        </div>

        <p className="flex items-center gap-3 text-small text-muted-foreground">
          <span aria-hidden className="h-px w-8 bg-brand-300" />
          {hero.label}
        </p>

        <h1 id="hero-title" className="mt-7 text-h1 text-foreground">
          <span className="block">{hero.title[0]}</span>
          <span className="block">{hero.title[1]}</span>
        </h1>

        <p className="mt-8 max-w-[36rem] text-lede text-muted-foreground">{hero.lede}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CtaLink cta={primary} size="lg" className="w-full sm:w-auto" />
          <CtaLink cta={secondary} size="lg" className="w-full sm:w-auto" />
        </div>

        {/* The stack, as a ruled strip: each cell jumps to its row in the stack table */}
        <nav aria-label={hero.stripLabel} className="mt-auto pt-20 sm:pt-28">
          <ol className="grid grid-cols-2 border-t border-border md:grid-cols-6">
            {stack.layers.map((l) => (
              <li key={l.id} className="border-b border-l border-border last:border-r max-md:[&:nth-child(2n)]:border-r md:border-b-0">
                <a
                  href={`#layer-${l.id}`}
                  className="group flex h-full flex-col gap-1 px-3 py-4 transition-colors hover:bg-white/[0.03] sm:px-4 sm:py-5"
                >
                  <span className="font-mono text-small text-foreground group-hover:text-link">{l.token}</span>
                  <span className="text-label whitespace-nowrap text-muted-foreground">{l.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </section>
  );
}
