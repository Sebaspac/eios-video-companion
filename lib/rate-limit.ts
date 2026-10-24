import "server-only";

/**
 * Best-effort limiter for failed code attempts: at most MAX_FAILURES per
 * client IP per WINDOW. State lives in memory, so it is per function
 * instance (Netlify may run several and recycles them); it slows down
 * guessing from one address, it is not a global guarantee. Successful
 * attempts never reset the counter, so a valid code cannot be used to
 * clear it.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILURES = 10;
/** Upper bound on tracked addresses, so the map cannot grow without limit. */
const MAX_TRACKED = 5_000;

type Entry = { failures: number; resetAt: number };

const entries = new Map<string, Entry>();

function prune(now: number) {
  for (const [key, entry] of entries) {
    if (entry.resetAt <= now) entries.delete(key);
  }
  if (entries.size > MAX_TRACKED) entries.clear();
}

/** Client address as seen by Netlify (falls back to the first x-forwarded-for hop). */
export function clientKey(request: Request): string {
  const netlify = request.headers.get("x-nf-client-connection-ip")?.trim();
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return netlify || forwarded || "unknown";
}

/** Seconds until this client may try again, or 0 when it is not limited. */
export function retryAfterSeconds(key: string, now = Date.now()): number {
  const entry = entries.get(key);
  if (!entry || entry.resetAt <= now) return 0;
  return entry.failures >= MAX_FAILURES ? Math.ceil((entry.resetAt - now) / 1000) : 0;
}

/** Counts one failed attempt for this client. */
export function recordFailure(key: string, now = Date.now()): void {
  if (entries.size >= MAX_TRACKED) prune(now);
  const entry = entries.get(key);
  if (!entry || entry.resetAt <= now) {
    entries.set(key, { failures: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.failures += 1;
  }
}
