import { siAsterisk, siLivekit, siWebrtc, type SimpleIcon } from "simple-icons";
import { Container } from "@/components/ui/container";
import { Marquee } from "@/components/ui/marquee";
import { home } from "@/content/home";

const { techStrip } = home;
const ICONS: Record<string, SimpleIcon> = { siWebrtc, siLivekit, siAsterisk };

/**
 * Thin band of the open technologies we build on: monochrome logos (simple-icons) where the project
 * publishes one, a plain mono wordmark otherwise. No vendor logos (BRIEF §1: no implied partnerships).
 */
export function TechStrip() {
  if (techStrip.items.length === 0) return null;

  return (
    <section aria-label={techStrip.label} data-tone="dark" className="relative border-y border-white/10 bg-ink-800/35">
      <Container className="flex flex-col gap-3 py-5 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 font-mono text-eyebrow tracking-[0.14em] text-muted-foreground uppercase">{techStrip.label}</p>
        <Marquee
          pauseOnHover
          repeat={6}
          className="min-w-0 flex-1 p-0 [--duration:48s] [--gap:3.5rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          {techStrip.items.map((item) => {
            const icon = item.icon ? ICONS[item.icon] : undefined;
            return (
              <span key={item.name} className="flex items-center gap-2.5 text-foreground/60 transition-colors hover:text-foreground">
                {icon ? (
                  <svg role="img" aria-label={item.name} viewBox="0 0 24 24" className="size-6 fill-current">
                    <path d={icon.path} />
                  </svg>
                ) : null}
                <span className={icon ? "font-display text-body font-semibold" : "font-mono text-body font-medium tracking-wide"}>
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
