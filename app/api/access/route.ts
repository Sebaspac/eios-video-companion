/*
 * /api/access: book-code check and access session.
 *
 * Environment (server-only, set in Netlify → Site configuration → Environment variables):
 *   ACCESS_CODES          required. Valid book codes, comma- and/or newline-separated,
 *                         any case, with or without hyphens. Missing/empty → POST answers 503.
 *   ACCESS_TOKEN_SECRET   optional. HMAC key for the access cookie. Without it the key is
 *                         derived from ACCESS_CODES, so changing the codes ends all sessions.
 *
 * Contract:
 *   POST   body { code: string }, max 1 KB
 *          200 { ok: true }                                accepted; sets the signed httpOnly cookie
 *                                                          `eios_access` (180 days) and the layout-only
 *                                                          hint cookie `eios_access_hint`
 *          400 { ok: false, reason: "format" }             not XXXX-XXXX-XXXX / 12 letters+digits, or bad JSON
 *          401 { ok: false, reason: "not_recognised" }     well-formed but not in ACCESS_CODES
 *          413 { ok: false, reason: "too_large" }          body over 1 KB
 *          429 { ok: false, reason: "too_many_attempts" }  10 failed codes per IP in 10 minutes (Retry-After)
 *          503 { ok: false, reason: "unavailable" }        ACCESS_CODES not configured (fails closed)
 *   GET    200 { unlocked: boolean }                       cookie signature + expiry verified; re-syncs the hint
 *   DELETE 200 { unlocked: false }                         clears both cookies ("Use a different code")
 */

import { NextResponse, type NextRequest } from "next/server";

import {
  grantAccess,
  hasAccess,
  revokeAccess,
  syncAccessHint,
} from "@/lib/access-cookie";
import { getAccessCodeConfig, isKnownAccessCode } from "@/lib/access-codes";
import {
  parseAccessCode,
  type AccessResult,
  type AccessStatus,
} from "@/lib/access";
import { clientKey, recordFailure, retryAfterSeconds } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 1024;
const NO_STORE = { "Cache-Control": "no-store" } as const;

function result(body: AccessResult, status: number, headers?: Record<string, string>) {
  return NextResponse.json<AccessResult>(body, {
    status,
    headers: { ...NO_STORE, ...headers },
  });
}

function status(unlocked: boolean) {
  return NextResponse.json<AccessStatus>({ unlocked }, { headers: NO_STORE });
}

/** Reads the body as text, giving up (null) as soon as it exceeds `limit` bytes. */
async function readBodyCapped(
  request: Request,
  limit: number,
): Promise<string | null> {
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > limit) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

export async function POST(request: NextRequest) {
  const config = await getAccessCodeConfig();
  if (!config) {
    console.error("ACCESS_CODES is not configured");
    return result({ ok: false, reason: "unavailable" }, 503);
  }

  const client = clientKey(request);
  const wait = retryAfterSeconds(client);
  if (wait > 0) {
    return result({ ok: false, reason: "too_many_attempts" }, 429, {
      "Retry-After": String(wait),
    });
  }

  const text = await readBodyCapped(request, MAX_BODY_BYTES);
  if (text === null) {
    return result({ ok: false, reason: "too_large" }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(text);
  } catch {
    return result({ ok: false, reason: "format" }, 400);
  }

  const raw =
    typeof payload === "object" && payload !== null
      ? (payload as { code?: unknown }).code
      : undefined;
  const code = typeof raw === "string" ? parseAccessCode(raw) : null;
  if (!code) {
    return result({ ok: false, reason: "format" }, 400);
  }

  if (!(await isKnownAccessCode(code, config))) {
    recordFailure(client);
    return result({ ok: false, reason: "not_recognised" }, 401);
  }

  const response = result({ ok: true }, 200);
  if (!(await grantAccess(response))) {
    console.error("ACCESS_CODES is not configured");
    return result({ ok: false, reason: "unavailable" }, 503);
  }
  return response;
}

export async function GET(request: NextRequest) {
  const unlocked = await hasAccess(request);
  const response = status(unlocked);
  syncAccessHint(request, response, unlocked);
  return response;
}

export function DELETE() {
  const response = status(false);
  revokeAccess(response);
  return response;
}
