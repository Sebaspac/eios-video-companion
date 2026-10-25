"use client";

import { AlertCircle, LoaderCircle } from "lucide-react";
import * as React from "react";

import { RichText } from "@/components/brand/book-title";
import { NewTabIndicator, newTabProps } from "@/components/brand/new-tab";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ACCESS_CODE_CHARS,
  formatAccessCode,
  lastAccessCodeGroup,
  maskAccessCode,
  normaliseAccessCode,
} from "@/lib/access";
import { content } from "@/lib/content";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const copy = content.access.code;

export type AccessErrorKind =
  | "format"
  | "not_recognised"
  | "too_many"
  | "server"
  | "unavailable"
  | "expired";

export const ERROR_MESSAGES: Record<AccessErrorKind, string> = {
  format: copy.errors.format,
  not_recognised: copy.errors.notRecognised,
  too_many: copy.errors.tooMany,
  server: copy.errors.server,
  unavailable: copy.errors.unavailable,
  expired: copy.errors.expired,
};

/** Errors the reader cannot fix by retyping get a way to reach a person. */
const HELP_PROMPT: Partial<Record<AccessErrorKind, string>> = {
  not_recognised: copy.errors.notRecognisedHelp,
  too_many: copy.errors.helpPrompt,
  server: copy.errors.helpPrompt,
  unavailable: copy.errors.helpPrompt,
};

/*
 * Layout shared by the form and its confirmation: label, then a grid of
 *   phones: field / message / action      (three rows)
 *   sm+:    field + action, message below (two rows)
 * The form's message slot reserves three lines on phones and two from sm, so
 * helper ↔ the short errors never move the player (the longer "not
 * recognised" error with its help link may grow it, right after the reader's
 * own submit). The confirmation is more compact (see CodeAccepted): the
 * player moves up on unlock, a shift that follows the reader's own action and
 * is therefore excluded from CLS.
 */
const GRID = "grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]";
const FIELD_CELL = "sm:col-start-1 sm:row-start-1";
const ACTION_CELL = "sm:col-start-2 sm:row-start-1";
const MESSAGE_SLOT =
  "min-h-[3lh] text-caption sm:col-span-2 sm:row-start-2 sm:min-h-[2lh]";
const LABEL_TEXT = "text-[0.9375rem] leading-snug font-medium text-ink";

/** Position right after the n-th code character in a formatted value. */
function caretAfterChars(formatted: string, count: number): number {
  if (count <= 0) return 0;
  let seen = 0;
  for (let index = 0; index < formatted.length; index += 1) {
    if (formatted[index] !== "-" && ++seen === count) return index + 1;
  }
  return formatted.length;
}

type CodeFormProps = {
  inputId: string;
  helperId: string;
  errorId: string;
  inputRef: React.Ref<HTMLInputElement>;
  code: string;
  onCodeChange: (next: string) => void;
  pending: boolean;
  error: AccessErrorKind | null;
  /** Changes on every new error so the alert re-mounts and is announced again. */
  errorKey: number;
  onSubmit: () => void;
};

