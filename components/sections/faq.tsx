import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

const { faq } = home;

/** Plain two columns: heading and help line on the left, a hairline accordion on the right. */
export function Faq() {
  if (faq.items.length === 0) return null;
  const titleId = `${faq.id}-title`;

  return (
    <section id={faq.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id={titleId} eyebrow={faq.eyebrow} title={faq.title} lede={faq.lede} />
          <p className="mt-8 text-body font-semibold text-foreground">{faq.help.title}</p>
          <p className="mt-1.5 max-w-[36ch] text-small text-muted-foreground">{faq.help.body}</p>
          <CtaLink cta={{ ...faq.help.cta, variant: "link" }} className="mt-4 text-small font-semibold text-link" />
        </div>

        <Accordion type="single" collapsible defaultValue="faq-0" className="border-b border-white/10">
          {faq.items.map((item, i) => (
            <AccordionItem key={item.question} value={`faq-${i}`} className="border-t border-white/10 not-last:border-b-0">
              <AccordionTrigger className="gap-6 rounded-none py-6 font-display text-[1.2rem] leading-snug font-semibold text-foreground hover:no-underline hover:text-brand-300 focus-visible:ring-0 **:data-[slot=accordion-trigger-icon]:mt-1 **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-brand-300">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-7 text-body text-muted-foreground">
                <p className="max-w-[62ch]">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
