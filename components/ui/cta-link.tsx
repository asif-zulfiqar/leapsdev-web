import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Cta } from "@/content/types";
import { Button } from "./button";
import { SmartLink } from "./smart-link";

/**
 * A content Cta rendered as a button-styled link. Link-style CTAs get an arrow; external ones an outward arrow.
 * `accent` turns a primary CTA into the solid cobalt one (one per screen, DESIGN-BRIEF §3).
 */
export function CtaLink({
  cta,
  size = "default",
  accent = false,
  className,
  children,
}: {
  cta: Cta;
  size?: "default" | "sm" | "lg";
  accent?: boolean;
  className?: string;
  children?: React.ReactNode; // optional leading icon
}) {
  const variant =
    cta.variant === "secondary" ? "secondary" : cta.variant === "link" ? "link" : accent ? "cobalt" : "default";
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <SmartLink href={cta.href} external={cta.external}>
        {children}
        {cta.label}
        {variant === "link" ? (
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5" />
        ) : cta.external ? (
          <ArrowUpRight aria-hidden className="size-4" />
        ) : null}
      </SmartLink>
    </Button>
  );
}