export function CodeForm({
  inputId,
  helperId,
  errorId,
  inputRef,
  code,
  onCodeChange,
  pending,
  error,
  errorKey,
  onSubmit,
}: CodeFormProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const raw = input.value;
    const caret = input.selectionStart ?? raw.length;
    const inputType = (event.nativeEvent as InputEvent).inputType;

    let chars = normaliseAccessCode(raw);
    let charsBeforeCaret = normaliseAccessCode(raw.slice(0, caret)).length;

    // Deleting only an auto-inserted hyphen would be undone by re-formatting;
    // remove the neighbouring character instead, as the reader expects.
    if (chars === normaliseAccessCode(code)) {
      if (inputType === "deleteContentBackward" && charsBeforeCaret > 0) {
        chars =
          chars.slice(0, charsBeforeCaret - 1) + chars.slice(charsBeforeCaret);
        charsBeforeCaret -= 1;
      } else if (inputType === "deleteContentForward") {
        chars =
          chars.slice(0, charsBeforeCaret) + chars.slice(charsBeforeCaret + 1);
      }
    }

    const next = formatAccessCode(chars);
    onCodeChange(next);

    // Keep the caret next to the character the reader just typed or removed.
    const position = caretAfterChars(
      next,
      Math.min(charsBeforeCaret, ACCESS_CODE_CHARS),
    );
    window.requestAnimationFrame(() => {
      if (document.activeElement === input) {
        input.setSelectionRange(position, position);
      }
    });
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="flex flex-col gap-3"
    >
      <Label htmlFor={inputId}>{copy.label}</Label>

      <div className={GRID}>
        <Input
          ref={inputRef}
          id={inputId}
          name="access-code"
          value={code}
          onChange={handleChange}
          placeholder={copy.placeholder}
          inputMode="text"
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : helperId}
          readOnly={pending}
          className={`h-14 font-mono text-lg tracking-[0.14em] ${FIELD_CELL}`}
        />

        <div className={MESSAGE_SLOT}>
          {error ? (
            <div
              key={errorKey}
              id={errorId}
              role="alert"
              className="flex items-start gap-2 text-ink"
            >
              {/* Red only on the field border and this icon; the message itself stays ink. */}
              <AlertCircle
                aria-hidden="true"
                strokeWidth={1.5}
                className="mt-[0.15em] size-4 shrink-0 text-signal"
              />
              <div>
                <p>
                  <RichText text={ERROR_MESSAGES[error]} />
                </p>
                {HELP_PROMPT[error] && (
                  <p className="mt-1">
                    <RichText text={HELP_PROMPT[error]} />{" "}
                    <a
                      href={site.links.contact}
                      {...newTabProps}
                      className="inline-flex items-center gap-1 font-medium text-ink underline decoration-teal decoration-2 underline-offset-[0.3em] transition-[text-decoration-color] duration-200 hover:decoration-teal-strong"
                    >
                      {copy.errors.notRecognisedHelpLink}
                      <NewTabIndicator />
                    </a>
                  </p>
                )}
              </div>
            </div>
          ) : (
            <p id={helperId} className="text-ink-muted">
              <RichText text={copy.helper} />
            </p>
          )}
        </div>

        {/* Focus stays on the button while checking (aria-disabled, not disabled); min-width keeps it steady. */}
        <Button
          type="submit"
          size="lg"
          signal
          aria-disabled={pending || undefined}
          aria-busy={pending || undefined}
          className={`w-full aria-busy:cursor-progress sm:w-auto sm:min-w-48 ${ACTION_CELL}`}
        >
          {pending ? (
            <>
              <LoaderCircle
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-5 animate-spin"
              />
              {copy.pending}
            </>
          ) : (
            copy.submit
          )}
        </Button>
      </div>
    </form>
  );
}

type CodeAcceptedProps =
  | {
      status: "accepted";
      /** The code accepted in this visit; null after a reload (only the cookie survives). */
      code: string | null;
      /** Play the one-time success moment (the reader's own submit, never on restore). */
      celebrate: boolean;
      onReset: () => void;
    }
  | {
      /** Same geometry, shown while GET /api/access confirms a returning reader. */
      status: "checking";
    };

/*
 * Compact at every width: the confirmation is one 56px box (+ the reset
 * action), with no message row, so nothing empty sits above the player.
 * Inside the box the secondary line sits right-aligned next to "Code
 * accepted" when the box is wide enough (container query), otherwise on a
 * second line; the box height never changes either way.
 */
const ACCEPTED_GRID = "grid gap-x-3 gap-y-2 sm:grid-cols-[minmax(0,1fr)_auto]";
const ACCEPTED_ACTION =
  "h-11 justify-self-start text-[0.9375rem] font-normal text-ink-soft hover:text-ink sm:h-14 sm:px-2";
