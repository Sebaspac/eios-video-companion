"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const STEP_COUNT = 14;
const COLUMNS = 7;
/** Delay between neighbouring cells as the reading head moves on (ms). */
const STAGGER_MS = 90;
/** How long each cell stays filled (ms). */
const HOLD_MS = 280;

type Side = "left" | "right" | "top" | "bottom";

type Cell = {
  step: number;
  row: 1 | 2;
  column: number;
  /** Cell edge where the path comes in (null at the start). */
  from: Side | null;
  /** Cell edge where the path leaves (null at the end). */
  to: Side | null;
};

/*
 * Snake order: 01→07 left to right, then 08 (under 07) back to 14 (under 01),
 * so one continuous line can run through every cell in sequence.
 */
const CELLS: Cell[] = Array.from({ length: STEP_COUNT }, (_, i) => {
  const step = i + 1;
  const firstRow = step <= COLUMNS;
  let from: Side | null = firstRow ? "left" : "right";
  let to: Side | null = firstRow ? "right" : "left";
  if (step === 1) from = null;
  if (step === COLUMNS) to = "bottom";
  if (step === COLUMNS + 1) from = "top";
  if (step === STEP_COUNT) to = null;
  return {
    step,
    row: firstRow ? 1 : 2,
    column: firstRow ? step : 2 * COLUMNS + 1 - step,
    from,
    to,
  };
});

/*
 * Line segments from a cell edge to the station (the square around the step
 * number, sized by --station on the list). Cells have no walls, so
 * neighbouring segments join into one continuous path.
 */
const SEGMENT: Record<Side, string> = {
  left: "top-1/2 left-0 h-px w-[calc(50%-var(--station)/2)]",
  right: "top-1/2 right-0 h-px w-[calc(50%-var(--station)/2)]",
  top: "top-0 left-1/2 h-[calc(50%-var(--station)/2)] w-px",
  bottom: "bottom-0 left-1/2 h-[calc(50%-var(--station)/2)] w-px",
};

/*
 * Into the filled terminal square at 14 the line stops 7px short, the same
 * visual gap the other connectors leave before their numerals.
 */
const TERMINAL_SEGMENT =
  "top-1/2 right-0 h-px w-[calc(50%-var(--station)/2-7px)]";

/** Splits "14 steps · one fixed order" so only the figure is set in mono (data), the prose in Inter. */
function splitData(text: string) {
  const [figure = text, ...rest] = text.split(" · ");
  return { figure, prose: rest.join(" · ") };
}

type StepSchemaProps = {
  /** Accessible name of the step list. */
  label: string;
  caption: string;
  data: string;
  note: string;
  /** Screen-reader prefix per cell, read as "Step 1". Not in lib/content.ts yet. */
  stepLabel?: string;
};

/**
 * The logo's frame holding the 14 steps as one path. The 7×2 cells are an
 * invisible layout grid: the only lines are the 2px outer frame and the
 * snake path. Structure only: the step names are not published, so none
 * are shown or invented here. The red bar on 01 marks the start the way
 * the i-bar breaks the logo frame; 14 is the terminal: the line arrives with
 * an arrowhead at a filled ink square.
 *
 * Motion: the first time the figure scrolls into view, a reading head passes
 * along the path, briefly filling an ink square behind each number, and the
 * schema returns to its static state. Skipped under prefers-reduced-motion;
 * the static schema renders without JavaScript.
 *
 * Strings come in as props from the server section (lib/content.ts), so the
 * copy object stays out of the client bundle.
 */
export function StepSchema({
  label,
  caption,
  data,
  note,
  stepLabel = "Step",
}: StepSchemaProps) {
  const figureRef = useRef<HTMLElement>(null);
  const dataParts = splitData(data);
  // Bitmask of the cells the reading head currently fills (bit i = step i + 1).
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const start = performance.now();
        const total = (STEP_COUNT - 1) * STAGGER_MS + HOLD_MS;

        const tick = (now: number) => {
          const elapsed = now - start;
          let mask = 0;
          for (let i = 0; i < STEP_COUNT; i++) {
            const on = i * STAGGER_MS;
            if (elapsed >= on && elapsed < on + HOLD_MS) mask |= 1 << i;
          }
          setLit(mask);
          if (elapsed < total) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(figure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <figure ref={figureRef} className="w-full max-w-xl">
      <ol
        role="list"
        aria-label={label}
        /* Station: 24px with 13px numerals in the 44px cells at 360px; 32px with 16px numerals from sm. */
        className="grid grid-cols-7 border-2 border-ink bg-paper [--station:1.5rem] sm:[--station:2rem]"
      >
        {CELLS.map(({ step, row, column, from, to }, i) => {
          const isEnd = step === STEP_COUNT;
          return (
            <li
              key={step}
              style={{ gridRow: row, gridColumn: column }}
              data-lit={lit & (1 << i) ? "" : undefined}
              className="group relative aspect-square text-ink"
            >
              <span aria-hidden="true">
                {/* Station square: the reading head briefly fills it; at 14 it stays filled as the terminal. */}
                <span
                  className={cn(
                    "absolute top-1/2 left-1/2 size-[var(--station)] -translate-1/2 bg-ink",
                    !isEnd &&
                      "opacity-0 transition-opacity duration-300 ease-out-expo group-data-lit:opacity-100 group-data-lit:duration-100"
                  )}
                />

                {from ? (
                  <span
                    className={cn(
                      "absolute bg-ink",
                      isEnd ? TERMINAL_SEGMENT : SEGMENT[from]
                    )}
                  />
                ) : null}
                {to ? (
                  <span className={cn("absolute bg-ink", SEGMENT[to])} />
                ) : null}

                {step === 1 ? (
                  // Start: red bar flush with the frame's outer top edge, the
                  // 2px frame cut by a 2px paper gap either side (logo grammar).
                  <span className="absolute -top-[2px] left-1/2 -translate-x-1/2">
                    <span className="absolute top-0 left-1/2 h-[2px] w-[9px] -translate-x-1/2 bg-paper" />
                    <span className="relative block h-3 w-[5px] bg-signal" />
                  </span>
                ) : null}

                {isEnd ? (
                  // End: arrowhead where the incoming line meets the terminal square.
                  <svg
                    viewBox="0 0 6 9"
                    className="absolute top-[calc(50%-4px)] left-[calc(50%+var(--station)/2+6px)] h-[9px] w-[6px] overflow-visible"
                  >
                    <path
                      d="M5.5 0.5 1 4.5l4.5 4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                ) : null}

                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center font-mono text-data leading-none sm:text-data-lg",
                    isEnd
                      ? "text-paper"
                      : "transition-colors duration-300 ease-out-expo group-data-lit:text-paper group-data-lit:duration-100"
                  )}
                >
                  {String(step).padStart(2, "0")}
                </span>
              </span>
              <span className="sr-only">
                {stepLabel} {step}
              </span>
            </li>
          );
        })}
      </ol>

      <figcaption className="mt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className="font-medium text-ink">{caption}</span>
          <span className="text-caption text-ink-muted">
            <span className="font-mono text-data">{dataParts.figure}</span>
            {dataParts.prose ? ` · ${dataParts.prose}` : null}
          </span>
        </div>
        <p className="mt-2 text-caption text-ink-muted">
          {note}
        </p>
      </figcaption>
    </figure>
  );
}
