import type { CSSProperties } from "react";
import Image from "next/image";

import { WithBookTitle } from "@/components/brand/book-title";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

const COVER_SRC = "/brand/cover-angst-und-weg.webp";

/*
 * The cover raster is 356×566 (178×283 @2x). Never render it wider than
 * 300 CSS px, or the low resolution starts to show.
 *
 * 3D model after the „Book“ pattern (Vercel Geist, via 21st.dev): a
 * preserve-3d body with the cover face at z=0 and the page block as real
 * right and bottom faces running back by --book-depth. At rest the cover
 * is not rotated (the raster stays crisp and square to the panel); the
 * vanishing point (perspective-origin) sits below right, so the page block
 * shows as a thin edge on the right (≈6px) and bottom (≈4px).
 * On hover the book turns (rotateY -16deg) and the vanishing point moves to
 * mid-height, so the turn reads as a clean trapezoid instead of a skew.
 * Everything that must move with the book (shadow, hinge, page faces) lives
 * inside the rotating body, so nothing stays behind as a ghost.
 */
const SIZES = {
  lg: {
    /* Unframed widths. The framed (hero) book is sized by its panel: 65.22% of ≤460px, so ≤300px. */
    width: "w-[220px] sm:w-[250px] lg:w-[300px]",
    depth: "[--book-depth:22px] sm:[--book-depth:28px]",
    sizes: "(min-width: 640px) 300px, 66vw",
    frame: "max-w-[460px]",
    stage:
      "perspective-[1100px] perspective-origin-[calc(100%_+_250px)_calc(100%_+_170px)] motion-safe:pointer-fine:hover:perspective-origin-[calc(100%_+_250px)_50%]",
  },
  sm: {
    /* Book & video cluster: 180×286px on phones, 220×350px from 640px. */
    width: "w-[180px] sm:w-[220px]",
    depth: "[--book-depth:16px] sm:[--book-depth:20px]",
    sizes: "(min-width: 640px) 220px, 180px",
    frame: "max-w-[276px] sm:max-w-[337px]",
    stage:
      "perspective-[900px] perspective-origin-[calc(100%_+_220px)_calc(100%_+_150px)] motion-safe:pointer-fine:hover:perspective-origin-[calc(100%_+_220px)_50%]",
  },
} as const;

/* Soft spine shade at the edge, a fine hinge groove at ~5.5%, a highlight right of it (no tinted strip). */
const HINGE_GRADIENT =
  "linear-gradient(90deg, rgba(10,10,10,0.07) 0%, rgba(10,10,10,0) 30%, rgba(10,10,10,0) 48%, rgba(10,10,10,0.09) 55%, rgba(10,10,10,0.02) 58%, rgba(255,255,255,0.5) 61%, rgba(255,255,255,0) 100%)";

/* Light from the upper left: white sheen (≤6%), a faint ink fall-off bottom right. */
const SHEEN_GRADIENT =
  "linear-gradient(118deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 42%, rgba(10,10,10,0) 68%, rgba(10,10,10,0.035) 100%)";

/* Page edges: white leaves with cool hairlines, shaded in deep teal toward the back (same hue as shadow-lift). */
const PAGES_RIGHT: CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, rgba(11,59,56,0.02) 0%, rgba(11,59,56,0.1) 100%), repeating-linear-gradient(90deg, var(--paper) 0 2px, var(--line) 2px 3px)",
};
const PAGES_BOTTOM: CSSProperties = {
  backgroundImage:
    "linear-gradient(180deg, rgba(11,59,56,0.06) 0%, rgba(11,59,56,0.16) 100%), repeating-linear-gradient(180deg, var(--paper) 0 2px, var(--line) 2px 3px)",
};

/* Faint inner light on the soft panel, centred behind the upper part of the book. */
const PANEL_LIGHT =
  "bg-[radial-gradient(70%_60%_at_50%_35%,rgba(255,255,255,0.75),transparent)]";

type BookMockupProps = {
  size?: "lg" | "sm";
  /** Preload the cover (hero / LCP only). */
  priority?: boolean;
  /** Stand the book on a soft teal panel it breaks out of, with a caption. */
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
   * Panel composition (all values relative to the panel width F):
   * book width B = 0.6522F (300 of 460px) · book height H = B × 283/178 = 1.0369F
   * side air = (F − B) / 2 = 0.1739F, and the same air below the book (pb 17.39%)
   * the top 15% of the book (0.1555F) rises above the panel's top edge:
   * wrapper height = H + 0.1739F = 1.2108F, so the panel starts at 12.85% of it.
   */
  return (
    <figure className={cn("mx-auto w-full", config.frame, className)}>
      <div className="relative pb-[17.39%]">
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-[12.85%] bottom-0 rounded-xl bg-teal-soft",
            PANEL_LIGHT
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
        className
      )}
    >
      {/* Turn only for a fine pointer that can hover, never under reduced motion or on touch. */}
      <div
        className="relative transition-transform duration-600 ease-out-expo motion-safe:pointer-fine:group-hover/book:-rotate-y-16"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Shadow on the back plane of the book: the shared teal-tinted lift. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 shadow-lift"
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
          {/* Cool hairline so the white cover separates from a white page */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 inset-ring inset-ring-line"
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
