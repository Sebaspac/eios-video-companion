import { cn } from "@/lib/utils";

/**
 * The red bar from the EioS logo (the i-dot that breaks the frame).
 * The only colour signal in the system: use it for the primary action,
 * the active step and the closing frame, never as a large area.
 */
export function SignalMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block h-5 w-[5px] shrink-0 bg-signal", className)}
    />
  );
}