const ACCEPTED_BOX =
  "@container flex h-14 items-center gap-3 rounded-md border border-line bg-paper px-3 sm:px-4";
const ACCEPTED_TEXT =
  "flex min-w-0 flex-1 flex-col leading-tight @[23rem]:flex-row @[23rem]:items-baseline @[23rem]:justify-between @[23rem]:gap-4";
/** Success moment: the box fades in and settles 4px (200ms); skipped under reduced motion. */
const SETTLE =
  "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1 motion-safe:duration-200 motion-safe:ease-out";

/** lucide's check path, inline so its stroke can draw itself once on success (teal-deep on the teal disc). */
function DrawnCheck({ draw }: { draw: boolean }) {
  const pathRef = React.useRef<SVGPathElement>(null);

  React.useLayoutEffect(() => {
    const path = pathRef.current;
    if (!draw || !path || typeof path.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // pathLength=1 makes the dash maths length-independent; opacity hides the round cap's dot at the start.
    const animation = path.animate(
      [
        { strokeDashoffset: "1", opacity: 0 },
        { opacity: 1, offset: 0.08 },
        { strokeDashoffset: "0", opacity: 1 },
      ],
      {
        duration: 320,
        delay: 60,
        easing: "cubic-bezier(0.25, 1, 0.5, 1)",
        fill: "backwards",
      },
    );
    return () => animation.cancel();
  }, [draw]);

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4"
    >
      <path ref={pathRef} d="M20 6 9 17l-5-5" pathLength={1} strokeDasharray="1" />
    </svg>
  );
}

/**
 * Confirmation that replaces the form once the code is accepted, or (status
 * "checking") a neutral stand-in with identical geometry while a returning
 * reader's session is confirmed. The reset action sits where the submit
 * button was: next to the code it changes.
 */
export function CodeAccepted(props: CodeAcceptedProps) {
  if (props.status === "checking") {
    return (
      <div className="flex flex-col gap-3">
        <p className={LABEL_TEXT}>{copy.label}</p>
        <div className={ACCEPTED_GRID}>
          <div className={cn(ACCEPTED_BOX, FIELD_CELL)}>
            <span
              aria-hidden="true"
              className="size-8 shrink-0 rounded-full border border-line-strong bg-teal-soft"
            />
            <span className="text-ink-muted">{copy.checking}</span>
          </div>
          {/* Same footprint as the reset link, so the box has the same width as in the accepted state. */}
          <span
            aria-hidden="true"
            className={cn(
              buttonVariants({ variant: "link" }),
              ACCEPTED_ACTION,
              ACTION_CELL,
              "invisible",
            )}
          >
            {copy.reset}
          </span>
        </div>
      </div>
    );
  }

  const { code, celebrate, onReset } = props;

  return (
    <div className="flex flex-col gap-3">
      <p className={LABEL_TEXT}>{copy.label}</p>

      <div className={ACCEPTED_GRID}>
        <div className={cn(ACCEPTED_BOX, FIELD_CELL, celebrate && SETTLE)}>
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-teal text-teal-deep">
            <DrawnCheck draw={celebrate} />
          </span>
          <span className={ACCEPTED_TEXT}>
            <span className="truncate font-medium text-ink">{copy.accepted}</span>
            {code ? (
              <span className="truncate font-mono text-data tracking-[0.08em] text-ink-muted tabular-nums">
                <span aria-hidden="true">{maskAccessCode(code)}</span>
                <span className="sr-only">Code ending in {lastAccessCodeGroup(code)}</span>
              </span>
            ) : (
              <span className="truncate text-data text-ink-muted">
                <RichText text={copy.acceptedSaved} />
              </span>
            )}
          </span>
        </div>

        <Button
          type="button"
          variant="link"
          onClick={onReset}
          className={cn(ACCEPTED_ACTION, ACTION_CELL)}
        >
          {copy.reset}
        </Button>
      </div>
    </div>
  );
}
