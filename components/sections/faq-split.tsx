import { FaqList } from "@/components/ui/faq-list";
import { Section, type SectionTone } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

/** The homepage FAQ's layout for any page: the heading stays pinned on the left, the accordion scrolls. */
export function FaqSplit({
  id,
  title,
  lede,
  items,
  tone = "linen",
}: {
  id: string;
  title: string;
  lede?: string;
  items: { q: string; a: string }[];
  tone?: SectionTone;
}) {
  if (items.length === 0) return null;
  return (
    <Section
      tone={tone}
      aria-labelledby={id}
      className="cv-auto"
      containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 xl:gap-24"
    >
      <SectionHeading id={id} title={title} lede={lede} className="lg:sticky lg:top-28 lg:self-start" />
      <FaqList items={items} />
    </Section>
  );
}
