import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Props for every link that leaves the page (official EioS website etc.).
 * `noopener` without `noreferrer`, so the official site can attribute
 * visits that come from the book.
 */
export const newTabProps = {
  target: "_blank",
  rel: "noopener",
} as const;

/** Line arrow plus a screen-reader hint, appended inside external links. */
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
