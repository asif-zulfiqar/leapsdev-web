import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { FaqList } from "@/components/ui/faq-list";
import { faqSection as faq } from "@/content/landing";

/**
 * FAQ (DESIGN-BRIEF §7.13): the home questions as a hairline accordion (with FAQPage JSON-LD), and the
 * heading pinned beside it on wide screens with a way to ask a person instead.
 */
export function Faq() {
  if (faq.items.length === 0) return null;
  const titleId = `${faq.id}-title`;

  return (
    <section id={faq.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 xl:gap-24">
        <div className="flex flex-col items-start lg:sticky lg:top-28 lg:self-start">
          <h2 id={titleId} className="text-h2 text-balance text-foreground">
            {faq.title}
          </h2>
          <p className="mt-6 max-w-[30rem] text-lede text-muted-foreground">{faq.lede}</p>
          <div className="mt-10 w-full max-w-[24rem] border-t border-graphite pt-6">
            <p className="text-body font-medium text-foreground">{faq.help.title}</p>
            <p className="mt-1.5 text-small text-muted-foreground">{faq.help.body}</p>
            <CtaLink cta={faq.help.cta} className="mt-5" />
          </div>
        </div>

        <FaqList items={faq.items} />
      </Container>
    </section>
  );
}
