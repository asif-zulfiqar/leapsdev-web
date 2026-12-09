import { cn } from "@/lib/utils";
import { KeepHyphenated } from "./keep-hyphenated";

type SectionHeadingProps = {
  /** id for the H2, so the <section> can reference it with aria-labelledby. */
  id: string;
  title: string;
  lede?: string;
  /** lg+: the H2 on the left, lede (and children) on the right, bottom-aligned. */
  split?: boolean;
  className?: string;
  children?: React.ReactNode;
};

/** A plain H2 (no eyebrow, BRIEF §3), left-aligned, with an optional lede. */
export function SectionHeading({ id, title, lede, split = false, className, children }: SectionHeadingProps) {
  const aside = lede || children;
  return (
    <header className={cn(split ? "grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10" : "flex max-w-3xl flex-col gap-5", className)}>
      <h2 id={id} className={cn("max-w-[18ch] text-h2 text-foreground", split && "lg:col-span-7")}>
        <KeepHyphenated text={title} />
      </h2>
      {aside ? (
        <div className={cn("flex flex-col items-start gap-5", split && "lg:col-span-5 lg:pb-1")}>
          {lede ? <p className="max-w-prose text-lede text-muted-foreground">{lede}</p> : null}
          {children}
        </div>
      ) : null}
    </header>
  );
}
