import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/**
 * shadcn/ui Button, re-tuned to the EioS system (v2, elegant/light):
 * primary = ink with white type, soft 12px radius, 44px minimum target,
 * deep-teal hover. `signal` marks the page's primary action: its icon
 * (arrow) turns app-teal — at most one per screen.
 */
const buttonVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-2.5 rounded-md font-sans font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out-quart active:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.125em]",
  {
    variants: {
      variant: {
        default: "bg-ink text-paper hover:bg-teal-deep",
        outline:
          "border border-line-strong bg-paper text-ink hover:border-teal-strong hover:bg-teal-soft",
        inverse: "bg-paper text-ink hover:bg-teal-soft",
        ghost: "text-ink hover:bg-teal-soft",
        link: "h-auto rounded-none px-0 text-ink underline decoration-teal decoration-2 underline-offset-[0.35em] hover:decoration-teal-strong",
      },
      size: {
        default: "h-11 px-5 text-[0.9375rem]",
        sm: "h-11 px-4 text-[0.875rem]",
        lg: "h-14 px-7 text-base",
        icon: "size-11",
      },
      signal: {
        true: "[&_svg]:text-teal",
        false: "",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: {
      variant: "default",
      size: "default",
      signal: false,
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  signal = false,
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
      className={cn(buttonVariants({ variant, size, signal, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
