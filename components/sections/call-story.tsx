import { ArrowRight } from "lucide-react";
import { StepVisual } from "@/components/home/call-step-visuals";
import { CallTimeline } from "@/components/home/call-timeline";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { callStory as copy, type CallStep } from "@/content/landing";

/**
 * One call, step by step (DESIGN-BRIEF §7.6, REDESIGN-V2 §2): the hero's call followed through five steps, on
 * the shared call timeline. Each step says what happens and how long it takes.
 */
export function CallStory() {
  if (copy.steps.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="paper" aria-labelledby={titleId} className="relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} title={copy.title} lede={copy.lede} />
        <CallTimeline
          label={copy.tabsLabel}
          steps={copy.steps.map((step, i) => ({ id: step.id, tab: step.tab, text: <StepText step={step} index={i} />, visual: <StepVisual step={step} /> }))}
        />
      </Container>
    </section>
  );
}

function StepText({ step, index }: { step: CallStep; index: number }) {
  const [amount, unit] = step.latency.value.split(" ");
  return (
    <>
      <span className="text-small text-muted-foreground tabular-nums">{index + 1}</span>
      <h3 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-medium tracking-[-0.025em] text-foreground sm:text-[2rem]">
        {step.title}
      </h3>
      <p className="mt-4 max-w-[38ch] text-body text-pretty text-muted-foreground">{step.body}</p>
      <SmartLink
        href={step.link.href}
        className="group mt-5 inline-flex items-center gap-2 text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] transition-colors hover:decoration-current"
      >
        {step.link.label}
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </SmartLink>

      <p className="mt-8 flex items-baseline gap-4 lg:mt-auto lg:flex-col lg:gap-3 lg:pt-10">
        <span className="font-mono text-[3.5rem] leading-none font-normal tracking-[-0.05em] text-foreground tabular-nums lg:text-[5rem]">
          {amount}
          <span className="ml-2 text-[0.4em] tracking-[-0.02em] text-muted-foreground">{unit}</span>
        </span>
        <span className="text-small text-muted-foreground">{step.latency.label}</span>
      </p>
    </>
  );
}
