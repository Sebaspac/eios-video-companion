// Based on the "Book" pattern from Vercel Geist (MIT), via 21st.dev.
import type { CSSProperties } from "react";
import Image from "next/image";

import { WithBookTitle } from "@/components/brand/book-title";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

// The cover raster is only 356x566 (178x283 @2x); keep it at 300px wide or less.
const COVER_SRC = "/brand/cover-angst-und-weg.webp";

const SIZES = {
  lg: {
    width: "w-[220px] sm:w-[250px] lg:w-[300px]",
    depth: "[--book-depth:22px] sm:[--book-depth:28px]",
    sizes: "(min-width: 640px) 300px, 66vw",
    frame: "max-w-[460px]",
    stage:
      "perspective-[1100px] perspective-origin-[calc(100%_+_250px)_calc(100%_+_170px)] motion-safe:pointer-fine:hover:perspective-origin-[calc(100%_+_250px)_50%]",
  },
  sm: {
    width: "w-[180px] sm:w-[220px]",
    depth: "[--book-depth:16px] sm:[--book-depth:20px]",
    sizes: "(min-width: 640px) 220px, 180px",
    frame: "max-w-[276px] sm:max-w-[337px]",
    stage:
      "perspective-[900px] perspective-origin-[calc(100%_+_220px)_calc(100%_+_150px)] motion-safe:pointer-fine:hover:perspective-origin-[calc(100%_+_220px)_50%]",
  },
} as const;

const HINGE_GRADIENT =
  "linear-gradient(90deg, rgba(10,10,10,0.07) 0%, rgba(10,10,10,0) 30%, rgba(10,10,10,0) 48%, rgba(10,10,10,0.09) 55%, rgba(10,10,10,0.02) 58%, rgba(255,255,255,0.5) 61%, rgba(255,255,255,0) 100%)";

const SHEEN_GRADIENT =
  "linear-gradient(118deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 42%, rgba(10,10,10,0) 68%, rgba(10,10,10,0.035) 100%)";

const PAGES_RIGHT: CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, rgba(11,59,56,0.02) 0%, rgba(11,59,56,0.1) 100%), repeating-linear-gradient(90deg, var(--paper) 0 2px, var(--line) 2px 3px)",
};
const PAGES_BOTTOM: CSSProperties = {
  backgroundImage:
    "linear-gradient(180deg, rgba(11,59,56,0.06) 0%, rgba(11,59,56,0.16) 100%), repeating-linear-gradient(180deg, var(--paper) 0 2px, var(--line) 2px 3px)",
};

const PANEL_LIGHT =
  "bg-[radial-gradient(70%_60%_at_50%_35%,rgba(255,255,255,0.75),transparent)]";

type BookMockupProps = {
  size?: "lg" | "sm";
  priority?: boolean;
  /** Wraps the book in a panel with the cover caption. */
  framed?: boolean;
  className?: string;
};

export function BookMockup({
  size = "lg",
  priority = false,
  framed = false,
  className,
}: BookMockupProps) {
  const config = SIZES[size];

  if (!framed) {
    return (
      <Book
        size={size}
        className={cn(config.width, className)}
        priority={priority}
      />
    );
  }

  return (
    <figure className={cn("mx-auto w-full", config.frame, className)}>
      <div className="relative pb-[17.39%]">
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-[12.85%] bottom-0 rounded-xl bg-teal-soft",
            PANEL_LIGHT,
          )}
        />
        <Book
          size={size}
          className="relative z-10 mx-auto w-[65.22%]"
          priority={priority}
        />
      </div>
      <figcaption className="mt-4 text-center text-caption text-ink-muted">
        <WithBookTitle text={content.hero.coverCaption} />
      </figcaption>
    </figure>
  );
}

function Book({
  size,
  className,
  priority,
}: {
  size: "lg" | "sm";
  className?: string;
  priority: boolean;
}) {
  const config = SIZES[size];

  return (
    <div
      className={cn(
        "group/book relative transition-[perspective-origin] duration-600 ease-out-expo",
        config.stage,
        config.depth,
        className,
      )}
    >
      {/* Fine pointers only: touch keeps :hover after a tap and would leave the book turned. */}
      <div
        className="relative transition-transform duration-600 ease-out-expo motion-safe:pointer-fine:group-hover/book:-rotate-y-16"
        style={{ transformStyle: "preserve-3d" }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 shadow-lift"
          style={{
            transform: "translateZ(calc(-1 * var(--book-depth) - 1px))",
          }}
        />
        <div className="relative aspect-[178/283] overflow-hidden bg-paper">
          <Image
            src={COVER_SRC}
            alt={content.hero.coverAlt}
            fill
            sizes={config.sizes}
            preload={priority}
            fetchPriority={priority ? "high" : undefined}
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[10%]"
            style={{ backgroundImage: HINGE_GRADIENT }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: SHEEN_GRADIENT }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 inset-ring inset-ring-line"
          />
        </div>

        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-[calc(100%-1px)] w-(--book-depth) origin-left"
          style={{ ...PAGES_RIGHT, transform: "rotateY(90deg)" }}
        />
        <span
          aria-hidden="true"
          className="absolute top-[calc(100%-1px)] right-px left-0 h-(--book-depth) origin-top"
          style={{ ...PAGES_BOTTOM, transform: "rotateX(-90deg)" }}
        />
      </div>
    </div>
  );
}
