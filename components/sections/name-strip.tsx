import { Container } from "@/components/ui/container";

/**
 * One quiet line under a "rise" hero: a label and a few names set as text (the homepage's tech strip, without
 * the marquee). Pads for the shot that overlaps it.
 */
export function NameStrip({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section data-tone="paper" aria-label={label} className="relative">
      <Container className="flex flex-col gap-5 pt-[calc(var(--spacing-overlap)+3rem)] pb-14 lg:flex-row lg:items-baseline lg:gap-14 lg:pb-16">
        <p className="shrink-0 text-small text-foreground/80">{label}</p>
        <ul className="flex flex-1 flex-wrap items-baseline gap-x-8 gap-y-3 lg:justify-between">
          {items.map((name) => (
            <li key={name} className="font-display text-[1.25rem] font-medium tracking-[-0.02em] text-foreground sm:text-h3">
              {name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
