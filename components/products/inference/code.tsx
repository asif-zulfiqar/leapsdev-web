import { cn } from "@/lib/utils";

/**
 * A tiny highlighter for the page's snippets, in the homepage code window's greys: strings light, env vars
 * and keywords lightest, everything else stone. Enough for short samples; not a real parser.
 */
const TOKEN =
  /("(?:[^"\\]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\$[A-Z_]+|(?:#|\/\/).*$|\b(?:import|from|const|await|for|of|in|new|async|print|curl|POST|true|True|false)\b)/g;

function tone(t: string) {
  if (t.startsWith('"') || t.startsWith("'")) return "text-fog";
  if (t.startsWith("$")) return "text-foreground";
  if (t.startsWith("#") || t.startsWith("//")) return "text-muted-foreground";
  return "font-medium text-foreground";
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

/** A short snippet. `numbered` adds a line gutter. Long lines scroll inside it, never the page. */
export function Code({ lines, numbered, className }: { lines: string[]; numbered?: boolean; className?: string }) {
  return (
    <pre className={cn("overflow-x-auto font-mono text-[0.75rem] leading-[1.75] text-muted-foreground sm:text-small", className)}>
      <code className="grid">
        {lines.map((l, i) => (
          <span key={i} className="flex">
            {numbered ? <span aria-hidden className="mr-4 w-5 shrink-0 text-right text-stone/50 tabular-nums select-none">{i + 1}</span> : null}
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
