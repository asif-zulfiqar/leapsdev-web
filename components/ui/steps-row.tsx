import { cn } from "@/lib/utils";

const COLS = { 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4", 5: "sm:grid-cols-2 lg:grid-cols-5", 6: "sm:grid-cols-2 lg:grid-cols-3" } as const;

/** A real sequence in columns: big stone numerals over a hairline (the homepage's API-key-to-first-call row). */
export function StepsRow({ items, className }: { items: { title: string; body: string }[]; className?: string }) {
  const cols = COLS[items.length as keyof typeof COLS] ?? COLS[4];
  return (
    <ol className={cn("grid grid-cols-1 gap-x-8 gap-y-10 lg:gap-y-16", cols, className)}>
      {items.map((step, i) => (
        <li key={step.title} className="flex gap-6 border-t border-border pt-6 sm:flex-col sm:gap-10">
          <span aria-hidden className="w-10 shrink-0 font-display text-[3.5rem] leading-[0.8] font-medium tracking-[-0.04em] text-quiet tabular-nums">
            {i + 1}
          </span>
          <div>
            <h3 className="text-h3 text-foreground">{step.title}</h3>
            <p className="mt-2 max-w-[36ch] text-body text-muted-foreground">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
