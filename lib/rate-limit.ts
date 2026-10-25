import "server-only";

// Best-effort limit on failed attempts per client IP. State is in memory, so it is
// per function instance (Netlify runs several and recycles them), not global.
// Successful attempts never reset the counter, so a valid code can't clear it.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILURES = 10;
const MAX_TRACKED = 5_000;

type Entry = { failures: number; resetAt: number };

const entries = new Map<string, Entry>();

function prune(now: number) {
  for (const [key, entry] of entries) {
    if (entry.resetAt <= now) entries.delete(key);
  }
  if (entries.size > MAX_TRACKED) entries.clear();
}

export function clientKey(request: Request): string {
  const netlify = request.headers.get("x-nf-client-connection-ip")?.trim();
  const forwarded = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  return netlify || forwarded || "unknown";
}

export function retryAfterSeconds(key: string, now = Date.now()): number {
  const entry = entries.get(key);
  if (!entry || entry.resetAt <= now) return 0;
  return entry.failures >= MAX_FAILURES
    ? Math.ceil((entry.resetAt - now) / 1000)
    : 0;
}

export function recordFailure(key: string, now = Date.now()): void {
  if (entries.size >= MAX_TRACKED) prune(now);
  const entry = entries.get(key);
  if (!entry || entry.resetAt <= now) {
    entries.set(key, { failures: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.failures += 1;
  }
}
