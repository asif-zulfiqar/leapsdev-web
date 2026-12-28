import { siAsterisk, siLivekit, siWebrtc, type SimpleIcon } from "simple-icons";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Marquee } from "@/components/ui/marquee";
import { home } from "@/content/home";

const { techStrip } = home;
const ICONS: Record<string, SimpleIcon> = { siWebrtc, siLivekit, siAsterisk };

/**
 * Thin band of the open technologies we build on: monochrome logos (simple-icons) where the project
 * publishes one, a plain wordmark otherwise. No vendor logos (BRIEF §1: no implied partnerships).
 * Paper band directly under the hero: its top is padded by --spacing-overlap, where the hero's product shot
 * comes down over it. One quiet eyebrow, a fade mask on both edges,
 * logos and names in ink at 60% (100% on hover), no signal. Under reduced motion the marquee stops.
 */
export function TechStrip() {
  if (techStrip.items.length === 0) return null;

  return (
    <section aria-label={techStrip.label} data-tone="paper" className="relative border-b border-fog bg-paper pt-overlap">
      <Container className="flex flex-col gap-5 py-12 md:flex-row md:items-center md:gap-12 md:py-16">
        <Eyebrow className="shrink-0 max-md:text-foreground/75">{techStrip.label}</Eyebrow>
        <Marquee
          pauseOnHover
          repeat={6}
          className="min-w-0 flex-1 p-0 motion-reduce:[&>div]:animate-none [--duration:48s] [--gap:3.5rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          {techStrip.items.map((item) => {
            const icon = item.icon ? ICONS[item.icon] : undefined;
            return (
              <span key={item.name} className="flex items-center gap-2.5 text-ink/60 transition-colors duration-200 hover:text-ink">
                {icon ? (
                  <svg role="img" aria-label={item.name} viewBox="0 0 24 24" className="size-6 fill-current">
                    <path d={icon.path} />
                  </svg>
                ) : null}
                <span className="font-display text-body font-medium tracking-[-0.01em]">
                  {item.name}
                </span>
              </span>
            );
          })}
        </Marquee>
      </Container>
    </section>
  );
}
