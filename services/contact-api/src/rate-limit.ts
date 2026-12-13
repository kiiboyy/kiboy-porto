/**
 * Rate limiter fixed-window di memori.
 * Catatan: di serverless tiap instance punya memori sendiri, jadi ini lapisan dasar.
 * Untuk limit global, ganti store dengan Upstash Redis / Vercel KV (lihat docs/ARCHITECTURE.md).
 */
export function createRateLimiter(limit: number, windowMs: number, now: () => number = Date.now) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return {
    check(key: string): { allowed: boolean; retryAfter: number } {
      const t = now();
      const entry = hits.get(key);
      if (!entry || entry.resetAt <= t) {
        hits.set(key, { count: 1, resetAt: t + windowMs });
        if (hits.size > 5000) for (const [k, v] of hits) if (v.resetAt <= t) hits.delete(k);
        return { allowed: true, retryAfter: 0 };
      }
      entry.count += 1;
      return { allowed: entry.count <= limit, retryAfter: Math.ceil((entry.resetAt - t) / 1000) };
    },
  };
}
