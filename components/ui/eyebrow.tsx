import { cn } from "@/lib/utils";

/**
 * Mono, uppercase, 12px, 0.12em (BRIEF §3). Copy is stored in sentence case and
 * uppercased with CSS, so screen readers don't spell it out letter by letter.
 */
export function Eyebrow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-eyebrow font-medium text-link uppercase",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-brand-600 dark:bg-brand-300" />
      {children}
    </p>
  );
}
