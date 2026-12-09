import Image from "next/image";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  /** Text in the address bar. */
  label: string;
  /** A real product screenshot. Without one the frame stays empty: no fake UI inside (BRIEF §3). */
  screenshot?: { src: string; alt: string; width: number; height: number };
  className?: string;
};

/** A plain 12px browser window: 1px hairline, address bar, and either a real screenshot or nothing. */
export function BrowserFrame({ label, screenshot, className }: BrowserFrameProps) {
  return (
    <figure className={cn("overflow-hidden rounded-frame border border-border-strong bg-ink-900", className)}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full border border-border-strong" />
          ))}
        </span>
        <span className="mx-auto w-full max-w-xs truncate rounded-[0.375rem] border border-border bg-ink-950 px-3 py-1 text-center font-mono text-label text-muted-foreground">
          {label}
        </span>
        <span aria-hidden className="w-[2.625rem]" />
      </div>
      {screenshot ? (
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          className="block h-auto w-full"
        />
      ) : (
        <div aria-hidden className="aspect-[16/10] w-full" />
      )}
    </figure>
  );
}
