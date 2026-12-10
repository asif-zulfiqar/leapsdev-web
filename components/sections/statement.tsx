import { Marquee } from "@/components/ui/marquee";
import { home } from "@/content/home";

const { statement } = home;

/** Solid teal band with one oversized line of type rolling slowly through it. Static under reduced motion. */
export function Statement() {
  return (
    <section aria-label={statement.text} className="cv-auto relative overflow-hidden bg-brand-600 py-10 text-ink-950 sm:py-14">
      <Marquee aria-hidden repeat={2} className="p-0 [--duration:38s] [--gap:3rem]">
        <span className="font-display text-statement whitespace-nowrap">{statement.text}</span>
      </Marquee>
    </section>
  );
}
