"use client";

import { Lock } from "lucide-react";
import dynamic from "next/dynamic";
import type * as React from "react";

import { RichText } from "@/components/brand/book-title";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";
import type { VideoLanguage } from "@/lib/site";
import type { VideoSource } from "@/lib/video-sources";
import { cn } from "@/lib/utils";

// The real player (and its slider/controls code) only loads once a file exists.
const CompanionPlayer = dynamic(
  () => import("./companion-player").then((mod) => mod.CompanionPlayer),
  { ssr: false },
);

export type StageState =
  | "locked"
  | "choose"
  | "loading"
  | "preparing"
  | "error"
  | "video";

type PlayerStageProps = {
  stage: StageState;
  language: VideoLanguage | undefined;
  source: VideoSource | null;
  errorMessage: string;
  onRetry: () => void;
};

const FADE = "transition-opacity duration-500 ease-out-expo";

const copy = content.access.stage;

/** One message in the poster's stacked message area; only the active one is visible and exposed. */
function PosterMessage({
  active,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { active: boolean }) {
  return (
    <div
      inert={!active}
      aria-hidden={active ? undefined : true}
      className={cn(
        FADE,
        "flex flex-col items-center gap-2 text-balance",
        active ? "opacity-100" : "opacity-0",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * The fixed 16:9 stage. It renders at full size from the server on, and
 * only its content changes, so no state (or a restored session) moves the page.
 * Every non-playing state shares one light poster (paper with a faint teal
 * wash, 24px corners, soft lift): the logo and one message below it whose area
 * has a fixed height, so the logo never shifts between states. Only a playing
 * video turns the stage deep teal. No inner frame: space carries the composition.
 */
export function PlayerStage({
  stage,
  language,
  source,
  errorMessage,
  onRetry,
}: PlayerStageProps) {
  const showPoster = stage !== "video";

  return (
    <div
      className={cn(
        "relative isolate aspect-video w-full overflow-hidden rounded-xl shadow-lift transition-colors duration-500 ease-out-expo",
        showPoster ? "bg-paper text-ink ring-1 ring-line" : "bg-teal-deep text-paper",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          FADE,
          "absolute inset-0 -z-10 bg-[radial-gradient(60%_75%_at_50%_45%,var(--color-teal-soft),transparent)]",
          showPoster ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        inert={!showPoster}
        className={cn(
          FADE,
          "absolute inset-0 grid place-items-center px-6 text-center",
          showPoster ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex w-full max-w-md flex-col items-center gap-3 sm:gap-6">
          <Logo decorative className="h-8 w-auto text-ink sm:h-10" />

          <div className="grid h-22 w-full justify-items-center *:[grid-area:1/1] sm:h-28">
            <PosterMessage
              active={stage === "locked"}
              className="text-caption text-ink-soft sm:text-body"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-teal-soft sm:size-12">
                <Lock aria-hidden="true" strokeWidth={1.5} className="size-4 text-teal-strong sm:size-5" />
              </span>
              <p>
                <RichText text={copy.locked} />
              </p>
            </PosterMessage>

            <PosterMessage
              active={stage === "choose"}
              className="text-caption text-ink-soft sm:text-body"
            >
              <p>
                <RichText text={copy.chooseLanguage} />
              </p>
            </PosterMessage>

            {/* The chosen language's file is not published yet: a calm notice in the same poster. */}
            {language && (
              <PosterMessage
                key={language.code}
                active={stage === "preparing"}
                className="gap-1 sm:gap-2"
              >
                <p className="text-caption font-medium text-ink sm:text-body">
                  <RichText text={copy.placeholderTitle(language.label)} />
                </p>
                <p className="text-data text-ink-muted sm:text-caption">
                  <RichText text={copy.placeholderNote} />
                </p>
              </PosterMessage>
            )}

            <PosterMessage
              active={stage === "error"}
              className="gap-1 text-data text-ink-soft sm:text-body"
            >
              <p>
                <RichText text={errorMessage} />
              </p>
              <Button
                type="button"
                variant="link"
                onClick={onRetry}
                className="min-h-11 text-[0.875rem] font-normal"
              >
                {copy.retry}
              </Button>
            </PosterMessage>
          </div>
        </div>
      </div>

      {stage === "video" && language && source && (
        <div
          key={language.code}
          className="absolute inset-0 animate-in fade-in-0 duration-500 ease-out-expo"
        >
          <CompanionPlayer language={language} source={source} />
        </div>
      )}
    </div>
  );
}
