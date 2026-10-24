import "server-only";

import type { VideoLanguageCode } from "@/lib/site";

/**
 * Video file per language. Server-only: the URLs never ship in client
 * JavaScript; the browser receives one source at a time from
 * GET /api/video?lang=xx, and only with a valid access cookie.
 */

export type VideoSource = {
  /** MP4 (H.264/AAC). HLS needs a player library in browsers without native HLS. */
  src: string;
  /** Optional still frame shown before playback */
  poster?: string;
  /** Optional WebVTT captions */
  captions?: string;
};

/**
 * Add each language's file here when it is delivered (then redeploy).
 * `null` shows "The {Language} video is being prepared. Please check back soon."
 */
export const VIDEO_SOURCES: Record<VideoLanguageCode, VideoSource | null> = {
  de: null,
  en: null,
  es: null,
  fr: null,
  zh: null,
  ar: null,
  id: null,
  ur: null,
  pt: null,
  bn: null,
  ru: null,
  hi: null,
  ja: null,
};
