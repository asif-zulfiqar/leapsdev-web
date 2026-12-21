import { PageHero } from "@/components/sections/page-hero";
import { ClosingCta } from "@/components/templates/service-page";
import { BentoCard } from "@/components/ui/bento-card";
import { CtaLink } from "@/components/ui/cta-link";
import { Section } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import { photos } from "@/content/photos";
import type { ScreenId } from "@/content/screens";
import { serviceGroups, servicesCopy as copy, servicesInGroup } from "@/content/services";
import type { Photo } from "@/content/types";

/**
 * How each group's card sits in the six-column bento. Voice AI opens it with the agent builder, On-Premises
 * closes it on the opposite side with the server room; the small cards stack beside them.
 */
const CARDS: Record<string, { className: string; screen?: ScreenId; photo?: Photo; lead?: boolean }> = {
  "voice-ai-agents": { className: "sm:col-span-2 lg:col-span-4 lg:row-span-2", screen: "agent-builder", lead: true },
  "speech-ai": { className: "lg:col-span-2" },
  integrations: { className: "lg:col-span-2" },
  "real-time": { className: "lg:col-span-2" },
  telephony: { className: "lg:col-span-2", photo: photos["call-centers"] },
  migration: { className: "lg:col-span-2" },
  "on-premises": { className: "sm:col-span-2 lg:col-span-4 lg:col-start-3 lg:row-span-2 *:min-h-80", photo: photos["server-room"], lead: true },
  advisory: { className: "lg:col-span-2 lg:col-start-1 lg:row-start-4" },
  operate: { className: "lg:col-span-2 lg:col-start-1 lg:row-start-5" },
};

/**
 * /services (REDESIGN-V2): the hero on the light field, the nine groups as one bento, then every service by
 * name under its group. The cards jump to that list, which carries the ids the menus and breadcrumbs link to.
 */
export function ServicesOverview() {
  // The index has no quote form, so "Talk to an engineer" goes to the contact page, as in the closing section
  const [primary, secondary] = copy.closing.ctas;

  return (
    <>
      <PageHero
        id="services-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
        actions={
          <>
            <CtaLink cta={primary} accent size="lg" className="w-full sm:w-auto" />
            <CtaLink cta={secondary} size="lg" className="w-full border-white/20 sm:w-auto dark:bg-ink/40" />
          </>
        }
      />

      <Section tone="linen" aria-label={copy.eyebrow}>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[18.5rem] lg:grid-cols-6 lg:gap-5">
          {serviceGroups.map((g) => {
            const { className, ...look } = CARDS[g.id] ?? { className: "lg:col-span-2" };
            return (
              <BentoCard
                key={g.id}
                heading="h2"
                href={`#${g.id}`}
                icon={g.icon}
                title={g.name}
                body={g.line}
                atmos={look.screen ? "aura-cobalt" : undefined}
                className={className}
                {...look}
              />
            );
          })}
        </ul>
      </Section>

      {/* Every service, by group */}
      <Section tone="paper" aria-label={copy.breadcrumb}>
        <div className="border-b border-border">
          {serviceGroups.map((g) => (
            <div key={g.id} id={g.id} className="grid scroll-mt-20 grid-cols-1 gap-6 border-t border-border py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-12 lg:py-9">
              <h3 className="text-h3 text-foreground">{g.name}</h3>
              <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                {servicesInGroup(g.id).map((s) => (
                  <li key={s.slug}>
                    <SmartLink
                      href={`/services/${s.slug}`}
                      className="flex min-h-11 items-center py-1.5 text-body lg:min-h-9 lg:py-1 text-muted-foreground underline decoration-transparent underline-offset-[5px] transition-colors duration-200 hover:text-foreground hover:decoration-current/40"
                    >
                      {s.name}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
