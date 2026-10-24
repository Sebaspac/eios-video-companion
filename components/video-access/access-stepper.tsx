"use client";

import { Fragment } from "react";

import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/stepper";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

export type AccessStep = 1 | 2 | 3;

const STEPS = content.access.steps.map((title, index) => ({
  step: index + 1,
  title,
}));

type AccessStepperProps = {
  activeStep: AccessStep;
  /** Red bar on the active step. Off while the red "Unlock my video" button is on screen. */
  showMark: boolean;
};

/**
 * Read-only progress display (the steps are driven by the form, not clicked).
 * Items keep their natural width and the connectors share the rest equally,
 * so both connectors are always the same length. Below `sm` only the active
 * step shows its title (it may wrap at 320px); the others stay available to
 * screen readers.
 */
export function AccessStepper({ activeStep, showMark }: AccessStepperProps) {
  return (
    <Stepper
      value={activeStep}
      role="list"
      aria-label="Your progress"
      // Fixed row height: a wrapped title at 320px never changes the block's height.
      className="min-h-11 items-center"
    >
      {STEPS.map(({ step, title }) => (
        <Fragment key={step}>
          <StepperItem
            step={step}
            role="listitem"
            className="flex-initial sm:flex-none"
          >
            <StepperTrigger asChild>
              <div className="flex items-center gap-2 sm:gap-3">
                <StepperIndicator mark={showMark} aria-hidden="true" />
                <StepperTitle asChild>
                  <span
                    className={cn(
                      "sm:whitespace-nowrap",
                      step !== activeStep && "max-sm:sr-only",
                    )}
                  >
                    <span className="sr-only">
                      Step {step} of {STEPS.length}:{" "}
                    </span>
                    {title}
                    {step < activeStep && (
                      <span className="sr-only"> (completed)</span>
                    )}
                  </span>
                </StepperTitle>
              </div>
            </StepperTrigger>
          </StepperItem>
          {step < STEPS.length && (
            // Outside the item, so the completed colour is set here rather than via group-data.
            <StepperSeparator
              className={cn(
                "mx-1 min-w-6 flex-1 sm:mx-3",
                step < activeStep && "bg-ink",
              )}
            />
          )}
        </Fragment>
      ))}
    </Stepper>
  );
}
