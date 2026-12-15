import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { TwoPart } from "@/components/ui/two-part";
import type { SimplePage as SimplePageCopy } from "@/content/types";

/**
 * Simple template (/about, /contact): a dark title band with the H1 and lede, then the page's text
 * blocks as ruled rows on paper (heading left, paragraphs right). Extra sections go in `children`.
 */
export function SimplePage({ page, children }: { page: SimplePageCopy; children?: ReactNode }) {
  return (
    <>
      <section data-tone="dark" aria-labelledby="page-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:20%_10%]" />
        <Container className="pt-36 pb-16 sm:pt-40 lg:pt-48 lg:pb-24">
          <h1 id="page-title" className="max-w-4xl text-[clamp(2.6rem,6vw,5rem)] leading-[1] font-bold tracking-[-0.035em] text-foreground">
            <TwoPart text={page.title} />
          </h1>
          <p className="mt-6 max-w-[40rem] text-lede text-muted-foreground">{page.lede}</p>
        </Container>
      </section>

      {page.blocks.length > 0 ? (
        <section data-tone="paper" className="relative">
          <Container className="py-section">
            <div className="border-b border-border">
              {page.blocks.map((b) => (
                <div key={b.title} className="grid grid-cols-1 gap-4 border-t border-border py-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 md:py-14">
                  <h2 className="text-h2 text-foreground">
                    {b.title}
                  </h2>
                  <div className="flex max-w-prose flex-col gap-4 text-lede text-muted-foreground">
                    {b.body.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {children}
    </>
  );
}
