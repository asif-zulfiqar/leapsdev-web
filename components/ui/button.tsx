import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/**
 * LeapsDev buttons.
 * - default (primary): brand-700 + white text (5.2:1). Hover is ink-800 on light
 *   sections and a darker teal on dark ones (see --primary-hover in globals.css).
 * - secondary: surface + 1px border, reads on every tone.
 * Focus is a solid 2px ring-colored outline everywhere.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-control border border-transparent font-sans font-semibold whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 ease-out-quart select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        secondary:
          "border-border bg-card text-foreground hover:bg-muted aria-expanded:bg-muted dark:hover:bg-foreground/10",
        outline:
          "border-border bg-transparent text-foreground hover:bg-muted aria-expanded:bg-muted dark:hover:bg-foreground/10",
        ghost: "text-foreground hover:bg-muted aria-expanded:bg-muted dark:hover:bg-foreground/10",
        destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "h-auto px-0 text-link underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 text-small",
        xs: "h-7 gap-1 rounded-md px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 px-3.5 text-small",
        lg: "h-12 px-6 text-body",
        icon: "size-11",
        "icon-xs": "size-7 rounded-md [&_svg:not([class*='size-'])]:size-3",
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
