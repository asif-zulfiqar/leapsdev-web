import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { FaqList } from "@/components/ui/faq-list";
import { faqSection as faq } from "@/content/landing";
import { cn } from "@/lib/utils";

/**
 * FAQ (REDESIGN-V2: list). Light, on linen: the heading and a way to ask a person stay pinned on the left
 * while the hairline accordion scrolls on the right (with FAQPage JSON-LD). Below lg the "ask a person"
 * block comes after the questions, where it makes sense, so it is rendered once per layout.
 */
export function Faq() {
  if (faq.items.length === 0) return null;
  const titleId = `${faq.id}-title`;

  return (
    <section id={faq.id} data-tone="light" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 xl:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={titleId} className="text-h2 text-balance text-foreground">
            {faq.title}
          </h2>
          <p className="mt-head max-w-[26rem] text-lede text-muted-foreground">{faq.lede}</p>
          <Help className="mt-14 max-lg:hidden" />
        </div>

        <div>
          <FaqList items={faq.items} />
          <Help className="mt-12 lg:hidden" />
        </div>
      </Container>
    </section>
  );
}

function Help({ className }: { className?: string }) {
  return (
    <div className={cn("max-w-[24rem] rounded-card border border-border bg-card p-6", className)}>
      <h3 className="text-body font-medium text-foreground">{faq.help.title}</h3>
      <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted-foreground">{faq.help.body}</p>
      <CtaLink cta={{ ...faq.help.cta, variant: "primary" }} className="mt-6" />
    </div>
  );
}
