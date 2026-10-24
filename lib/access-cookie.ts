import "server-only";

import type { NextRequest, NextResponse } from "next/server";

/**
 * The access gate: an httpOnly cookie set by POST /api/access once a book
 * code is accepted, checked by GET /api/access and GET /api/video.
 *
 * DEMO TOKEN — a constant value can be forged by anyone who reads this file.
 * The real code/licence service must issue a signed, verifiable token
 * (e.g. HMAC- or JWT-signed, bound to the licence, with an expiry), and
 * `hasAccess` must verify that signature instead of comparing a constant.
 */

export const ACCESS_COOKIE = "eios_access";

/**
 * Layout hint only, readable by the page's inline script before first paint
 * so a returning reader sees the compact "unlocked" geometry without a jump.
 * Never trusted for access: the server only checks ACCESS_COOKIE.
 */
export const ACCESS_HINT_COOKIE = "eios_access_hint";

const DEMO_TOKEN = "demo-unlocked-v1";

/** About six months, so readers can return to the video later. */
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

const baseOptions = {
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
} as const;

export function hasAccess(request: NextRequest): boolean {
  return request.cookies.get(ACCESS_COOKIE)?.value === DEMO_TOKEN;
}

export function grantAccess(response: NextResponse): void {
  response.cookies.set(ACCESS_COOKIE, DEMO_TOKEN, {
    ...baseOptions,
    httpOnly: true,
    maxAge: MAX_AGE_SECONDS,
  });
  response.cookies.set(ACCESS_HINT_COOKIE, "1", {
    ...baseOptions,
    httpOnly: false,
    maxAge: MAX_AGE_SECONDS,
  });
}

export function revokeAccess(response: NextResponse): void {
  response.cookies.set(ACCESS_COOKIE, "", { ...baseOptions, httpOnly: true, maxAge: 0 });
  response.cookies.set(ACCESS_HINT_COOKIE, "", { ...baseOptions, maxAge: 0 });
}

/** Keeps the layout hint in step with the real cookie (e.g. after the token expired). */
export function syncAccessHint(request: NextRequest, response: NextResponse): void {
  const hinted = request.cookies.get(ACCESS_HINT_COOKIE)?.value === "1";
  if (hasAccess(request)) {
    if (!hinted) {
      response.cookies.set(ACCESS_HINT_COOKIE, "1", {
        ...baseOptions,
        httpOnly: false,
        maxAge: MAX_AGE_SECONDS,
      });
    }
  } else if (hinted) {
    response.cookies.set(ACCESS_HINT_COOKIE, "", { ...baseOptions, maxAge: 0 });
  }
}
