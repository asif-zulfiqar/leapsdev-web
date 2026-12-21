import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";
import { TwoPart } from "./two-part";

type SectionHeadingProps = {
  /** id for the H2, so the <section> can reference it with aria-labelledby. */
  id: string;
  /** Optional quiet label (Eyebrow). Only where it adds information. */
  eyebrow?: string;
  /** Short and specific. "Claim. Payoff." puts the payoff on its own line, same colour. */
  title: string;
  /** One benefit line, written to "you". */
  lede?: string;
  /**
   * stack: label, heading, lede in one column (default).
   * split: heading on the left, lede on the right, aligned to the heading's last line.
   * center: one centred column, for closing sections.
   */
  layout?: "stack" | "split" | "center";
  /** Legacy alias for layout="center". */
  align?: "left" | "center";
  className?: string;
};

/**
 * Section heading (REDESIGN-V2 §2): Inter Tight 500, 34 → 52px; body in Inter. One colour: the grey
 * second line belongs to heroes only, so a "Claim. Payoff." title keeps its line break but not the grey.
 * Heading → body is 20px (gap-head).
 */
export function SectionHeading({ id, eyebrow, title, lede, layout, align, className }: SectionHeadingProps) {
  const mode = layout ?? (align === "center" ? "center" : "stack");
  const heading = (
    <h2 id={id} className="text-h2 text-balance text-foreground">
      <TwoPart text={title} balance payoffClassName="" />
    </h2>
  );

  if (mode === "split") {
    return (
      <div className={cn("grid gap-head md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-16", className)}>
        <div className="flex flex-col gap-head">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          {heading}
        </div>
        {lede ? <p className="max-w-[38ch] text-body text-muted-foreground md:justify-self-end md:pb-1.5">{lede}</p> : null}
      </div>
    );
  }

  return (
    <div className={cn("flex max-w-4xl flex-col gap-head", mode === "center" && "mx-auto items-center text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {heading}
      {lede ? <p className={cn("max-w-[36rem] text-lede text-muted-foreground", mode === "center" && "text-balance")}>{lede}</p> : null}
    </div>
  );
}
