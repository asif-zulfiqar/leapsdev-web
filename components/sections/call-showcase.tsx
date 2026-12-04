import { CallMockup } from "@/components/mockups/call-mockup";
import { BorderBeam } from "@/components/ui/border-beam";
import { Container } from "@/components/ui/container";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

/** The hero's call as a real product UI: a tilted frame that straightens as it scrolls in. */
export function CallShowcase() {
  const { showcase, hero } = home;
  const titleId = `${showcase.id}-title`;

  return (
    <section id={showcase.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:50%_70%]" />
      <Container className="pt-12 pb-section sm:pt-16">
        <ContainerScroll
          titleComponent={
            <SectionHeading
              id={titleId}
              eyebrow={showcase.eyebrow}
              title={showcase.title}
              lede={showcase.lede}
              align="center"
              className="mb-12 sm:mb-16"
            />
          }
          frameClassName="max-w-4xl"
          frameChildren={<BorderBeam size={220} duration={9} borderWidth={1.5}/>}
        >
          {/* Product UI stays light on the dark page (BRIEF §3) */}
          <div data-tone="paper" className="rounded-[1.4rem] p-2 sm:p-4 md:rounded-[1.5rem] md:p-6">
            <CallMockup script={hero.call} caption={hero.callCaption} startAtLine={2} className="mb-8 sm:mb-6" />
          </div>
        </ContainerScroll>
      </Container>
    </section>
  );
}
