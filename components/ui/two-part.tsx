import { cn } from "@/lib/utils";
import { KeepHyphenated } from "./keep-hyphenated";

/**
 * A two-part headline ("Claim. Payoff."): the claim in the tone's foreground, the payoff after it
 * in the quiet grey (stone on light, ash on dark; large type only, 3:1).
 * Splits at the first sentence end; a one-sentence headline renders as is.
 * DESIGN-BRIEF §2: don't use this pattern on every section.
 */
export function TwoPart({
  text,
  payoffClassName = "text-quiet",
  breakLine = false,
  balance = false,
}: {
  text: string;
  payoffClassName?: string;
  /** Put the payoff on its own line (SectionHeading does). */
  breakLine?: boolean;
  /** Balance the lines of each part on its own. Implies breakLine. */
  balance?: boolean;
}) {
  const m = /^(.+?[.!?])\s+(.+)$/.exec(text);
  if (!m) return <KeepHyphenated text={text} />;
  if (balance)
    return (
      <>
        <span className="block text-balance">
          <KeepHyphenated text={m[1]!} />
        </span>{" "}
        <span className={cn("block text-balance", payoffClassName)}>
          <KeepHyphenated text={m[2]!} />
        </span>
      </>
    );
  return (
    <>
      <KeepHyphenated text={m[1]!} />
      {breakLine ? <br /> : " "}
      <span className={payoffClassName}>
        <KeepHyphenated text={m[2]!} />
      </span>
    </>
  );
}
