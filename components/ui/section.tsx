import { cn } from "@/lib/utils";
import { Container } from "./container";

/** REDESIGN-V2 §2 surfaces. linen: the page · paper: the lifted light surface · ink: dark. */
export type SectionTone = "paper" | "linen" | "ink";

/** data-tone values the token layer in app/globals.css understands. */
const TONE: Record<SectionTone, "paper" | "light" | "dark"> = { paper: "paper", linen: "light", ink: "dark" };

type SectionProps = Omit<React.ComponentProps<"section">, "children"> & {
  /** Everything inside follows the tone: text, borders, buttons, chips. */
  tone?: SectionTone;
  /**
   * Vertical padding. default: 160px desktop / 96px mobile, top and bottom. top / bottom: only that side
   * (for sections that bleed a visual into the next). none: the section sets its own.
   */
  padding?: "default" | "top" | "bottom" | "none";
  /** Content width. page: the 1200px column · wide: 1360px, for big product shots · full: no container. */
  width?: "page" | "wide" | "full";
  containerClassName?: string;
  children: React.ReactNode;
};

/**
 * One homepage or template section. Sets data-tone so tokens follow it, and owns the vertical rhythm so
 * sections never stack their own padding. Put an AtmosphereBg first inside it for a full-bleed backdrop.
 */
export function Section({
  tone = "linen",
  padding = "default",
  width = "page",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-tone={TONE[tone]}
      className={cn(
        "relative isolate",
        (padding === "default" || padding === "top") && "pt-section",
        (padding === "default" || padding === "bottom") && "pb-section",
        className,
      )}
      {...props}
    >
      {width === "full" ? (
        children
      ) : (
        <Container className={cn(width === "wide" && "max-w-wide", containerClassName)}>{children}</Container>
      )}
    </section>
  );
}
