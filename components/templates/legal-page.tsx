import { LegalToc } from "@/components/sections/legal-toc";
import { Container } from "@/components/ui/container";
import { SmartLink } from "@/components/ui/smart-link";
import { TwoPart } from "@/components/ui/two-part";
import { legalTocLabel } from "@/content/pages";
import { site } from "@/content/site";
import type { LegalPage as LegalPageCopy } from "@/content/types";
import { mailHref } from "@/lib/links";

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * /privacy and /terms (REDESIGN-V2): a page to read. No dark hero: the title opens the 720px column, the text
 * runs at 18px, and from lg the table of contents stays beside it.
 */
export function LegalPage({ page }: { page: LegalPageCopy }) {
  const blocks = page.blocks.map((b) => ({ ...b, id: slug(b.title) }));
  return (
    <article data-tone="paper" aria-labelledby="page-title">
      <Container className="grid grid-cols-1 pt-36 sm:pt-40 lg:grid-cols-[14rem_minmax(0,45rem)] lg:gap-x-24 lg:pt-48">
        <header className="lg:col-start-2">
          <h1 id="page-title" className="text-h1 text-foreground">
            <TwoPart text={page.title} breakLine />
          </h1>
          <p className="mt-8 text-[1.3125rem] leading-[1.5] text-muted-foreground">{page.lede}</p>
          <p className="mt-4 text-small text-muted-foreground">{page.updated}</p>
        </header>

        <LegalToc label={legalTocLabel} items={blocks.map(({ id, title }) => ({ id, title }))} contentId="legal-body" />

        {/* The bottom padding sits here, so the contents list stays pinned through the last section */}
        <div id="legal-body" className="mt-16 pb-section lg:col-start-2 lg:mt-24">
          {blocks.map((b) => (
            <section key={b.id} aria-labelledby={b.id} className="not-first:mt-14 lg:not-first:mt-20">
              <h2 id={b.id} className="scroll-mt-8 text-[1.75rem] leading-[1.15] tracking-[-0.02em] text-foreground lg:text-[2rem]">
                {b.title}
              </h2>
              <div className="mt-5 flex flex-col gap-5 text-[1.125rem] leading-[1.7] text-foreground/80">
                {b.body.map((p) => (
                  <p key={p.slice(0, 24)}>
                    <WithEmail text={p} />
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}

/** The company's email address inside a paragraph, as a link. */
function WithEmail({ text }: { text: string }) {
  const [before, after] = text.split(site.email);
  if (after === undefined) return text;
  return (
    <>
      {before}
      <SmartLink href={mailHref(site.email)} className="text-foreground underline decoration-current/30 underline-offset-4 hover:decoration-current">
        {site.email}
      </SmartLink>
      {after}
    </>
  );
}
