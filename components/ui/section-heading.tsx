import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";
import { TwoPart } from "./two-part";

type SectionHeadingProps = {
  /** id for the H2, so the <section> can reference it with aria-labelledby. */
  id: string;
  /** Optional mono label. Only where it adds information; "01 Label" renders as a step number. */
  eyebrow?: string;
  /** Short and specific. "Claim. Payoff." puts the payoff on its own line in the quiet grey. */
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

/** Section heading (DESIGN-BRIEF §4): Inter Tight 600, 40 → 72px, tracked tight; body in Inter. */
export function SectionHeading({ id, eyebrow, title, lede, layout, align, className }: SectionHeadingProps) {
  const mode = layout ?? (align === "center" ? "center" : "stack");
  const heading = (
    <h2 id={id} className="text-h2 text-foreground">
      <TwoPart text={title} breakLine />
    </h2>
  );

  if (mode === "split") {
    return (
      <div className={cn("grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-16", className)}>
        <div className="flex flex-col gap-5">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          {heading}
        </div>
        {lede ? <p className="max-w-[38ch] text-body text-muted-foreground md:justify-self-end md:pb-1.5">{lede}</p> : null}
      </div>
    );
  }

  return (
    <div className={cn("flex max-w-4xl flex-col gap-5", mode === "center" && "mx-auto items-center text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {heading}
      {lede ? <p className="max-w-[36rem] text-lede text-muted-foreground">{lede}</p> : null}
    </div>
  );
}
