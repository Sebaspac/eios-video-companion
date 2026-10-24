import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * shadcn/ui Input, EioS skin: white field, thin black frame, square.
 * Focus = the global red outline only (the border stays ink, so the outline
 * is the single red shape); a red border marks the error state (aria-invalid).
 */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 border border-ink bg-paper px-4 py-1 text-base text-ink transition-[border-color] duration-200 ease-out-quart selection:bg-ink selection:text-paper file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink placeholder:text-ink-muted disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-signal",
        className
      )}
      {...props}
    />
  )
}

export { Input }
