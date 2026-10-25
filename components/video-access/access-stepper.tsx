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
};

/** Read-only progress display; the steps follow the form and aren't clickable. */
export function AccessStepper({ activeStep }: AccessStepperProps) {
  return (
    <Stepper
      value={activeStep}
      role="list"
      aria-label="Your progress"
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
                <StepperIndicator aria-hidden="true" />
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
            // Rendered outside the item, so the completed colour can't come from group-data.
            <StepperSeparator
              className={cn(
                "mx-1 min-w-6 flex-1 sm:mx-3",
                step < activeStep && "bg-teal",
              )}
            />
          )}
        </Fragment>
      ))}
    </Stepper>
  );
}
