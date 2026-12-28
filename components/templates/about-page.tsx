import { PageHero } from "@/components/sections/page-hero";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StepsRow } from "@/components/ui/steps-row";
import { TwoPart } from "@/components/ui/two-part";
import { about } from "@/content/pages";
import { servicesCopy } from "@/content/services";
import { site } from "@/content/site";

/**
 * /about (REDESIGN-V2): the light field with the headline → one statement, alone on the page → how a project
 * runs, in three steps → the two offices → the closing question on the signal aura.
 */
export function AboutPage() {
  return (
    <>
      <PageHero id="page-title" tall title={about.title} lede={about.lede} />

      <Section tone="linen" aria-labelledby="about-what">
        {/* The statement is this screen; "What we do" only names it. */}
        <h2 id="about-what" className="font-sans text-eyebrow font-normal text-muted-foreground">
          {about.what.title}
        </h2>
        <p className="mt-8 max-w-[66rem] font-display text-[clamp(1.75rem,1.3rem+1.85vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.025em] text-foreground">
          {/* One paragraph; its second sentence starts a line */}
          <TwoPart text={about.what.statement} balance payoffClassName="" />
        </p>
      </Section>

      <Section tone="ink" aria-labelledby="about-how" className="overflow-hidden">
        <AtmosphereBg image="aura-ink" fade="none" />
        <SectionHeading id="about-how" title={about.how.title} />
        <StepsRow items={about.how.steps} className="mt-visual [&>li]:border-white/15" />
      </Section>

      <Section tone="linen" aria-labelledby="about-where">
        <SectionHeading id="about-where" title={about.where.title} />
        <ul className="mt-visual grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {site.offices.map((o, i) => (
            <li
              key={o.city}
              className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-card border border-border p-7 sm:p-10 lg:min-h-[23rem]"
            >
              {/* Mirrored on the second card, so the tint meets in the middle of the pair */}
              <AtmosphereBg image="aura-paper" fade="none" sizes="(min-width: 768px) 50vw, 100vw" className={i % 2 ? "-scale-x-100" : undefined} />
              <h3 className="text-[clamp(3.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.045em] text-foreground">{o.city}</h3>
              <p className="mt-4 text-lede text-foreground/75">{o.region}</p>
            </li>
          ))}
        </ul>
      </Section>

      <SignalCta />
    </>
  );
}

/** The closing question as a signal band. The aura is dark on the left, where the copy sits. No signal button
 * on signal: the solid light one leads. */
function SignalCta() {
  const { title, body, ctas } = servicesCopy.closing;
  const [primary, secondary] = ctas;
  return (
    <section data-tone="dark" aria-labelledby="closing-cta" className="relative isolate overflow-hidden">
      <AtmosphereBg image="aura-signal" fade="none" wash="phone" position="50% 80%" />
      <Container className="flex flex-col items-start py-section">
        <h2 id="closing-cta" className="max-w-[60rem] text-h1 text-foreground">
          <TwoPart text={title} balance payoffClassName="" />
        </h2>
        <p className="mt-6 max-w-[34rem] text-lede text-foreground">{body}</p>
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <CtaLink cta={{ ...primary, variant: "secondary" }} size="lg" className="w-full sm:w-auto" />
          <CtaLink cta={{ ...secondary, variant: "ghost" }} size="lg" className="btn-on-image w-full sm:w-auto" />
        </div>
      </Container>
    </section>
  );
}
