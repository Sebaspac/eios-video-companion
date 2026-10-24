import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/**
 * shadcn/ui Button, re-tuned to the EioS system rules (brand book p. 13):
 * primary = black with white type, square corners, 44px minimum target.
 * `signal` adds the red logo bar, flush with the top edge as in the wordmark — at most one per screen.
 * Like the logo's i-bar over its stem, the bar's left edge sits on the label's
 * first letter: it uses the size's inline padding, and signal buttons align
 * their label to the start so this also holds when they are full width.
 */
const buttonVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-2.5 font-sans font-medium whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 ease-out-quart active:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.125em]",
  {
    variants: {
      variant: {
        default: "bg-ink text-paper hover:bg-ink-soft",
        outline:
          "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
        inverse: "bg-paper text-ink hover:bg-surface-muted",
        ghost: "text-ink hover:bg-surface-muted",
        link: "h-auto px-0 text-ink underline decoration-1 underline-offset-[0.3em] hover:decoration-2",
      },
      size: {
        default: "h-11 px-5 text-[0.9375rem]",
        sm: "h-11 px-4 text-[0.875rem]",
        lg: "h-14 px-7 text-base",
        icon: "size-11",
      },
      signal: {
        // Height stops ~4px above the label's cap height, like the logo's i-bar
        // above its stem; hidden while a request is pending (aria-busy).
        true: "before:pointer-events-none before:absolute before:top-0 before:left-5 before:h-3 before:w-[5px] before:bg-signal before:content-[''] aria-busy:before:opacity-0",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "link", className: "h-auto px-0" },
      { signal: true, size: "default", className: "justify-start before:left-5" },
      { signal: true, size: "sm", className: "justify-start before:left-4" },
      { signal: true, size: "lg", className: "justify-start before:left-7 before:h-[17px]" },
    ],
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
