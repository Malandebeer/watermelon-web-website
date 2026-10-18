type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const stores = new Map<string, Map<string, RateLimitEntry>>();

/**
 * Simple in-memory sliding-window limiter.
 * Fine for a solo studio site; resets on cold starts / isolate recycle.
 */
export function isRateLimited(
  bucket: string,
  key: string,
  {
    windowMs,
    max,
  }: {
    windowMs: number;
    max: number;
  },
) {
  let store = stores.get(bucket);
  if (!store) {
    store = new Map();
    stores.set(bucket, store);
  }

  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  entry.count += 1;
  store.set(key, entry);
  return entry.count > max;
}

export function getClientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim() ||
    "unknown"
  );
}
