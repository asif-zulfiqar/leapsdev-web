import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/ui/cta-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { serviceGroups, servicesInGroup } from "@/content/services";

const copy = home.services;

/** The six service groups as a ruled directory: group, one line, then its services as links. */
export function ServicesDirectory() {
  if (serviceGroups.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <Section id={copy.id} labelledBy={titleId}>
      <SectionHeading id={titleId} title={copy.title} lede={copy.lede} split>
        <CtaLink cta={copy.all} />
      </SectionHeading>

      <Reveal>
        <ul className="mt-16 grid grid-cols-1 border-b border-border sm:mt-20 md:grid-cols-2 md:border-r lg:grid-cols-3">
          {serviceGroups.map((g) => (
            <li key={g.id} className="flex flex-col border-t border-border py-8 md:border-l md:px-7">
              <h3 className="text-h3 text-foreground">{g.name}</h3>
              <p className="mt-2 text-small text-muted-foreground">{g.line}</p>
              <ul className="mt-6 flex flex-col">
                {servicesInGroup(g.id).map((s) => (
                  <li key={s.slug}>
                    <SmartLink
                      href={`/services/${s.slug}`}
                      className="group flex items-center justify-between gap-4 border-t border-border py-2.5 text-small text-foreground transition-colors hover:text-link"
                    >
                      {s.name}
                      <ArrowRight
                        aria-hidden
                        className="size-4 text-muted-foreground transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:text-link"
                      />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
