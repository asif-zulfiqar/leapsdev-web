import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

/**
 * LeapsDev buttons (BRIEF §3): rectangular, 8px radius, no glow.
 * - default (primary): off-white fill, ink text
 * - secondary / outline: 1px hairline, transparent
 * - ghost: no border (menus, icon buttons)
 * - link: text + arrow, teal on hover
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-control border border-transparent font-sans font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-white",
        secondary: "border-border-strong bg-transparent text-foreground hover:border-foreground/40 hover:bg-white/[0.04]",
        outline: "border-border-strong bg-transparent text-foreground hover:border-foreground/40 hover:bg-white/[0.04]",
        ghost: "text-foreground hover:bg-white/[0.06] aria-expanded:bg-white/[0.06]",
        destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "h-auto rounded-sm px-0 text-foreground underline-offset-4 hover:text-link",
      },
      size: {
        default: "h-11 px-5 text-small",
        sm: "h-9 px-3.5 text-small",
        lg: "h-12 px-6 text-body",
        icon: "size-10",
        "icon-sm": "size-9",
      },
    },
    // Text links never get button padding or height, whatever the size.
    compoundVariants: [{ variant: "link", class: "h-auto px-0" }],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
