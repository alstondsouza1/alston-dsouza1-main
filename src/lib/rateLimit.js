import { isIP } from "node:net";

// Per-instance only: serverless instances do not share these buckets.
const buckets = new Map();
const DEFAULT_CAPACITY = 5000;

export function getClientKey(request) {
  // These headers are only trusted when the app is deployed behind Vercel.
  // Other deployments share an unknown bucket until a trusted proxy is configured.
  if (process.env.VERCEL !== "1") return "unknown";
  const value = request.headers.get("x-vercel-forwarded-for")?.trim();
  return value && isIP(value) ? value : "unknown";
}

export function createRateLimiter({
  name,
  windowMs,
  max,
  capacity = DEFAULT_CAPACITY,
}) {
  if (!buckets.has(name)) buckets.set(name, new Map());
  const requests = buckets.get(name);
  return function isRateLimited(clientKey, now = Date.now()) {
    const timestamps = (requests.get(clientKey) || []).filter(
      (time) => now - time < windowMs
    );
    if (timestamps.length >= max) {
      requests.set(clientKey, timestamps);
      return true;
    }
    if (!requests.has(clientKey) && requests.size >= capacity) {
      for (const [key, values] of requests) {
        if (values.every((time) => now - time >= windowMs))
          requests.delete(key);
      }
      // Fail closed at capacity; do not evict active clients to make room.
      if (requests.size >= capacity) return true;
    }
    timestamps.push(now);
    requests.set(clientKey, timestamps);
    return false;
  };
}

export function resetRateLimiters() {
  for (const requests of buckets.values()) requests.clear();
}
