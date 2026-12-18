import { CodeWindow } from "@/components/home/code-window";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { TwoPart } from "@/components/ui/two-part";
import { developerFirst as dev } from "@/content/landing";

/**
 * Developer first (DESIGN-BRIEF §7.8): the heading beside the request itself, then the three steps from API
 * key to first call as one row underneath. Light section with one dark object, like the hero. The steps are
 * a real sequence, so they are numbered.
 */
export function DeveloperFirst() {
  const titleId = `${dev.id}-title`;
  return (
    <section id={dev.id} data-tone="light" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16 xl:gap-24">
          <div className="flex flex-col items-start">
            <h2 id={titleId} className="text-h2 text-balance text-foreground">
              <TwoPart text={dev.title} />
            </h2>
            <p className="mt-6 max-w-[30rem] text-lede text-muted-foreground">{dev.lede}</p>
            <CtaLink cta={dev.cta} size="lg" className="mt-9 w-full sm:w-fit" />
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <CodeWindow />
            <p className="text-[0.8125rem] text-muted-foreground">{dev.code.note}</p>
          </div>
        </div>

        <ol className="mt-16 grid grid-cols-1 border-t border-border sm:mt-20 md:grid-cols-3">
          {dev.steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 border-b border-border py-6 md:border-b-0 md:py-8 md:pr-8 md:not-first:border-l md:not-first:pl-8"
            >
              <span className="label-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.025em] text-foreground">{step.title}</h3>
              <p className="max-w-[40ch] text-small text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
