import * as React from "react";
import { cn } from "@/lib/utils";

/** Field styles shared by Input and SelectTrigger. */
export const fieldSurface =
  "rounded-md border border-line-field bg-paper text-ink transition-[border-color,box-shadow] duration-200 ease-out-quart hover:border-teal-strong/60 focus-visible:border-teal-strong focus-visible:ring-3 focus-visible:ring-teal/30 focus-visible:outline-hidden disabled:border-line-strong aria-invalid:border-signal aria-invalid:focus-visible:border-signal aria-invalid:focus-visible:ring-signal/15";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldSurface,
        "h-12 w-full min-w-0 px-4 py-1 text-base file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink placeholder:text-ink-muted disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
