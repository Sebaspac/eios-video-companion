import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Field surface shared by Input and SelectTrigger (EioS v2): white, 12px
 * radius, 1px line-field border (3:1 against white and teal-soft). Hover tints the border teal; keyboard
 * focus replaces the global outline with a teal-strong border plus a soft
 * 3px teal ring (one indicator, never both). aria-invalid turns only the
 * border red; aria-invalid comes later in Tailwind's variant order, so the
 * red border also wins over hover and focus.
 */
export const fieldSurface =
  "rounded-md border border-line-field bg-paper text-ink transition-[border-color,box-shadow] duration-200 ease-out-quart hover:border-teal-strong/60 focus-visible:border-teal-strong focus-visible:ring-3 focus-visible:ring-teal/30 focus-visible:outline-hidden disabled:border-line-strong aria-invalid:border-signal aria-invalid:focus-visible:border-signal aria-invalid:focus-visible:ring-signal/15"

/** shadcn/ui Input, EioS skin (see fieldSurface). */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldSurface,
        "h-12 w-full min-w-0 px-4 py-1 text-base file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink placeholder:text-ink-muted disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
