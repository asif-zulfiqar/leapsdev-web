import { CallExcerpt, lastExchange } from "@/components/home/call-excerpt";
import { IndustryLink, IndustryPicker, type IndustryItem } from "@/components/home/industry-picker";
import { Container } from "@/components/ui/container";
import { Photo, photoProps } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/content/industries";
import { industriesSection as copy } from "@/content/landing";

/**
 * Industries (REDESIGN-V2: image cards, photography). From lg: a selectable list beside one large photo
 * card, with the end of a call on that line in a glass card on the photo. Below lg: a snap carousel of
 * photo cards, each with its call lines underneath. Light section on linen, between two dark ones.
 */
export function Industries() {
  if (industries.length === 0) return null;
  const titleId = `${copy.id}-title`;
  const items: IndustryItem[] = industries.map((ind) => ({
    slug: ind.slug,
    name: ind.name,
    photo: photoProps(ind.image),
    lines: lastExchange(ind.sampleCall),
    linkLabel: copy.pageLink(ind.name),
  }));

  return (
    <section id={copy.id} data-tone="light" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} title={copy.title} lede={copy.lede} layout="split" />

        <IndustryPicker items={items} listLabel={copy.listLabel} speakers={copy.speakers} className="mt-16 hidden lg:grid" />

        <ul
          aria-label={copy.listLabel}
          className="-mx-gutter mt-10 flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] sm:mt-14 sm:gap-6 lg:hidden"
        >
          {industries.map((ind, i) => (
            <li key={ind.slug} className="flex w-[84vw] max-w-[26rem] shrink-0 snap-start flex-col">
              <div className="relative isolate aspect-[4/3] overflow-hidden rounded-large bg-carbon">
                <Photo image={ind.image} sizes="(min-width: 500px) 416px, 84vw" className="absolute inset-0 size-full" />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink/85 to-transparent" />
                <h3 className="absolute inset-x-5 bottom-4 text-h3 text-linen">{ind.name}</h3>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-5 pt-5">
                <CallExcerpt lines={items[i]!.lines} speakers={copy.speakers} />
                <IndustryLink slug={ind.slug} label={items[i]!.linkLabel} />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
