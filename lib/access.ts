// Shared by client and server code: keep it free of server-only imports.

import { VIDEO_LANGUAGES, type VideoLanguageCode } from "@/lib/site";
import type { VideoSource } from "@/lib/video-sources";

export const ACCESS_CODE_PATTERN = /^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

export const ACCESS_CODE_CHARS = 12;

const GROUP = 4;

export function normaliseAccessCode(raw: string): string {
  return raw.replace(/[^a-z0-9]/gi, "").toUpperCase();
}

/** Formats input while typing. No trailing hyphen, so backspace never gets stuck on one. */
export function formatAccessCode(raw: string): string {
  const chars = normaliseAccessCode(raw).slice(0, ACCESS_CODE_CHARS);
  const groups: string[] = [];
  for (let i = 0; i < chars.length; i += GROUP) {
    groups.push(chars.slice(i, i + GROUP));
  }
  return groups.join("-");
}

export function isCompleteAccessCode(code: string): boolean {
  return ACCESS_CODE_PATTERN.test(code);
}

/** Strict counterpart to formatAccessCode: canonical XXXX-XXXX-XXXX, or null. */
export function parseAccessCode(input: string): string | null {
  const candidate = input.trim();
  if (/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/i.test(candidate)) {
    return candidate.toUpperCase();
  }
  if (/^[A-Z0-9]{12}$/i.test(candidate)) {
    return formatAccessCode(candidate);
  }
  return null;
}

/** Masks every group except the last one. */
export function maskAccessCode(code: string): string {
  return code.replace(/[A-Z0-9](?=.*-)/g, "•");
}

export function lastAccessCodeGroup(code: string): string {
  return code.slice(-GROUP);
}

export function isVideoLanguageCode(
  value: unknown,
): value is VideoLanguageCode {
  return VIDEO_LANGUAGES.some((language) => language.code === value);
}

// Request and response types for app/api/access and app/api/video.

export type AccessRequest = { code: string };

export type AccessFailureReason =
  | "format"
  | "not_recognised"
  | "too_large"
  | "too_many_attempts"
  | "unavailable";

export type AccessResult =
  { ok: true } | { ok: false; reason: AccessFailureReason };

export type AccessStatus = { unlocked: boolean };

export type VideoFailureReason = "locked" | "unknown_language";

/** `source` is null until the file for that language is delivered. */
export type VideoResult =
  | { ok: true; source: VideoSource | null }
  | { ok: false; reason: VideoFailureReason };

export const PREFERENCE_STORAGE_KEY = "eios-companion:v1";

export function readLanguagePreference(): VideoLanguageCode | undefined {
  try {
    const raw = window.localStorage.getItem(PREFERENCE_STORAGE_KEY);
    if (!raw) return undefined;
    const parsed: unknown = JSON.parse(raw);
    const language =
      typeof parsed === "object" && parsed !== null
        ? (parsed as { language?: unknown }).language
        : undefined;
    return isVideoLanguageCode(language) ? language : undefined;
  } catch {
    return undefined;
  }
}

export function writeLanguagePreference(
  language: VideoLanguageCode | null,
): void {
  try {
    if (language) {
      window.localStorage.setItem(
        PREFERENCE_STORAGE_KEY,
        JSON.stringify({ language }),
      );
    } else {
      window.localStorage.removeItem(PREFERENCE_STORAGE_KEY);
    }
  } catch {
    // Private mode or blocked storage: the preference just isn't remembered.
  }
}
