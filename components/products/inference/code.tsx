import { cn } from "@/lib/utils";

/**
 * A tiny highlighter for the page's illustrative snippets: strings in teal, env vars and keywords in
 * white, comments dim, everything else soft white. Enough for short samples; not a real parser.
 */
const TOKEN =
  /("(?:[^"\\]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\$[A-Z_]+|(?:#|\/\/).*$|\b(?:import|from|const|await|for|of|in|new|async|print|curl|POST|true|True|false)\b)/g;

function tone(t: string) {
  if (t.startsWith('"') || t.startsWith("'")) return "text-brand-300";
  if (t.startsWith("$")) return "text-white";
  if (t.startsWith("#") || t.startsWith("//")) return "text-white/35";
  return "text-white font-medium";
}

export function CodeLine({ line }: { line: string }) {
  const parts = line.split(TOKEN);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className={tone(part)}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** A short snippet in a dark well. `numbered` adds a line gutter. */
export function Code({ lines, numbered, className }: { lines: string[]; numbered?: boolean; className?: string }) {
  return (
    <pre className={cn("overflow-x-auto font-mono text-[12px] leading-[1.75] text-white/60 sm:text-[12.5px]", className)}>
      <code className="grid">
        {lines.map((l, i) => (
          <span key={i} className="flex">
            {numbered ? <span className="mr-4 w-5 shrink-0 text-right text-white/20 select-none">{i + 1}</span> : null}
            <span className="whitespace-pre">
              <CodeLine line={l} />
              {l === "" ? " " : null}
            </span>
          </span>
        ))}
      </code>
    </pre>
  );
}
