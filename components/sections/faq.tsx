import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { home } from "@/content/home";

const { faq } = home;

/** Heading + WhatsApp help card on the left, accordion on the right (stacked on mobile). */
export function Faq() {
  if (faq.items.length === 0) return null;
  const titleId = `${faq.id}-title`;

  return (
    <section id={faq.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:0%_30%]" />
      <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id={titleId} eyebrow={faq.eyebrow} title={faq.title} lede={faq.lede} />
          <div className="mt-8 rounded-card border border-white/10 bg-ink-800/50 p-6 backdrop-blur-sm">
            <p className="text-body font-semibold text-foreground">{faq.help.title}</p>
            <p className="mt-1.5 text-small text-muted-foreground">{faq.help.body}</p>
            <CtaLink cta={faq.help.cta} className="mt-5 rounded-full border-white/15 bg-white/5">
              <WhatsAppIcon className="size-[18px] text-brand-300" />
            </CtaLink>
          </div>
        </div>

        <Accordion type="single" collapsible defaultValue="faq-0" className="gap-3">
          {faq.items.map((item, i) => (
            <AccordionItem
              key={item.question}
              value={`faq-${i}`}
              className="rounded-card border border-white/10 bg-ink-800/40 px-5 transition-colors not-last:border-b data-open:border-brand-600/50 data-open:bg-ink-800/70 sm:px-6"
            >
              <AccordionTrigger className="gap-4 py-5 text-body font-semibold text-foreground hover:no-underline focus-visible:ring-0 **:data-[slot=accordion-trigger-icon]:mt-1 **:data-[slot=accordion-trigger-icon]:text-brand-300">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-small text-muted-foreground">
                <p className="max-w-[62ch]">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
