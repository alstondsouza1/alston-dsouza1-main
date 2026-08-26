// Best-effort in-process throttle. Serverless instances are recycled and not
// shared, so this slows casual abuse rather than guaranteeing a global limit.
// Swap for a shared store (Upstash, Vercel KV) if that stops being enough.
//
// Each caller gets its own bucket, so the contact form and the error sink have
// independent budgets and cannot starve each other.
const buckets = new Map();
const MAX_TRACKED_CLIENTS = 5000;

export function getClientKey(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

export function createRateLimiter({ name, windowMs, max }) {
  if (!buckets.has(name)) buckets.set(name, new Map());
  const requests = buckets.get(name);

  return function isRateLimited(clientKey, now = Date.now()) {
    const timestamps = (requests.get(clientKey) || []).filter(
      (timestamp) => now - timestamp < windowMs
    );

    if (timestamps.length >= max) {
      requests.set(clientKey, timestamps);
      return true;
    }

    timestamps.push(now);
    requests.set(clientKey, timestamps);

    // Keep the map from growing without bound on a long-lived instance.
    if (requests.size > MAX_TRACKED_CLIENTS) {
      for (const [key, values] of requests) {
        if (values.every((timestamp) => now - timestamp >= windowMs)) {
          requests.delete(key);
        }
      }
    }

    return false;
  };
}

// Exposed for tests so one case cannot leak state into the next. Clears each
// bucket in place rather than dropping the outer map — limiters close over
// their own Map, so replacing it here would leave them pointing at the old one.
export function resetRateLimiters() {
  for (const requests of buckets.values()) {
    requests.clear();
  }
}
