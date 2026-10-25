"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Slider as SliderPrimitive } from "radix-ui"

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** Human-readable value for assistive tech (e.g. "1:05 of 10:00"), set as aria-valuetext on each thumb. */
  getValueText?: (value: number, index: number) => string
}

/**
 * shadcn/ui Slider, EioS skin (v2): 4px rounded track, app-teal range,
 * 14px white circular thumb; keyboard focus swaps the global outline for a
 * 3px app-teal ring around the thumb (built for dark grounds such as the
 * video player, which also tints the track via its own classes).
 * Radix names the Thumb (role="slider"), not the Root, so `aria-label` /
 * `aria-labelledby` passed to <Slider> are forwarded to every thumb.
 */
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  getValueText,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}: SliderProps) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 min-h-6 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:min-w-6 data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "relative grow overflow-hidden rounded-full bg-line-strong data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1"
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(
            "absolute rounded-full bg-teal data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          )}
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-valuetext={
            getValueText && _values[index] !== undefined
              ? getValueText(_values[index], index)
              : undefined
          }
          className="block size-3.5 shrink-0 rounded-full border border-line-strong bg-paper shadow-soft transition-[scale,box-shadow] duration-150 ease-out-quart hover:scale-110 focus-visible:ring-3 focus-visible:ring-teal focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
export type { SliderProps }
