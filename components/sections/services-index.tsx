import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { serviceGroups, servicesInGroup } from "@/content/services";
import { ServicesIndexRows } from "./services-index-rows";

const copy = home.services;

/** Light section: the service groups as a big-type index; the group's diagram follows the cursor. */
export function ServicesIndex() {
  if (serviceGroups.length === 0) return null;
  const titleId = `${copy.id}-title`;
  const rows = serviceGroups.map((g) => ({
    id: g.id,
    name: g.name,
    line: g.line,
    icon: g.icon,
    visual: g.visual,
    services: servicesInGroup(g.id).map((s) => ({ name: s.name, href: `/services/${s.slug}` })),
  }));

  return (
    <section id={copy.id} data-tone="paper" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
          <CtaLink cta={copy.all} className="shrink-0 self-start text-small font-semibold lg:self-end" />
        </div>
        <ServicesIndexRows rows={rows} />
      </Container>
    </section>
  );
}
