import { KeepHyphenated } from "./keep-hyphenated";

/**
 * A two-part headline ("Claim. Payoff."): the claim in full colour, the payoff after it in a quieter tone.
 * Splits at the first sentence end; a one-sentence headline renders as is.
 */
export function TwoPart({ text, payoffClassName = "text-muted-foreground" }: { text: string; payoffClassName?: string }) {
  const m = /^(.+?[.!?])\s+(.+)$/.exec(text);
  if (!m) return <KeepHyphenated text={text} />;
  return (
    <>
      <KeepHyphenated text={m[1]!} /> <span className={payoffClassName}>{<KeepHyphenated text={m[2]!} />}</span>
    </>
  );
}
