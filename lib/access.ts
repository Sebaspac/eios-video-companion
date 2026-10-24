/**
 * Shared helpers and API contract for the book access code
 * (format `XXXX-XXXX-XXXX`). Safe to import from client and server.
 */

import { VIDEO_LANGUAGES, type VideoLanguageCode } from "@/lib/site";
import type { VideoSource } from "@/lib/video-sources";

export const ACCESS_CODE_PATTERN = /^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

/** Letters and digits in a complete code, without hyphens. */
export const ACCESS_CODE_CHARS = 12;

const GROUP = 4;

/** Keeps only A–Z and 0–9 (case-insensitive), uppercased, not truncated. */
export function normaliseAccessCode(raw: string): string {
  return raw.replace(/[^a-z0-9]/gi, "").toUpperCase();
}

/**
 * Lenient formatter for the input field: uppercases, strips everything
 * outside A–Z/0–9, caps at 12 characters and inserts a hyphen after the
 * 4th and 8th character (no trailing hyphen, so backspace never gets stuck).
 */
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

/**
 * Strict parser for the server: after trimming, accepts only
 * `XXXX-XXXX-XXXX` or 12 consecutive letters/digits (any case) and returns
 * the canonical uppercase `XXXX-XXXX-XXXX`; anything else returns null.
 */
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

/** `ABCD-EFGH-7K2Q` → `••••-••••-7K2Q` (only the last group stays readable). */
export function maskAccessCode(code: string): string {
  return code.replace(/[A-Z0-9](?=.*-)/g, "•");
}

/** Last group of a code, for screen-reader text next to the masked code. */
export function lastAccessCodeGroup(code: string): string {
  return code.slice(-GROUP);
}

export function isVideoLanguageCode(value: unknown): value is VideoLanguageCode {
  return VIDEO_LANGUAGES.some((language) => language.code === value);
}

/* ------------------------------------------------------------------ */
/* API contract (see app/api/access/route.ts, app/api/video/route.ts)  */
/* ------------------------------------------------------------------ */

/** POST /api/access body */
export type AccessRequest = { code: string };

export type AccessFailureReason =
  | "format"
  | "not_recognised"
  | "too_large"
  | "too_many_attempts"
  | "unavailable";

/** POST /api/access response */
export type AccessResult =
  | { ok: true }
  | { ok: false; reason: AccessFailureReason };

/** GET and DELETE /api/access response */
export type AccessStatus = { unlocked: boolean };

export type VideoFailureReason = "locked" | "unknown_language";

/** GET /api/video?lang=xx response; `source: null` = file not delivered yet */
export type VideoResult =
  | { ok: true; source: VideoSource | null }
  | { ok: false; reason: VideoFailureReason };

/* ------------------------------------------------------------------ */
/* Language preference (browser only; access itself is a cookie)       */
/* ------------------------------------------------------------------ */

export const PREFERENCE_STORAGE_KEY = "eios-companion:v1";

/** The reader's last chosen video language, if storage is available and valid. */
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

/** Saves (or with `null` clears) the language preference. Never throws. */
export function writeLanguagePreference(language: VideoLanguageCode | null): void {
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
