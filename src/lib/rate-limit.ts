interface RateLimitBucket {
  timestamps: number[];
  expiresAt: number;
}

const MAX_BUCKETS = 5000;
const buckets = new Map<string, RateLimitBucket>();

function evictExpired(now: number) {
  if (buckets.size < MAX_BUCKETS) return;
  for (const [k, bucket] of buckets) {
    if (bucket.expiresAt <= now) {
      buckets.delete(k);
    }
  }
  // If still above cap after removing expired entries, drop oldest entries
  while (buckets.size >= MAX_BUCKETS) {
    const firstKey = buckets.keys().next().value;
    if (!firstKey) break;
    buckets.delete(firstKey);
  }
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  evictExpired(now);

  const windowStart = now - windowMs;
  const existing = buckets.get(key);
  const recent = existing
    ? existing.timestamps.filter((ts) => ts > windowStart)
    : [];

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    buckets.set(key, { timestamps: recent, expiresAt: now + windowMs });
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  buckets.set(key, { timestamps: recent, expiresAt: now + windowMs });
  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}
