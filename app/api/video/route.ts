/*
 * GET ?lang=xx. Failures return { ok: false, reason }.
 *   200 { ok: true, source }  source is null until that language's file is delivered
 *   400 unknown_language
 *   401 locked                no valid access cookie
 *
 * TODO: Switch to short-lived signed URLs from the video host once the files
 * exist, so a copied link stops working.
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
