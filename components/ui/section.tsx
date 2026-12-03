import { cn } from "@/lib/utils";
import { Container } from "./container";

export type Tone = "paper" | "white" | "tint" | "dark";

type SectionProps = {
  id?: string;
  /** Sets data-tone: every semantic color inside (background, card, border, muted…) follows. */
  tone?: Tone;
  /** id of the heading that names this section (aria-labelledby). */
  labelledBy?: string;
  /** Wrap children in the page Container (default true). */
  contained?: boolean;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
};

export function Section({
  id,
  tone = "paper",
  labelledBy,
  contained = true,
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      data-tone={tone}
      aria-labelledby={labelledBy}
      className={cn("relative py-section", className)}
    >
      {contained ? <Container className={containerClassName}>{children}</Container> : children}
    </section>
  );
}
