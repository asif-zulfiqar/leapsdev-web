import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

/**
 * Magic UI shimmer-button, adapted:
 * - brand tokens instead of hex defaults
 * - ShimmerLink: the same look on an <a> (CTAs here are links, not buttons)
 * - own --shimmer-radius var (the original reused --radius, which shadcn owns)
 */
type ShimmerOwnProps = {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
};

const shimmerVars = ({
  shimmerColor = "var(--color-white)",
  shimmerSize = "0.05em",
  shimmerDuration = "3s",
  borderRadius = "9999px",
  background = "var(--color-brand-700)",
}: ShimmerOwnProps) =>
  ({
    "--spread": "90deg",
    "--shimmer-color": shimmerColor,
    "--shimmer-radius": borderRadius,
    "--speed": shimmerDuration,
    "--cut": shimmerSize,
    "--bg": background,
  }) as CSSProperties;

const shimmerClass = cn(
  "group relative z-0 inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden [border-radius:var(--shimmer-radius)] border border-white/15 px-6 py-3 font-semibold whitespace-nowrap text-white [background:var(--bg)]",
  "transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
);

function ShimmerLayers({ children }: { children?: React.ReactNode }) {
  return (
    <>
      {/* spark container */}
      <span aria-hidden className="@container-[size] absolute inset-0 -z-30 overflow-visible blur-[2px]">
        {/* spark */}
        <span className="animate-shimmer-slide absolute inset-0 aspect-[1] h-[100cqh] rounded-none [mask:none]">
          {/* spark before */}
          <span className="animate-spin-around absolute -inset-full w-auto [translate:0_0] rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
        </span>
      </span>
      {children}
      {/* Highlight */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 size-full [border-radius:var(--shimmer-radius)]",
          "shadow-[inset_0_-8px_10px_color-mix(in_oklab,var(--color-white)_12%,transparent)]",
          "transform-gpu transition-all duration-300 ease-in-out",
          "group-hover:shadow-[inset_0_-6px_10px_color-mix(in_oklab,var(--color-white)_25%,transparent)]",
          "group-active:shadow-[inset_0_-10px_10px_color-mix(in_oklab,var(--color-white)_25%,transparent)]",
        )}
      />
      {/* backdrop */}
      <span aria-hidden className="absolute inset-(--cut) -z-20 [border-radius:var(--shimmer-radius)] [background:var(--bg)]" />
    </>
  );
}

export interface ShimmerButtonProps extends ShimmerOwnProps, ComponentPropsWithoutRef<"button"> {}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  ({ shimmerColor, shimmerSize, borderRadius, shimmerDuration, background, className, children, style, ...props }, ref) => (
    <button
      ref={ref}
      style={{ ...shimmerVars({ shimmerColor, shimmerSize, borderRadius, shimmerDuration, background }), ...style }}
      className={cn(shimmerClass, className)}
      {...props}
    >
      <ShimmerLayers>{children}</ShimmerLayers>
    </button>
  ),
);
ShimmerButton.displayName = "ShimmerButton";

export interface ShimmerLinkProps extends ShimmerOwnProps, ComponentPropsWithoutRef<"a"> {}

export const ShimmerLink = React.forwardRef<HTMLAnchorElement, ShimmerLinkProps>(
  ({ shimmerColor, shimmerSize, borderRadius, shimmerDuration, background, className, children, style, ...props }, ref) => (
    <a
      ref={ref}
      style={{ ...shimmerVars({ shimmerColor, shimmerSize, borderRadius, shimmerDuration, background }), ...style }}
      className={cn(shimmerClass, className)}
      {...props}
    >
      <ShimmerLayers>{children}</ShimmerLayers>
    </a>
  ),
);
ShimmerLink.displayName = "ShimmerLink";
