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
  /** Session not confirmed yet: follow the pre-paint hint (see VideoAccess) for the helper's geometry. */
  followHint: boolean;
};

/**
 * Language picker for the video file (the page itself stays in English).
 * Each option shows the English name plus the endonym, marked up with its
 * own `lang`/`dir`, so readers can find their language in their own script
 * (Arabic and Urdu run right to left inside their own span). The endonym
 * stays ink-muted on the teal-soft highlight (6.4:1).
 */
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
        // "" shows the placeholder again after a reset (Radix convention).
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

      {/* Only while locked; a hinted returning reader gets the unlocked geometry from first paint. */}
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
