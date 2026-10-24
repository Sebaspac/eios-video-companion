/*
 * /api/video: hands out one video source at a time, only behind the signed
 * access cookie set by POST /api/access (signature and expiry verified on
 * every request). The URL list itself stays server-side (lib/video-sources.ts).
 *
 *   GET ?lang=xx
 *     200 { ok: true, source: VideoSource | null }   null = file for this language not published yet
 *     400 { ok: false, reason: "unknown_language" }  lang is not one of the 13 codes
 *     401 { ok: false, reason: "locked" }            no valid access cookie
 *
 * When real files arrive, prefer short-lived signed URLs from the video host
 * over permanent public links, so a copied URL stops working.
 */

import { NextResponse, type NextRequest } from "next/server";

import { isVideoLanguageCode, type VideoResult } from "@/lib/access";
import { hasAccess } from "@/lib/access-cookie";
import { VIDEO_SOURCES } from "@/lib/video-sources";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" } as const;

function respond(body: VideoResult, status: number) {
  return NextResponse.json<VideoResult>(body, { status, headers: NO_STORE });
}

export async function GET(request: NextRequest) {
  if (!(await hasAccess(request))) {
    return respond({ ok: false, reason: "locked" }, 401);
  }

  const lang = request.nextUrl.searchParams.get("lang");
  if (!isVideoLanguageCode(lang)) {
    return respond({ ok: false, reason: "unknown_language" }, 400);
  }

  return respond({ ok: true, source: VIDEO_SOURCES[lang] }, 200);
}
