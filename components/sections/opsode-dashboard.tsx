import { OpsodeScreen } from "@/components/home/opsode-screen";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { opsodeDashboard as d } from "@/content/landing";

/**
 * Opsode dashboard (DESIGN-BRIEF §7.7): the hero's sample call as it lands in Opsode, built in code until
 * real screens are supplied. Dark section, one wide product screen; the screen is the visual.
 */
export function OpsodeDashboard() {
  const titleId = `${d.id}-title`;
  return (
    <section id={d.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} title={d.title} lede={d.lede} />

        <div className="mt-12 sm:mt-16">
          <OpsodeScreen />
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.8125rem] text-muted-foreground">{d.note}</p>
          <SmartLink
            href={d.link.href}
            className="w-fit text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] transition-colors hover:decoration-current"
          >
            {d.link.label}
          </SmartLink>
        </div>
      </Container>
    </section>
  );
}
