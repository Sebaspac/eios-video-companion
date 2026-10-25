/*
 * POST { code }. Failures return { ok: false, reason }.
 *   200 { ok: true }       sets the signed access cookie (180 days) and the layout hint
 *   400 format             not a valid code, or bad JSON
 *   401 not_recognised     well-formed but not in ACCESS_CODES
 *   413 too_large          body over 1 KB
 *   429 too_many_attempts  10 failures per IP in 10 minutes; sends Retry-After
 *   503 unavailable        ACCESS_CODES not set (fails closed)
 * GET    200 { unlocked }, also re-syncs the hint cookie
 * DELETE 200 { unlocked: false }, clears both cookies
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

function result(
  body: AccessResult,
  status: number,
  headers?: Record<string, string>,
) {
  return NextResponse.json<AccessResult>(body, {
    status,
    headers: { ...NO_STORE, ...headers },
  });
}

function status(unlocked: boolean) {
  return NextResponse.json<AccessStatus>({ unlocked }, { headers: NO_STORE });
}

// Null once the body exceeds `limit`. Content-Length can be missing or wrong,
// so the streamed bytes are counted as well.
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
