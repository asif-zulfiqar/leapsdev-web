import { Waveform } from "@/components/mockups/waveform";
import { Orb } from "@/components/mockups/voice-orb";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ShimmerLink } from "@/components/ui/shimmer-button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { home } from "@/content/home";

const { finalCta } = home;

/** Closing band: the voice orb's glow behind a big centred headline, waveform horizon underneath. */
export function FinalCta() {
  return (
    <section data-tone="dark" aria-labelledby="final-cta-title" className="relative isolate overflow-hidden bg-surface-band">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      {/* Big soft glow the headline sits on */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-brand-600)_38%,transparent),transparent)] blur-3xl"
      />
      <Container className="flex flex-col items-center py-section text-center">
        <div aria-hidden className="grid h-40 place-items-center [--orb:4.75rem] sm:h-48 sm:[--orb:6rem]">
          <Orb speaking="agent" />
        </div>

        <h2 id="final-cta-title" className="mt-6 max-w-4xl text-h2 text-foreground sm:text-[clamp(2.5rem,5vw,4rem)]">
          {finalCta.title}
        </h2>
        {finalCta.lede ? <p className="mt-5 max-w-prose text-lede text-muted-foreground">{finalCta.lede}</p> : null}

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <ShimmerLink href={finalCta.primary.href} className="h-12 w-full px-7 text-body sm:w-auto">
            {finalCta.primary.label}
          </ShimmerLink>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full rounded-full border-white/15 bg-white/5 backdrop-blur-sm sm:w-auto"
          >
            <a href={finalCta.whatsapp.href} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-[18px] text-brand-300" />
              {finalCta.whatsapp.label}
            </a>
          </Button>
        </div>

        <Waveform
          speaker="agent"
          bars={72}
          className="mt-14 h-12 w-full max-w-3xl opacity-60 [mask-image:linear-gradient(to_right,transparent,black_25%,black_75%,transparent)]"
        />
      </Container>
    </section>
  );
}
