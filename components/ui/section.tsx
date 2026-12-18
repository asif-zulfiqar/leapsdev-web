import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = Omit<React.ComponentProps<"section">, "children"> & {
  /** light: linen page · paper: lifted light surface · dark: ink. Everything inside follows the tone. */
  tone?: "light" | "paper" | "dark";
  /** Vertical rhythm: default is the full section step; tight halves it (strips, bands). */
  spacing?: "default" | "tight" | "none";
  /** Wrap the children in the page Container (default true). */
  contained?: boolean;
  containerClassName?: string;
  children: React.ReactNode;
};

/**
 * One homepage or template section (DESIGN-BRIEF §7). Sets data-tone so tokens, buttons and chips
 * follow it, and owns the vertical rhythm so sections never stack their own padding.
 */
export function Section({
  tone = "light",
  spacing = "default",
  contained = true,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-tone={tone}
      className={cn(
        "relative isolate",
        spacing === "default" && "py-section",
        spacing === "tight" && "py-[calc(var(--spacing-section)/2)]",
        className,
      )}
      {...props}
    >
      {contained ? <Container className={containerClassName}>{children}</Container> : children}
    </section>
  );
}
