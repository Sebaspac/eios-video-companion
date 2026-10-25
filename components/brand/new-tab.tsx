import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

/** No `noreferrer`, so the official site can still attribute visits from this page. */
export const newTabProps = {
  target: "_blank",
  rel: "noopener",
} as const;

export function NewTabIndicator({ className }: { className?: string }) {
  return (
    <>
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={1.75}
        className={cn("size-[1.05em] shrink-0", className)}
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}
