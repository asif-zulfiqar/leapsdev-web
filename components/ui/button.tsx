import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/**
 * LeapsDev buttons (DESIGN-BRIEF §3): full pills.
 * - default (primary): ink on light, linen on dark (follows the section's data-tone).
 * - cobalt: the one accent CTA per screen. Solid cobalt, white text. Never outlined.
 * - secondary: a quiet surface with a hairline border in the tone's own grey.
 * - ghost / link: text only. Links are ink with an underline, never cobalt text.
 * Focus is a solid 2px ring in the tone's foreground (cobalt is never an outline).
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-transparent font-sans font-medium tracking-[-0.005em] whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-out-quart select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        cobalt: "bg-highlight text-highlight-foreground hover:bg-[color-mix(in_oklab,var(--color-cobalt)_88%,var(--color-ink))]",
        secondary:
          "border-border bg-card text-foreground hover:bg-muted aria-expanded:bg-muted dark:bg-transparent dark:hover:bg-carbon",
        outline:
          "border-border bg-transparent text-foreground hover:bg-muted aria-expanded:bg-muted",
        ghost: "text-foreground hover:bg-muted aria-expanded:bg-muted",
        destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "h-auto rounded-none px-0 text-link underline decoration-current/30 underline-offset-[5px] hover:decoration-current",
      },
      size: {
        default: "h-10 px-[1.125rem] text-small",
        xs: "h-7 gap-1 px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 px-3.5 text-[0.875rem]",
        lg: "h-12 px-6 text-body",
        icon: "size-10",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    // Text links never get button padding or height, whatever the size.
    compoundVariants: [{ variant: "link", class: "h-auto px-0" }],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
