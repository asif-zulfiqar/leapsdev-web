import { CodeWindow } from "@/components/home/code-window";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { TwoPart } from "@/components/ui/two-part";
import { developerFirst as dev } from "@/content/landing";

/**
 * Developer first (DESIGN-BRIEF §7.8, REDESIGN-V2 §2): dark. The heading beside one large code window on an
 * atmosphere panel, a soft cobalt glow behind it, then the three steps from API key to first call as one
 * numbered row. A hairline closes it, because the section after it is dark too. The steps are a real sequence, so the list is ordered and the numbers are the visual.
 */
export function DeveloperFirst() {
  const titleId = `${dev.id}-title`;
  return (
    <section id={dev.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate border-b border-graphite">
      <Container className="py-section">
        <div className="grid grid-cols-1 gap-12 xl:grid-cols-[22rem_minmax(0,1fr)] xl:items-center xl:gap-16">
          <div className="flex flex-col items-start">
            <h2 id={titleId} className="text-h2 text-balance text-foreground">
              <TwoPart text={dev.title} payoffClassName="" />
            </h2>
            <p className="mt-head max-w-[30rem] text-lede text-muted-foreground">{dev.lede}</p>
            <CtaLink cta={dev.cta} size="lg" className="mt-9 w-full sm:w-fit" />
          </div>

          {/* From xl the panel is as tall as the longest sample, so switching languages never moves the page */}
          <div className="relative isolate flex min-w-0 items-center overflow-hidden px-gutter py-10 max-sm:-mx-gutter sm:rounded-panel sm:border sm:border-graphite sm:p-12 xl:min-h-[42.5rem]">
            <AtmosphereBg image="aura-ink" fade="none" sizes="(min-width: 1280px) 790px, 100vw" />
            <div className="relative w-full min-w-0">
              <div
                aria-hidden
                className="absolute -inset-x-24 -inset-y-28 -z-10 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-cobalt)_85%,transparent),transparent)]"
              />
              <CodeWindow />
            </div>
          </div>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:mt-24 lg:gap-16">
          {dev.steps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[3rem_minmax(0,1fr)] content-start items-start gap-x-4 gap-y-6 md:max-lg:grid-cols-1">
              <span aria-hidden className="font-display text-[3.5rem] leading-[0.8] font-medium tracking-[-0.04em] text-stone tabular-nums">
                {i + 1}
              </span>
              <div>
                <h3 className="text-h3 text-foreground">{step.title}</h3>
                <p className="mt-2 max-w-[36ch] text-body text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
