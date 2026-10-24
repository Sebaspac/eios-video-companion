/*
 * /api/access: book-code check and access session.
 *
 * DEMO VALIDATION — replace the code check with the real licence/code
 * service and the cookie value with a signed token (see lib/access-cookie.ts);
 * keep this response contract:
 *
 *   POST   body { code: string }, max 1 KB
 *          200 { ok: true }                             accepted, sets httpOnly cookie `eios_access`
 *                                                       (+ layout-only hint cookie `eios_access_hint`)
 *          400 { ok: false, reason: "format" }          not XXXX-XXXX-XXXX / 12 letters+digits, or bad JSON
 *          401 { ok: false, reason: "not_recognised" }  well-formed but unknown
 *          413 { ok: false, reason: "too_large" }       body over 1 KB
 *   GET    200 { unlocked: boolean }                    from the cookie; re-syncs the hint cookie
 *   DELETE 200 { unlocked: false }                      clears both cookies ("Use a different code")
 *
 * Demo rule: every well-formed code is accepted except "0000-0000-0000",
 * which is rejected so reviewers can see the error state.
 *
 * The real service also needs rate limiting (per IP and per code), since a
 * 12-character code space can otherwise be probed.
 */

import { NextResponse, type NextRequest } from "next/server";

import {
  grantAccess,
  hasAccess,
  revokeAccess,
  syncAccessHint,
} from "@/lib/access-cookie";
import {
  parseAccessCode,
  type AccessResult,
  type AccessStatus,
} from "@/lib/access";

export const dynamic = "force-dynamic";

const DEMO_REJECTED_CODE = "0000-0000-0000";
const MAX_BODY_BYTES = 1024;
const NO_STORE = { "Cache-Control": "no-store" } as const;

function result(body: AccessResult, status: number) {
  return NextResponse.json<AccessResult>(body, { status, headers: NO_STORE });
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

  if (code === DEMO_REJECTED_CODE) {
    return result({ ok: false, reason: "not_recognised" }, 401);
  }

  const response = result({ ok: true }, 200);
  grantAccess(response);
  return response;
}

export function GET(request: NextRequest) {
  const response = status(hasAccess(request));
  syncAccessHint(request, response);
  return response;
}

export function DELETE() {
  const response = status(false);
  revokeAccess(response);
  return response;
}
