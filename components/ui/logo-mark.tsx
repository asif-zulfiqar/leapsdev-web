import { cn } from "@/lib/utils";

/** The LeapsDev arrows mark (same paths as app/icon.svg), drawn in currentColor. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("size-8", className)}>
      <g fill="none" stroke="currentColor" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="miter">
        <path d="M21 8.5H40.5V27.5" />
        <path d="M8 20H27V39" />
      </g>
    </svg>
  );
}
