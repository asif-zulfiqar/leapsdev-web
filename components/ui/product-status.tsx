import { productsCopy } from "@/content/products";
import type { ProductStatus as Status } from "@/content/types";
import { cn } from "@/lib/utils";

/** Product status as plain text (no pill). Private beta gets the one teal dot; coming soon stays muted. */
export function ProductStatus({ status, className }: { status: Status; className?: string }) {
  const beta = status === "private-beta";
  return (
    <span className={cn("inline-flex items-center gap-2 text-label", beta ? "text-foreground" : "text-muted-foreground", className)}>
      {beta ? <span aria-hidden className="size-1.5 rounded-full bg-brand-300" /> : null}
      {productsCopy.statusLabel[status]}
    </span>
  );
}
