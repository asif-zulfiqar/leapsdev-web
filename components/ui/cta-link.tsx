import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Cta } from "@/content/types";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { SmartLink } from "./smart-link";

const arrowClass = "size-4 transition-[translate] duration-200 ease-out motion-safe:group-hover/button:translate-x-0.5";

/**
 * A content Cta as a link: a Button in the Cta's variant, or a plain underlined text link for "link".
 * External links get an outward arrow. A primary that opens another page gets an arrow, unless a leading icon
 * is passed as children.
 */
export function CtaLink({
  cta,
  size = "md",
  className,
  children,
}: {
  cta: Cta;
  size?: "sm" | "md" | "lg";
  className?: string;
  children?: React.ReactNode; // optional leading icon
}) {
  const { variant = "primary" } = cta;

  if (variant === "link") {
    return (
      <SmartLink
        href={cta.href}
        external={cta.external}
        className={cn(
          "group/button inline-flex items-center gap-2 text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] transition-[text-decoration-color] duration-200 hover:decoration-current",
          className,
        )}
      >
        {cta.label}
        <ArrowRight aria-hidden className={arrowClass} />
      </SmartLink>
    );
  }

  const Arrow = cta.external ? ArrowUpRight : variant === "primary" && !children && !cta.href.startsWith("#") ? ArrowRight : null;
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <SmartLink href={cta.href} external={cta.external}>
        {children}
        {cta.label}
        {Arrow ? <Arrow aria-hidden className={arrowClass} /> : null}
      </SmartLink>
    </Button>
  );
}
