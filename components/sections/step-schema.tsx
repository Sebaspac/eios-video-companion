"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const STEP_COUNT = 14;
const COLUMNS = 7;
// Reading head: each station lights up STAGGER_MS after the previous one and stays lit for HOLD_MS.
const STAGGER_MS = 90;
const HOLD_MS = 280;

type Cell = {
  step: number;
  row: 1 | 2;
  column: number;
};

// Snake order: 01-07 left to right, then back from 08 (under 07) to 14 (under 01).
const CELLS: Cell[] = Array.from({ length: STEP_COUNT }, (_, i) => {
  const step = i + 1;
  const firstRow = step <= COLUMNS;
  return {
    step,
    row: firstRow ? 1 : 2,
    column: firstRow ? step : 2 * COLUMNS + 1 - step,
  };
});

const PATH_D = `M0.5 0.5H${COLUMNS - 0.5}V1.5H0.5`;

function splitData(text: string) {
  const [figure = text, ...rest] = text.split(" · ");
  return { figure, prose: rest.join(" · ") };
}

type StepSchemaProps = {
  label: string;
  caption: string;
  data: string;
  note: string;
  stepLabel?: string;
};

export function StepSchema({
  label,
  caption,
  data,
  note,
  stepLabel = "Step",
}: StepSchemaProps) {
  const figureRef = useRef<HTMLElement>(null);
  const dataParts = splitData(data);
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
      { threshold: 0.4 },
    );

    observer.observe(figure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <figure
      ref={figureRef}
      className="w-full max-w-[460px] rounded-xl bg-teal-soft p-6 sm:p-8 lg:max-w-none lg:p-10"
    >
      <div className="relative [--station:1.75rem] sm:[--station:2.25rem]">
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox={`0 0 ${COLUMNS} 2`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible text-teal"
        >
          <path
            d={PATH_D}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol
          role="list"
          aria-label={label}
          className="relative grid grid-cols-7"
        >
          {CELLS.map(({ step, row, column }, i) => {
            const isStart = step === 1;
            const isEnd = step === STEP_COUNT;
            const isWaypoint = !isStart && !isEnd;
            return (
              <li
                key={step}
                style={{ gridRow: row, gridColumn: column }}
                data-lit={isWaypoint && lit & (1 << i) ? "" : undefined}
                className="group relative aspect-square"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1/2 left-1/2 flex size-(--station) -translate-1/2 items-center justify-center rounded-full font-sans text-data leading-none font-medium tabular-nums sm:text-data-lg",
                    isStart && "bg-teal text-teal-deep",
                    isEnd && "bg-teal-deep text-paper",
                    isWaypoint &&
                      "border border-line-strong bg-paper text-ink-soft transition-[background-color,border-color,color] duration-300 ease-out-expo group-data-lit:border-teal group-data-lit:bg-teal-tint group-data-lit:text-ink group-data-lit:duration-100",
                  )}
                >
                  {String(step).padStart(2, "0")}
                </span>
                <span className="sr-only">
                  {stepLabel} {step}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <figcaption className="mt-6 sm:mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className="font-medium text-ink">{caption}</span>
          <span className="text-caption text-ink-soft">
            <span className="font-sans font-semibold text-ink tabular-nums">
              {dataParts.figure}
            </span>
            {dataParts.prose ? ` · ${dataParts.prose}` : null}
          </span>
        </div>
        <p className="mt-2 text-caption text-ink-muted">{note}</p>
      </figcaption>
    </figure>
  );
}
