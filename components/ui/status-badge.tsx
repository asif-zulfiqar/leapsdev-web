import { Chip } from "./chip";

/**
 * Product status ("Private beta", "Coming soon"). Available-now states are a solid cobalt chip with the
 * live dot; "Coming soon" stays a neutral hairline chip so it never reads as a shipped product.
 */
export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const upcoming = /soon/i.test(status);
  return (
    <Chip size="sm" variant={upcoming ? "neutral" : "solid"} live={!upcoming} className={className}>
      {status}
    </Chip>
  );
}
