import { cn } from "@/lib/utils";

/**
 * Mono eyebrow (BRIEF §3), stored in sentence case and uppercased with CSS so screen readers read words,
 * not letters. A leading two-digit number ("01 Our stack") becomes the section number: teal, with a short
 * rule between it and the label. Without a number a small dot leads instead.
 */
export function Eyebrow({ className, children, as: Tag = "p" }: { className?: string; children: React.ReactNode; as?: "p" | "span" }) {
  const match = typeof children === "string" ? /^(\d{2})\s+(.+)$/.exec(children) : null;
  return (
    <Tag className={cn("inline-flex items-center gap-2.5 font-mono text-eyebrow font-medium uppercase", className)}>
      {match ? (
        <>
          <span className="text-link">{match[1]}</span>
          <span aria-hidden className="h-px w-6 bg-current opacity-30" />
          <span className="text-muted-foreground">{match[2]}</span>
        </>
      ) : (
        <>
          <span aria-hidden className="size-1.5 rounded-full bg-brand-600 dark:bg-brand-300" />
          <span className="text-link">{children}</span>
        </>
      )}
    </Tag>
  );
}

/** "01 Label": the eyebrow text for the nth section of a template (1-based). */
export const numbered = (n: number, label: string) => `${String(n).padStart(2, "0")} ${label}`;
