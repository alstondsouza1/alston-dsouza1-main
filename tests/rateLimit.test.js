import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  createRateLimiter,
  getClientKey,
  resetRateLimiters,
} from "@/lib/rateLimit";

const req = (headers = {}) => ({
  headers: { get: (key) => headers[key.toLowerCase()] ?? null },
});

describe("getClientKey", () => {
  afterEach(() => {
    delete process.env.VERCEL;
  });
  it("trusts only Vercel's single validated IP on Vercel", () => {
    process.env.VERCEL = "1";
    expect(getClientKey(req({ "x-vercel-forwarded-for": "1.1.1.1" }))).toBe(
      "1.1.1.1"
    );
    expect(
      getClientKey(req({ "x-vercel-forwarded-for": "1.1.1.1, 2.2.2.2" }))
    ).toBe("unknown");
    expect(getClientKey(req({ "x-forwarded-for": "1.1.1.1" }))).toBe("unknown");
  });
  it("does not trust proxy headers on other deployments", () => {
    delete process.env.VERCEL;
    expect(getClientKey(req({ "x-vercel-forwarded-for": "1.1.1.1" }))).toBe(
      "unknown"
    );
  });
});

describe("createRateLimiter", () => {
  beforeEach(() => resetRateLimiters());

  it("allows up to max requests then blocks", () => {
    const limited = createRateLimiter({ name: "t1", windowMs: 1000, max: 3 });
    expect(limited("ip")).toBe(false);
    expect(limited("ip")).toBe(false);
    expect(limited("ip")).toBe(false);
    expect(limited("ip")).toBe(true);
  });

  it("tracks each client independently", () => {
    const limited = createRateLimiter({ name: "t2", windowMs: 1000, max: 1 });
    expect(limited("a")).toBe(false);
    expect(limited("b")).toBe(false);
    expect(limited("a")).toBe(true);
  });

  it("lets requests through again once the window passes", () => {
    const limited = createRateLimiter({ name: "t3", windowMs: 1000, max: 1 });
    expect(limited("ip", 0)).toBe(false);
    expect(limited("ip", 500)).toBe(true);
    expect(limited("ip", 1500)).toBe(false);
  });

  it("keeps separately named limiters from sharing a budget", () => {
    const a = createRateLimiter({ name: "t4a", windowMs: 1000, max: 1 });
    const b = createRateLimiter({ name: "t4b", windowMs: 1000, max: 1 });
    expect(a("ip")).toBe(false);
    // b has its own bucket, so this must not be blocked by a's request.
    expect(b("ip")).toBe(false);
  });

  it("reuses one bucket for limiters created with the same name", () => {
    const first = createRateLimiter({ name: "t5", windowMs: 1000, max: 1 });
    const second = createRateLimiter({ name: "t5", windowMs: 1000, max: 1 });
    expect(first("ip")).toBe(false);
    expect(second("ip")).toBe(true);
  });

  it("is actually cleared by resetRateLimiters", () => {
    const limited = createRateLimiter({ name: "t6", windowMs: 1000, max: 1 });
    expect(limited("ip")).toBe(false);
    expect(limited("ip")).toBe(true);
    resetRateLimiters();
    expect(limited("ip")).toBe(false);
  });
  it("fails closed at capacity and reclaims expired entries", () => {
    const limited = createRateLimiter({
      name: "capacity",
      windowMs: 1000,
      max: 1,
      capacity: 2,
    });
    expect(limited("a", 0)).toBe(false);
    expect(limited("b", 0)).toBe(false);
    expect(limited("c", 1)).toBe(true);
    expect(limited("c", 1000)).toBe(false);
  });
});
