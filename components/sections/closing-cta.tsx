import { Mic } from "lucide-react";
import { Button, buttonClass } from "@/components/ui/button";
import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { SmartLink } from "@/components/ui/smart-link";
import { TwoPart } from "@/components/ui/two-part";
import { VoiceBars } from "@/components/ui/voice-bars";
import { closingSection as copy } from "@/content/landing";

/**
 * Closing CTA (REDESIGN-V2: full-bleed atmosphere with a centred statement). The hero's light field, mirrored,
 * so the page ends on the image it opened with: the streaks run in from the left here. The field hangs low, so
 * the headline sits on near-black, the streaks pass behind the buttons and the block ends on light, not on the
 * footer's ink. A soft ink pool keeps the copy above 4.5:1.
 */
export function ClosingCta() {
  const titleId = `${copy.id}-title`;
  return (
    <section
      id={copy.id}
      data-tone="dark"
      aria-labelledby={titleId}
      className="relative isolate flex min-h-[max(70svh,36rem)] flex-col justify-center overflow-hidden"
    >
      <AtmosphereBg
        image="hero-field-dark"
        fade="none"
        position="72% 50%"
        className="inset-auto top-[14%] left-0 h-[125%] w-full -scale-x-100 max-sm:top-[30%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(34rem_15rem_at_50%_46%,color-mix(in_oklab,var(--color-ink)_72%,transparent)_25%,transparent)]"
      />

      <Container className="flex flex-col items-center py-24 text-center">
        <h2 id={titleId} className="text-h1 text-balance text-foreground">
          <TwoPart text={copy.title} breakLine payoffClassName="" />
        </h2>
        <p className="mt-6 max-w-[34rem] text-lede text-foreground/85">{copy.lede}</p>

        {/* The talk-to-an-agent pill: a voice bar and the mic, as one link. The mic is this view's primary and
            lights up with the whole pill. The ink fill keeps the label readable over the streaks. */}
        <Button asChild variant="ghost" size="lg" className="btn-host mt-10 h-16 gap-4 bg-ink/70 pr-1.5 pl-6 backdrop-blur-md">
          <SmartLink href={copy.talk.href}>
            {copy.talk.label}
            <VoiceBars count={14} seed={5} active className="h-5" />
            <span className={buttonClass({ variant: "primary", size: "lg", icon: true })}>
              <Mic aria-hidden className="size-5" />
            </span>
          </SmartLink>
        </Button>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <CtaLink cta={copy.build} size="lg" />
          <CtaLink cta={copy.demo} size="lg" className="btn-on-image" />
        </div>
      </Container>
    </section>
  );
}
