import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/**
 * The one button of the site: full pills in three variants and three sizes. Links use it through `asChild`
 * (see CtaLink); `icon` makes it a circle for icon-only buttons.
 * - primary: the main action, at most one per view. Signal gradient, glow and sheen (btn-primary in globals.css).
 *   Not on signal panels, where it would disappear: the lead button there is secondary.
 * - secondary: solid and flat. Paper on dark, ink on light (follows the section's data-tone).
 * - ghost: transparent with a hairline, the only bordered button.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-sans font-medium tracking-[-0.005em] whitespace-nowrap transition-[background-color,background-position,border-color,color,box-shadow,translate,scale] duration-200 ease-out select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "btn-primary focus-visible:outline-signal-ring",
        secondary:
          "bg-btn-solid text-btn-solid-foreground hover:bg-btn-solid-hover hover:shadow-[0_8px_32px_-6px_var(--btn-solid-glow)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus-visible:outline-ring",
        ghost:
          "border border-btn-hairline bg-btn-ghost text-foreground hover:bg-btn-ghost-hover aria-expanded:bg-btn-ghost-hover motion-safe:active:scale-[0.98] focus-visible:outline-ring",
      },
      size: {
        sm: "h-9 px-4 text-[0.875rem]",
        md: "h-10 px-[1.125rem] text-small",
        lg: "h-12 px-6 text-body",
      },
      icon: { true: "px-0", false: "" },
    },
    compoundVariants: [
      { icon: true, size: "sm", class: "w-9" },
      { icon: true, size: "md", class: "w-10" },
      { icon: true, size: "lg", class: "w-12" },
    ],
    defaultVariants: { variant: "primary", size: "md", icon: false },
  }
)

type ButtonVariants = VariantProps<typeof buttonVariants>

/** The button's look for an element that is only a part of a control, e.g. the mic inside the talk pill. */
function buttonClass({ className, ...variants }: ButtonVariants & { className?: string }) {
  return cn(buttonVariants(variants), className)
}

function Button({
  className,
  variant = "primary",
  size = "md",
  icon = false,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & ButtonVariants & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={buttonClass({ variant, size, icon, className })}
      {...props}
    />
  )
}

export { Button, buttonClass }
