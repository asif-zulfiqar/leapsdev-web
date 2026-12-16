import { cn } from "@/lib/utils";

/**
 * The Inference page's frame: every section sits between two hairlines that run the length of the page,
 * is opened by a full-width rule, and marks the crossings with a small plus. The page is a shade darker
 * than the rest of the site.
 */
export function FrameSection({
  children,
  className,
  innerClassName,
  first,
  ...props
}: React.ComponentPropsWithoutRef<"section"> & { innerClassName?: string; first?: boolean }) {
  return (
    <section data-tone="dark" className={cn("relative bg-black/30", !first && "border-t border-white/[0.08]", className)} {...props}>
      <div className={cn("relative mx-auto w-full max-w-page px-5 sm:border-x sm:border-white/[0.08] md:px-8", innerClassName)}>
        {first ? null : (
          <>
            <Cross className="-top-[5px] -left-[5px]" />
            <Cross className="-top-[5px] -right-[5px]" />
          </>
        )}
        {children}
      </div>
    </section>
  );
}

function Cross({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 9 9" className={cn("absolute hidden size-[9px] text-white/35 sm:block", className)}>
      <path d="M4.5 0V9M0 4.5H9" stroke="currentColor" strokeWidth={1} />
    </svg>
  );
}

/** Section heading: a code-comment label in mono, then the title. */
export function InfHead({ id, eyebrow, title, lede, className }: { id: string; eyebrow?: string; title: React.ReactNode; lede?: string; className?: string }) {
  return (
    <div className={cn("flex max-w-3xl flex-col gap-5", className)}>
      {eyebrow ? (
        <p className="font-mono text-[13px] text-brand-300">
          <span className="text-white/35">{"// "}</span>
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="text-[clamp(2.125rem,4.2vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-white">
        {title}
      </h2>
      {lede ? <p className="max-w-[38rem] text-lede text-white/65">{lede}</p> : null}
    </div>
  );
}
