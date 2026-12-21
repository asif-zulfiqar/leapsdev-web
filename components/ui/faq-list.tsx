import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { JsonLd } from "@/components/ui/json-ld";
import { cn } from "@/lib/utils";

/**
 * A hairline FAQ accordion plus its FAQPage JSON-LD: Inter 19px questions, 24px rows, one answer open at a
 * time (the first to start with). Follows the section's tone.
 */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <>
      <FaqJsonLd items={items} />
      <Accordion type="single" collapsible defaultValue="q-0" className={cn("border-b border-border", className)}>
        {items.map((item, i) => (
          <AccordionItem key={item.q} value={`q-${i}`} className="border-t border-border not-last:border-b-0">
            <AccordionTrigger className="gap-6 rounded-none border-0 py-6 font-sans text-[1.1875rem] leading-[1.4] font-medium tracking-[-0.012em] text-foreground hover:no-underline focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring **:data-[slot=accordion-trigger-icon]:mt-[3px] **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-foreground">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="pb-7 sm:pr-11 text-body text-muted-foreground">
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
