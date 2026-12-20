import { Mic } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { SmartLink } from "@/components/ui/smart-link";
import { TwoPart } from "@/components/ui/two-part";
import { VoiceBars } from "@/components/ui/voice-bars";
import { closingSection as copy } from "@/content/landing";

/**
 * Closing CTA (DESIGN-BRIEF §7.14): one dark block on the light page, the ribbon drifting behind it, and the
 * talking-agent bar: a voice bar and the cobalt mic, as one link. Then "Start building" and "Book a demo".
 */
export function ClosingCta() {
  const titleId = `${copy.id}-title`;
  return (
    <section id={copy.id} data-tone="light" aria-labelledby={titleId} className="relative isolate">
      <Container className="pt-section pb-[clamp(4rem,8vw,7rem)]">
        <div
          data-tone="dark"
          className="relative isolate flex flex-col items-center overflow-hidden rounded-frame bg-ink px-6 py-20 text-center shadow-frame sm:px-10 sm:py-28 lg:py-32"
        >
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[62%] [mask-image:radial-gradient(60%_70%_at_50%_70%,black,transparent)]">
            <Image
              src="/images/brand/voice-ribbon-dark.webp"
              alt=""
              fill
              sizes="(min-width: 1440px) 1312px, 100vw"
              className="object-cover object-[50%_40%] opacity-40 motion-safe:animate-ribbon-drift"
            />
          </div>

          <h2 id={titleId} className="text-h2 text-balance text-foreground">
            <TwoPart text={copy.title} breakLine payoffClassName="" />
          </h2>
          <p className="mt-6 max-w-[34rem] text-lede text-muted-foreground">{copy.lede}</p>

          {/* The talking-agent bar */}
          <SmartLink
            href={copy.talk.href}
            className="group mt-10 flex h-16 items-center gap-4 rounded-full bg-carbon/90 py-2 pr-2 pl-6 ring-1 ring-graphite backdrop-blur-sm transition-colors duration-200 hover:bg-graphite focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span className="text-body font-medium text-foreground">{copy.talk.label}</span>
            <VoiceBars count={14} seed={5} active className="h-5 text-foreground" />
            <span className="grid size-12 place-items-center rounded-full bg-highlight text-highlight-foreground transition-transform duration-200 group-hover:scale-[1.04]">
              <Mic aria-hidden className="size-5" />
            </span>
          </SmartLink>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <CtaLink cta={copy.build} />
            <CtaLink cta={copy.demo} className="dark:bg-ink dark:hover:bg-carbon" />
          </div>
        </div>
      </Container>
    </section>
  );
}
