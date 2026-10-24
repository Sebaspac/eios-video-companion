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
  | "placeholder"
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

// Split the central template around the language so the endonym keeps its own lang/dir markup.
const PLACEHOLDER_MARK = "\u0000";
const [placeholderBefore = "", placeholderAfter = ""] =
  copy.placeholderTitle(PLACEHOLDER_MARK).split(PLACEHOLDER_MARK);

function LanguageName({ language }: { language: VideoLanguage }) {
  if (language.native === language.label) return <>{language.label}</>;
  return (
    <>
      {language.label} (
      <span lang={language.code} dir={"dir" in language ? language.dir : undefined}>
        {language.native}
      </span>
      )
    </>
  );
}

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
 * Every non-playing state shares one poster: a hairline frame inside the
 * black ground, the white logo, and one message below it whose area has a
 * fixed height, so the logo never shifts between states.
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
    <div className="relative aspect-video w-full overflow-hidden bg-ink text-paper">
      <div
        inert={!showPoster}
        className={cn(
          FADE,
          "absolute inset-0 grid place-items-center px-6 text-center",
          showPoster ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-paper/20 sm:inset-5"
        />

        <div className="relative flex w-full max-w-md flex-col items-center gap-3 sm:gap-6">
          <Logo decorative className="h-9 w-auto text-paper sm:h-14" />

          <div className="grid h-22 w-full justify-items-center *:[grid-area:1/1] sm:h-28">
            <PosterMessage
              active={stage === "locked"}
              className="text-caption text-paper/80 sm:text-body"
            >
              <Lock aria-hidden="true" strokeWidth={1.5} className="size-4 sm:size-5" />
              <p>
                <RichText text={copy.locked} />
              </p>
            </PosterMessage>

            <PosterMessage
              active={stage === "choose"}
              className="text-caption text-paper/80 sm:text-body"
            >
              <p>
                <RichText text={copy.chooseLanguage} />
              </p>
            </PosterMessage>

            {language && (
              <PosterMessage
                key={language.code}
                active={stage === "placeholder"}
                data-placeholder={stage === "placeholder" ? "video" : undefined}
                className="gap-1 sm:gap-2"
              >
                <p className="text-caption font-medium text-paper sm:text-body">
                  {placeholderBefore}
                  <LanguageName language={language} />
                  {placeholderAfter}
                </p>
                <p className="text-data text-paper/70 sm:text-caption">
                  <RichText text={copy.placeholderNote} />
                </p>
              </PosterMessage>
            )}

            <PosterMessage
              active={stage === "error"}
              className="gap-1 text-data text-paper/80 sm:text-body"
            >
              <p>
                <RichText text={errorMessage} />
              </p>
              <Button
                type="button"
                variant="link"
                onClick={onRetry}
                className="min-h-11 text-[0.875rem] font-normal text-paper"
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
