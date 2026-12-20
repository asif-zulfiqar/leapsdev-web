import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { JsonLd } from "@/components/ui/json-ld";
import { cn } from "@/lib/utils";

/** A hairline FAQ accordion (first answer open) plus its FAQPage JSON-LD. Follows the section's tone. */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <>
      <FaqJsonLd items={items} />
      <Accordion type="single" collapsible defaultValue="q-0" className={cn("border-b border-border", className)}>
        {items.map((item, i) => (
          <AccordionItem key={item.q} value={`q-${i}`} className="border-t border-border not-last:border-b-0">
            <AccordionTrigger className="gap-6 rounded-none py-6 font-display text-[1.15rem] leading-snug font-medium tracking-[-0.01em] text-foreground hover:no-underline hover:text-link focus-visible:ring-0 **:data-[slot=accordion-trigger-icon]:mt-1 **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-link">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-body text-muted-foreground">
              <p className="max-w-[62ch]">{item.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}

/** FAQPage JSON-LD on its own, for FAQ layouts that don't use the accordion. */
export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }}
    />
  );
}
