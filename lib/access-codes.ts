import "server-only";

import { parseAccessCode } from "@/lib/access";

export type AccessCodeConfig = {
  /** Canonical and sorted, so reordering ACCESS_CODES keeps the derived cookie key. */
  codes: readonly string[];
  digests: readonly Uint8Array[];
};

const encoder = new TextEncoder();

export async function sha256(text: string): Promise<Uint8Array<ArrayBuffer>> {
  return new Uint8Array(
    await crypto.subtle.digest("SHA-256", encoder.encode(text)),
  );
}

let cached: { raw: string; config: Promise<AccessCodeConfig | null> } | null =
  null;

async function build(raw: string): Promise<AccessCodeConfig | null> {
  const entries = raw
    .split(/[,\r\n]+/)
    .map((entry) => entry.trim())
    .filter(Boolean);

  const codes = new Set<string>();
  let skipped = 0;
  for (const entry of entries) {
    const code = parseAccessCode(entry);
    if (code) codes.add(code);
    else skipped += 1;
  }
  if (skipped > 0) {
    // Log the count only, never the entries.
    console.warn(
      `ACCESS_CODES: ignored ${skipped} malformed entr${skipped === 1 ? "y" : "ies"}`,
    );
  }
  if (codes.size === 0) return null;

  const sorted = [...codes].sort();
  return { codes: sorted, digests: await Promise.all(sorted.map(sha256)) };
}

/**
 * Parses ACCESS_CODES (comma or newline separated, any case, hyphens optional),
 * cached per process. Null when no valid code is set, so callers fail closed.
 */
export function getAccessCodeConfig(): Promise<AccessCodeConfig | null> {
  const raw = process.env.ACCESS_CODES ?? "";
  if (!cached || cached.raw !== raw) cached = { raw, config: build(raw) };
  return cached.config;
}

/** Compares hashes without returning early, so timing doesn't reveal how close a guess was. */
export async function isKnownAccessCode(
  code: string,
  config: AccessCodeConfig,
): Promise<boolean> {
  const digest = await sha256(code);
  let matches = 0;
  for (const known of config.digests) {
    let diff = 0;
    for (let index = 0; index < digest.length; index += 1) {
      diff |= digest[index]! ^ known[index]!;
    }
    matches |= Number(diff === 0);
  }
  return matches === 1;
}
