import type { CSSProperties } from "react";
import Image from "next/image";

import { WithBookTitle } from "@/components/brand/book-title";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

const COVER_SRC = "/brand/cover-angst-und-weg.webp";

/*
 * The cover raster is 356×566 (178×283 @2x). Never render it wider than
 * ~280 CSS px, or the low resolution starts to show.
 *
 * 3D model after the „Book“ pattern (Vercel Geist, via 21st.dev): a
 * preserve-3d body with the cover face at z=0 and the page block as real
 * right and bottom faces running back by --book-depth. At rest the cover
 * is not rotated (the raster stays crisp and square to the frame); the
 * vanishing point (perspective-origin) sits below right, so the page block
 * shows as a thin edge on the right (≈6px) and bottom (≈4px).
 * On hover the book turns (rotateY -16deg) and the vanishing point moves to
 * mid-height, so the turn reads as a clean trapezoid instead of a skew.
 * Everything that must move with the book (shadow, hinge, page faces) lives
 * inside the rotating body, so nothing stays behind as a ghost.
 */
const SIZES = {
  lg: {
    width: "w-[220px] sm:w-[250px] lg:w-[280px]",
    depth: "[--book-depth:20px] sm:[--book-depth:23px] lg:[--book-depth:26px]",
    sizes: "(min-width: 1024px) 280px, (min-width: 640px) 250px, 220px",
    // Frame = 1.45 × book width, so the book lands on the same widths as above.
    frame: "max-w-[320px] sm:max-w-[362px] lg:max-w-[406px]",
    stage:
      "perspective-[1100px] perspective-origin-[calc(100%_+_250px)_calc(100%_+_170px)] motion-safe:pointer-fine:hover:perspective-origin-[calc(100%_+_250px)_50%]",
    shadow:
      "shadow-[0_30px_60px_-30px_rgba(10,10,10,0.45),0_4px_3px_-3px_rgba(10,10,10,0.35)]",
  },
  sm: {
    width: "w-[180px]",
    depth: "[--book-depth:16px]",
    sizes: "180px",
    frame: "max-w-[261px]",
    stage:
      "perspective-[800px] perspective-origin-[calc(100%_+_200px)_calc(100%_+_140px)] motion-safe:pointer-fine:hover:perspective-origin-[calc(100%_+_200px)_50%]",
    shadow:
      "shadow-[0_22px_44px_-24px_rgba(10,10,10,0.45),0_4px_3px_-3px_rgba(10,10,10,0.3)]",
  },
} as const;

/* Soft spine shade at the edge, a fine hinge groove at ~5.5%, a highlight right of it (no tinted strip). */
const HINGE_GRADIENT =
  "linear-gradient(90deg, rgba(10,10,10,0.07) 0%, rgba(10,10,10,0) 30%, rgba(10,10,10,0) 48%, rgba(10,10,10,0.09) 55%, rgba(10,10,10,0.02) 58%, rgba(255,255,255,0.5) 61%, rgba(255,255,255,0) 100%)";

/* Light from the upper left: white sheen (≤6%), a faint ink fall-off bottom right. */
const SHEEN_GRADIENT =
  "linear-gradient(118deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 42%, rgba(10,10,10,0) 68%, rgba(10,10,10,0.035) 100%)";

/* Page edges: stacked neutral lines, darkening toward the back. */
const PAGES_RIGHT: CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, rgba(10,10,10,0.02) 0%, rgba(10,10,10,0.1) 100%), repeating-linear-gradient(90deg, var(--paper) 0 2px, var(--line) 2px 3px)",
};
const PAGES_BOTTOM: CSSProperties = {
  backgroundImage:
    "linear-gradient(180deg, rgba(10,10,10,0.06) 0%, rgba(10,10,10,0.16) 100%), repeating-linear-gradient(180deg, var(--surface-muted) 0 2px, var(--line) 2px 3px)",
};

type BookMockupProps = {
  size?: "lg" | "sm";
  /** Preload the cover (hero / LCP only). */
  priority?: boolean;
  /** Stand the book in a black frame it breaks out of, with a caption. */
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

  /*
   * Framed composition (all values relative to the frame width F):
   * book width = F / 1.45 ≈ 68.97% · book height H = 1.0966F
   * frame height = 0.95H, book bottom inset = 0.10H (= 10.97% of F)
   * so the top 15% of the book rises above the frame's top edge.
   */
  return (
    <figure className={cn("mx-auto w-full", config.frame, className)}>
      <div className="relative pb-[10.97%]">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-[13.64%] bottom-0 border-2 border-ink"
        />
        <Book
          size={size}
          className="relative z-10 mx-auto w-[68.97%]"
          priority={priority}
        />
      </div>
      <figcaption className="mt-4 text-caption text-ink-muted">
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
        className
      )}
    >
      {/* Turn only for a fine pointer that can hover, never under reduced motion or on touch. */}
      <div
        className="relative transition-transform duration-600 ease-out-expo motion-safe:pointer-fine:group-hover/book:-rotate-y-16"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Shadow on the back plane of the book: soft ambient + a contact line under the bottom edge. */}
        <span
          aria-hidden="true"
          className={cn("absolute inset-0", config.shadow)}
          style={{ transform: "translateZ(calc(-1 * var(--book-depth) - 1px))" }}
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
          {/* Hairline so the white cover separates from the white page */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(10,10,10,0.08)]"
          />
        </div>

        {/* Page block: right face (fore-edge) and bottom face, folded back by
            --book-depth. Each overlaps the cover by 1px so no seam opens on the turn. */}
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
