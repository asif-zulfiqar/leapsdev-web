/**
 * Renders text so a hyphenated word ("30-min", "follow-up") never breaks at its hyphen:
 * each such word is wrapped in a nowrap span. Plain markup, no invisible characters, so the
 * server HTML and the client render always match (no hydration mismatch).
 */
export function KeepHyphenated({ text }: { text: string }) {
  const parts = text.split(/(\S+-\S+)/);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
