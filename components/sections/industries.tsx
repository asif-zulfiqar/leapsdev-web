import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { industries } from "@/content/industries";

const copy = home.industries;

/** A full-width ruled list: industry in large type, one use case, a link to its page. */
export function Industries() {
  if (industries.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <Section id={copy.id} labelledBy={titleId}>
      <SectionHeading id={titleId} title={copy.title} lede={copy.lede} />

      <Reveal>
        <ul className="mt-14 border-b border-border sm:mt-16">
          {industries.map((ind) => (
            <li key={ind.slug} className="border-t border-border">
              <SmartLink
                href={`/industries/${ind.slug}`}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-7 transition-colors hover:bg-white/[0.03] md:grid-cols-12 md:px-2 lg:py-9"
              >
                <span className="font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-foreground md:col-span-5 lg:text-[2.25rem]">
                  {ind.name}
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-5 text-muted-foreground transition-[transform,color] duration-150 group-hover:translate-x-1 group-hover:text-link md:order-last md:col-span-1 md:justify-self-end"
                />
                <span className="col-span-2 max-w-[48ch] text-small text-muted-foreground md:col-span-6">{ind.line}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
