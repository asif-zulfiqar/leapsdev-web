import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { TwoPart } from "@/components/ui/two-part";
import { useCases, useCasesCopy as copy } from "@/content/use-cases";
import { ClosingCta } from "./service-page";

/** /use-cases: the H1, then every use case as a large ruled row linking to its page. */
export function UseCasesOverview() {
  return (
    <>
      <section data-tone="dark" aria-labelledby="use-cases-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:30%_40%]" />
        <Container className="pt-36 pb-16 sm:pt-40 lg:pb-20">
          <Eyebrow>{copy.index.eyebrow}</Eyebrow>
          <h1 id="use-cases-title" className="mt-5 max-w-4xl text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-foreground">
            <TwoPart text={copy.index.title} />
          </h1>
          <p className="mt-6 max-w-[38rem] text-lede text-muted-foreground">{copy.index.lede}</p>
        </Container>
      </section>

      <section data-tone="paper" aria-label={copy.index.eyebrow} className="relative">
        <Container className="py-section">
          <ul className="border-b border-border">
            {useCases.map((u) => (
              <li key={u.slug} className="border-t border-border">
                <SmartLink
                  href={`/use-cases/${u.slug}`}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 py-7 sm:gap-8 md:grid-cols-[auto_minmax(0,0.9fr)_minmax(0,1.1fr)_auto] md:py-9"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={u.icon} className="size-6" />
                  </span>
                  <span className="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-tight font-bold tracking-[-0.025em] text-foreground group-hover:text-link">
                    {u.name}
                    <span className="mt-1 block font-sans text-small font-normal tracking-normal text-muted-foreground md:hidden">{u.line}</span>
                  </span>
                  <span className="hidden text-body text-muted-foreground md:block">{u.line}</span>
                  <ArrowRight aria-hidden className="size-5 text-link transition-transform group-hover:translate-x-1" />
                </SmartLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingCta eyebrow={null} />
    </>
  );
}
