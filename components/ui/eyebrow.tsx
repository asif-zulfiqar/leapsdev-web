import { cn } from "@/lib/utils";

/**
 * Mono label above a heading (DESIGN-BRIEF §4), stored in sentence case and uppercased with CSS so screen
 * readers read words, not letters. Use it only where the label adds information (a product, a step, a
 * state), not above every heading. A leading two-digit number ("01 Our stack") marks a real sequence:
 * the number in the tone's foreground, then the label in its muted grey.
 */
export function Eyebrow({ className, children, as: Tag = "p" }: { className?: string; children: React.ReactNode; as?: "p" | "span" }) {
  const match = typeof children === "string" ? /^(\d{2})\s+(.+)$/.exec(children) : null;
  return (
    <Tag className={cn("label-mono inline-flex items-center gap-3 text-muted-foreground", className)}>
      {match ? (
        <>
          <span className="text-foreground">{match[1]}</span>
          <span>{match[2]}</span>
        </>
      ) : (
        children
      )}
    </Tag>
  );
}

/** "01 Label": the eyebrow text for the nth section of a template (1-based). */
export const numbered = (n: number, label: string) => `${String(n).padStart(2, "0")} ${label}`;
