import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";
import { TwoPart } from "./two-part";

type SectionHeadingProps = {
  /** id for the H2, so the <section> can reference it with aria-labelledby. */
  id: string;
  /** "01 Label" renders as a numbered eyebrow. */
  eyebrow?: string;
  /** Two-part headline: "Claim. Payoff." */
  title: string;
  /** One benefit line, written to "you". */
  lede?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, lede, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-4xl flex-col gap-5", align === "center" && "mx-auto items-center text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="text-h2 text-foreground">
        <TwoPart text={title} />
      </h2>
      {lede ? <p className="max-w-[40rem] text-lede text-muted-foreground">{lede}</p> : null}
    </div>
  );
}
