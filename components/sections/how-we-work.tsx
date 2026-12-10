import { Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const how = home.how;

/**
 * Light section: a horizontal timeline with huge outline numerals 01–04 on a hairline (vertical on
 * phones). The first numeral is drawn in teal: it's where every project starts.
 */
export function HowWeWork() {
  if (how.steps.length === 0) return null;
  const titleId = `${how.id}-title`;

  return (
    <section id={how.id} data-tone="paper" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={how.eyebrow} title={how.title} lede={how.lede} />

        <ol className="relative mt-14 grid grid-cols-1 gap-12 sm:mt-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {how.steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span
                aria-hidden
                className={cn(
                  "block font-display text-[clamp(5rem,9vw,7.5rem)] leading-none font-bold tracking-[-0.04em] text-outline",
                  i === 0 ? "[--outline-color:var(--color-brand-600)]" : "[--outline-color:color-mix(in_oklab,var(--color-ink-950)_30%,transparent)]",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* lg: the timeline (each step draws its own segment, through its dot, to the next step) */}
              <span aria-hidden className="relative mt-4 hidden h-3 lg:block">
                <span className={cn("absolute top-1/2 left-0 h-px bg-border", i < how.steps.length - 1 ? "-right-8" : "right-0")} />
                <span className="relative block size-3 rounded-full border-2 border-brand-600 bg-paper" />
              </span>
              <h3 className="mt-6 text-h3 text-foreground">{s.title}</h3>
              <p className="mt-2 max-w-[32ch] text-small text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-14 inline-flex items-center gap-3 rounded-full border border-border bg-white py-2 pr-5 pl-2 text-small text-foreground">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
            <Clock className="size-4" strokeWidth={1.75} />
          </span>
          {how.note}
        </p>
      </Container>
    </section>
  );
}
