import "server-only";

import type { VideoLanguageCode } from "@/lib/site";

// Server-only so the URLs never ship to the client. The browser gets one
// source at a time from /api/video, and only with a valid access cookie.

export type VideoSource = {
  /** MP4 (H.264/AAC). HLS needs a player library in browsers without native HLS. */
  src: string;
  poster?: string;
  captions?: string;
};

// TODO: Add each language's file as it is delivered, then redeploy. null shows
// the "being prepared" placeholder.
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
