import "server-only";

import type { NextRequest, NextResponse } from "next/server";

import { getAccessCodeConfig, sha256 } from "@/lib/access-codes";

/**
 * The access gate: an httpOnly cookie set by POST /api/access once a book
 * code is accepted, verified by GET /api/access and GET /api/video.
 *
 * Token: base64url(JSON { v: 1, exp: <unix seconds> }) + "." +
 * base64url(HMAC-SHA256(payload part)). Web Crypto only, so it runs in Node
 * and edge runtimes. Signature and expiry are checked on every request.
 *
 * Signing key: ACCESS_TOKEN_SECRET when set; otherwise derived as
 * SHA-256("eios-access-v1:" + the normalised, sorted ACCESS_CODES), so only
 * ACCESS_CODES is required and changing the codes ends all existing sessions.
 */

export const ACCESS_COOKIE = "eios_access";

/**
 * Layout hint only, readable by the page's inline script before first paint
 * so a returning reader sees the compact "unlocked" geometry without a jump.
 * Never trusted for access: the server only verifies ACCESS_COOKIE.
 */
export const ACCESS_HINT_COOKIE = "eios_access_hint";

/** About six months, so readers can return to the video later. */
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180;
const TOKEN_VERSION = 1;
const MAX_TOKEN_LENGTH = 512;

const baseOptions = {
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
} as const;

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[A-Za-z0-9_-]+$/.test(text)) return null;
  const base64 = text.replace(/-/g, "+").replace(/_/g, "/");
  try {
    const binary = atob(base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "="));
    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  } catch {
    return null;
  }
}

let cachedKey: { source: string; key: Promise<CryptoKey> } | null = null;

/** HMAC key for the current configuration, or null when nothing can sign (fail closed). */
async function signingKey(): Promise<CryptoKey | null> {
  const secret = process.env.ACCESS_TOKEN_SECRET?.trim();
  let source: string;
  if (secret) {
    source = `secret:${secret}`;
  } else {
    const config = await getAccessCodeConfig();
    if (!config) return null;
    source = `codes:${config.codes.join(",")}`;
  }

  if (!cachedKey || cachedKey.source !== source) {
    const material = secret
      ? encoder.encode(secret)
      : await sha256(`eios-access-v1:${source.slice("codes:".length)}`);
    cachedKey = {
      source,
      key: crypto.subtle.importKey(
        "raw",
        material,
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign", "verify"],
      ),
    };
  }
  return cachedKey.key;
}

async function createToken(key: CryptoKey): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS;
  const payload = toBase64Url(encoder.encode(JSON.stringify({ v: TOKEN_VERSION, exp })));
  const signature = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, encoder.encode(payload)),
  );
  return `${payload}.${toBase64Url(signature)}`;
}

async function verifyToken(token: string, key: CryptoKey): Promise<boolean> {
  if (token.length > MAX_TOKEN_LENGTH) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadPart, signaturePart] = parts as [string, string];
  const signature = fromBase64Url(signaturePart);
  if (!signature) return false;

  // crypto.subtle.verify compares in constant time.
  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    signature,
    encoder.encode(payloadPart),
  );
  if (!valid) return false;

  const payloadBytes = fromBase64Url(payloadPart);
  if (!payloadBytes) return false;
  try {
    const payload: unknown = JSON.parse(decoder.decode(payloadBytes));
    if (typeof payload !== "object" || payload === null) return false;
    const { v, exp } = payload as { v?: unknown; exp?: unknown };
    return (
      v === TOKEN_VERSION &&
      typeof exp === "number" &&
      exp > Math.floor(Date.now() / 1000)
    );
  } catch {
    return false;
  }
}

/** Verifies the access cookie's signature and expiry. */
export async function hasAccess(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) return false;
  const key = await signingKey();
  return key ? verifyToken(token, key) : false;
}

/** Issues a fresh signed access cookie (and the layout hint). False when signing is not configured. */
export async function grantAccess(response: NextResponse): Promise<boolean> {
  const key = await signingKey();
  if (!key) return false;
  response.cookies.set(ACCESS_COOKIE, await createToken(key), {
    ...baseOptions,
    httpOnly: true,
    maxAge: MAX_AGE_SECONDS,
  });
  response.cookies.set(ACCESS_HINT_COOKIE, "1", {
    ...baseOptions,
    httpOnly: false,
    maxAge: MAX_AGE_SECONDS,
  });
  return true;
}

export function revokeAccess(response: NextResponse): void {
  response.cookies.set(ACCESS_COOKIE, "", { ...baseOptions, httpOnly: true, maxAge: 0 });
  response.cookies.set(ACCESS_HINT_COOKIE, "", { ...baseOptions, maxAge: 0 });
}

/** Keeps the layout hint in step with the verified access state (e.g. after expiry or a code change). */
export function syncAccessHint(
  request: NextRequest,
  response: NextResponse,
  unlocked: boolean,
): void {
  const hinted = request.cookies.get(ACCESS_HINT_COOKIE)?.value === "1";
  if (unlocked && !hinted) {
    response.cookies.set(ACCESS_HINT_COOKIE, "1", {
      ...baseOptions,
      httpOnly: false,
      maxAge: MAX_AGE_SECONDS,
    });
  } else if (!unlocked && hinted) {
    response.cookies.set(ACCESS_HINT_COOKIE, "", { ...baseOptions, maxAge: 0 });
  }
}
