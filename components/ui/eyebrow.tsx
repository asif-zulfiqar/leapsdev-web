import { cn } from "@/lib/utils";

/**
 * The one quiet label a section may carry above its heading (REDESIGN-V2 §2): Inter 14px, sentence case,
 * the tone's muted grey (ash on light, stone on dark). No pill, no mono, no uppercase, no step numbers.
 * Use it only where the label tells the reader something the heading doesn't.
 */
export function Eyebrow({
  className,
  children,
  as: Tag = "p",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "p" | "span" | "h2" | "h3";
}) {
  // Legacy "01 Label" strings (numbered() below) render as the label alone: step numbers are decoration.
  const label = typeof children === "string" ? children.replace(/^\d{2}\s+/, "") : children;
  return <Tag className={cn("font-sans text-eyebrow font-normal text-muted-foreground", className)}>{label}</Tag>;
}

/** Legacy: "01 Label" for the nth section of a template. Eyebrow drops the number when it renders. */
export const numbered = (n: number, label: string) => `${String(n).padStart(2, "0")} ${label}`;
