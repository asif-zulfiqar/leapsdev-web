import { ScreenTabs } from "@/components/sections/screen-tabs";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { opsodeDashboard as copy } from "@/content/landing";

/**
 * Opsode (DESIGN-BRIEF §7.7, REDESIGN-V2 §3): the real app screens behind four tabs (ScreenTabs), then what
 * the platform gives you in one hairline row.
 */
export function OpsodeDashboard() {
  const titleId = `${copy.id}-title`;
  if (copy.screens.length === 0) return null;

  return (
    <section id={copy.id} data-tone="light" aria-labelledby={titleId} className="cv-auto relative isolate py-section">
      <Container>
        <SectionHeading id={titleId} title={copy.title} lede={copy.lede} layout="center" />
      </Container>

      <Container className="max-w-wide">
        <ScreenTabs screens={copy.screens} label={copy.tabsLabel} />
      </Container>

      <Container>
        {copy.points.length > 0 ? (
          <ul className="mt-14 grid grid-cols-1 border-y border-border md:grid-cols-3 lg:mt-20">
            {copy.points.map((p) => (
              <li
                key={p.title}
                className="border-border py-6 not-first:border-t md:py-8 md:pr-8 md:not-first:border-t-0 md:not-first:border-l md:not-first:pl-8"
              >
                <h3 className="inline text-body font-medium text-foreground">{p.title}.</h3>{" "}
                <p className="inline text-body text-muted-foreground">{p.body}</p>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-8 text-center">
          <SmartLink
            href={copy.link.href}
            className="text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] transition-colors hover:decoration-current"
          >
            {copy.link.label}
          </SmartLink>
        </p>
      </Container>
    </section>
  );
}
