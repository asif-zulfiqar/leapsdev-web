import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section } from "@/components/ui/section";
import { home } from "@/content/home";

const { faq } = home;

/** H2 on the left (sticky on desktop), the questions on the right as a plain ruled list. */
export function Faq() {
  if (faq.items.length === 0) return null;
  const titleId = `${faq.id}-title`;

  return (
    <Section id={faq.id} labelledBy={titleId} containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <h2 id={titleId} className="max-w-[16ch] text-h2 text-foreground lg:sticky lg:top-28">
          {faq.title}
        </h2>
      </div>

      <Accordion type="single" collapsible className="border-b border-border lg:col-span-7">
        {faq.items.map((item, i) => (
          <AccordionItem key={item.question} value={`faq-${i}`} className="border-t border-border not-last:border-b-0">
            <AccordionTrigger className="gap-6 rounded-none py-6 font-display text-[1.25rem] leading-snug font-semibold text-foreground hover:no-underline hover:text-link focus-visible:ring-0 **:data-[slot=accordion-trigger-icon]:mt-1.5 **:data-[slot=accordion-trigger-icon]:size-5">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="pb-7 text-body text-muted-foreground">
              <p className="max-w-[60ch]">{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
