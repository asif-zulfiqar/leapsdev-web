import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = {
  id?: string;
  /** id of the heading that names this section (aria-labelledby). */
  labelledBy?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
};

/** A page section: a full-width hairline on top (BRIEF §3), section padding, page container. */
export function Section({ id, labelledBy, className, containerClassName, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("border-t border-border", className)}>
      <Container className={cn("py-section", containerClassName)}>{children}</Container>
    </section>
  );
}
