"use client";

import type * as React from "react";

import { RichText } from "@/components/brand/book-title";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { isVideoLanguageCode } from "@/lib/access";
import { content } from "@/lib/content";
import { VIDEO_LANGUAGES, type VideoLanguageCode } from "@/lib/site";
import { cn } from "@/lib/utils";

type LanguageSelectProps = {
  triggerId: string;
  helperId: string;
  triggerRef: React.Ref<HTMLButtonElement>;
  disabled: boolean;
  value: VideoLanguageCode | undefined;
  onValueChange: (code: VideoLanguageCode) => void;
  /** Until the session is known, let VideoAccess's pre-paint hint hide the helper. */
  followHint: boolean;
};

/** Picks the video's language only; the page itself stays in English. */
export function LanguageSelect({
  triggerId,
  helperId,
  triggerRef,
  disabled,
  value,
  onValueChange,
  followHint,
}: LanguageSelectProps) {
  return (
    <div className="flex flex-col gap-3">
      <Label htmlFor={triggerId}>{content.access.language.label}</Label>

      <Select
        // Radix needs "" rather than undefined to show the placeholder again after a reset.
        value={value ?? ""}
        onValueChange={(next) => {
          if (isVideoLanguageCode(next)) onValueChange(next);
        }}
        disabled={disabled}
      >
        <SelectTrigger
          ref={triggerRef}
          id={triggerId}
          aria-describedby={disabled ? helperId : undefined}
        >
          <SelectValue placeholder={content.access.language.placeholder} />
        </SelectTrigger>
        <SelectContent position="popper">
          {VIDEO_LANGUAGES.map((language) => (
            <SelectItem
              key={language.code}
              value={language.code}
              textValue={language.label}
            >
              <span>{language.label}</span>
              {language.native !== language.label && (
                <span
                  lang={language.code}
                  dir={"dir" in language ? language.dir : undefined}
                  className="truncate font-normal text-ink-muted"
                >
                  {language.native}
                </span>
              )}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {disabled && (
        <p
          id={helperId}
          className={cn(
            "text-caption text-ink-muted",
            followHint && "group-data-[access-hint=unlocked]/access:hidden",
          )}
        >
          <RichText text={content.access.language.lockedHelper} />
        </p>
      )}
    </div>
  );
}
