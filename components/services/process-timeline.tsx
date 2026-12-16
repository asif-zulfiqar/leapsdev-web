import { CtaLink } from "@/components/ui/cta-link";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Cta } from "@/content/types";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Process as a compact numbered rail: the heading and CTA on the left, every step visible at once on the
 * right, so the whole delivery plan reads in about one screen on desktop. A plain ordered list on phones.
 */
export function ProcessTimeline({
  id,
  eyebrow,
  title,
  steps,
  cta,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  steps: { title: string; body: string }[];
  cta: Cta;
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
      <div>
        <SectionHeading id={id} eyebrow={eyebrow} title={title} className="lg:[&_h2]:text-[clamp(2.25rem,3.6vw,3.25rem)]" />
        <CtaLink cta={cta} size="lg" className="mt-8 rounded-full" />
      </div>

      <ol className="relative">
        {steps.map((step, i) => (
          <li key={step.title} className="relative grid grid-cols-1 gap-1 border-b border-border py-5 pl-14 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-6">
            <span aria-hidden className="absolute top-5 -bottom-5 left-[0.9375rem] w-px bg-brand-300/50 [li:first-child>&]:top-0 [li:last-child>&]:hidden" />
            <span
              aria-hidden
              className="absolute top-5 left-0 grid size-[1.875rem] place-items-center rounded-full border border-brand-300 bg-ink-950 font-mono text-[0.6875rem] font-medium text-brand-300 [li:first-child>&]:top-0"
            >
              {pad(i + 1)}
            </span>
            <h3 className="font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] text-foreground">
              <span className="sr-only">{pad(i + 1)}. </span>
              {step.title}
            </h3>
            <p className="text-body text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
