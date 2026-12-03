import type { Cta } from "@/content/types";
import { cn } from "@/lib/utils";
import { Button } from "./button";

/** Renders a content Cta as a link styled as a button. */
export function CtaLink({
  cta,
  size = "default",
  className,
  children,
}: {
  cta: Cta;
  size?: "default" | "sm" | "lg";
  className?: string;
  children?: React.ReactNode; // optional leading/trailing icon
}) {
  const variant = cta.variant === "secondary" ? "secondary" : "default";
  return (
    <Button asChild variant={variant} size={size} className={cn(className)}>
      <a
        href={cta.href}
        {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {cta.label}
      </a>
    </Button>
  );
}
