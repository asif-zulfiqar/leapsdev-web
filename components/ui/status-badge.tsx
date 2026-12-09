import { cn } from "@/lib/utils";

/**
 * Product status ("Private beta", "Coming soon"). Available-now states get the teal live dot;
 * "Coming soon" stays muted so it never reads as a shipped product.
 */
export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const upcoming = /soon/i.test(status);
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] leading-4 font-semibold whitespace-nowrap",
        upcoming ? "border-white/15 bg-white/[0.05] text-muted-foreground" : "border-brand-300/50 bg-brand-600/20 text-brand-300",
        className,
      )}
    >
      {upcoming ? null : (
        <span aria-hidden className="relative flex size-1.5">
          <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-70 motion-safe:animate-ping" />
          <span className="relative inline-flex size-1.5 rounded-full bg-brand-300" />
        </span>
      )}
      {status}
    </span>
  );
}
