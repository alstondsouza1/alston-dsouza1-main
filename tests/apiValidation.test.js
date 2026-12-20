import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST as contact } from "@/app/api/contact/route";
import { POST as clientError } from "@/app/api/client-error/route";
import { resetRateLimiters } from "@/lib/rateLimit";

const env = {
  RECAPTCHA_SECRET_KEY: "test",
  EMAILJS_SERVICE_ID: "test",
  EMAILJS_TEMPLATE_ID: "test",
  EMAILJS_PUBLIC_KEY: "test",
  EMAILJS_PRIVATE_KEY: "test",
};
const request = (body, type = "application/json") =>
  new Request("http://localhost/api", {
    method: "POST",
    headers: { "content-type": type },
    body,
  });

beforeEach(() => {
  Object.assign(process.env, env);
  resetRateLimiters();
  vi.restoreAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe.each([
  ["contact", contact],
  ["client error", clientError],
])("%s request validation", (_name, handler) => {
  it.each(["", "{", "null", "[]", '"text"', "42"])(
    "rejects invalid body %j",
    async (body) => {
      expect((await handler(request(body))).status).toBe(400);
    }
  );
  it("rejects wrong content types and bodies above the byte limit", async () => {
    expect((await handler(request("{}", "text/plain"))).status).toBe(415);
    expect(
      (await handler(request(JSON.stringify({ value: "x".repeat(40000) }))))
        .status
    ).toBe(413);
  });
});

describe("error reporting", () => {
  it("rejects invalid source types and logs no supplied personal content", async () => {
    expect(
      (await clientError(request(JSON.stringify({ source: 12 })))).status
    ).toBe(400);
    expect(
      (
        await clientError(
          request(
            JSON.stringify({
              source: "app-boundary",
              message: "private message",
              path: "/private",
            })
          )
        )
      ).status
    ).toBe(202);
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toMatch(
      /private/
    );
  });
});

describe("provider failures", () => {
  it.each(["captcha", "email"])(
    "handles a %s timeout without logging details",
    async (provider) => {
      const fetchMock = vi.fn(async (_url, options) => {
        expect(options.signal).toBeInstanceOf(AbortSignal);
        if (provider === "captcha" || fetchMock.mock.calls.length === 2)
          throw new Error("private provider detail");
        return { ok: true, json: async () => ({ success: true }) };
      });
      vi.stubGlobal("fetch", fetchMock);
      const res = await contact(
        request(
          JSON.stringify({
            name: "José",
            email: "user@例え.テスト",
            subject: "Hello",
            message: "Message",
            captchaToken: "token",
          })
        )
      );
      expect(res.status).toBe(502);
      expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain(
        "private provider detail"
      );
      vi.unstubAllGlobals();
    }
  );
});
