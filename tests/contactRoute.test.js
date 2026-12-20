import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { POST } from "@/app/api/contact/route";
import { resetRateLimiters } from "@/lib/rateLimit";

const SITEVERIFY = "https://www.google.com/recaptcha/api/siteverify";
const EMAILJS = "https://api.emailjs.com/api/v1.0/email/send";

const ENV = {
  RECAPTCHA_SECRET_KEY: "test-secret",
  EMAILJS_SERVICE_ID: "test-service",
  EMAILJS_TEMPLATE_ID: "test-template",
  EMAILJS_PUBLIC_KEY: "test-public",
  EMAILJS_PRIVATE_KEY: "test-private",
};

const validBody = {
  name: "Ada",
  email: "ada@example.com",
  subject: "Hello",
  message: "Nice site",
  captchaToken: "token-from-widget",
};

// Each test gets a distinct IP so the module-level rate limiter cannot make
// one case fail because of another's requests.
let ipCounter = 0;
function request(body, { ip } = {}) {
  const clientIp = ip ?? `10.0.0.${++ipCounter}`;
  return {
    headers: {
      get: (key) =>
        key.toLowerCase() === "x-vercel-forwarded-for" ? clientIp : null,
    },
    json: async () => {
      if (typeof body === "string") throw new Error("invalid json");
      return body;
    },
  };
}

/** Stubs fetch: captcha verdict first, then the EmailJS response. */
function stubFetch({ captchaOk = true, codes = [], emailStatus = 200 } = {}) {
  return vi.fn(async (url) => {
    if (String(url) === SITEVERIFY) {
      return {
        ok: true,
        json: async () => ({
          success: captchaOk,
          ...(captchaOk ? {} : { "error-codes": codes }),
        }),
      };
    }

    if (String(url) === EMAILJS) {
      return {
        ok: emailStatus >= 200 && emailStatus < 300,
        status: emailStatus,
        text: async () => "provider detail that must not reach the visitor",
      };
    }

    throw new Error(`unexpected fetch to ${url}`);
  });
}

beforeEach(() => {
  resetRateLimiters();
  Object.assign(process.env, ENV);
  vi.stubEnv("VERCEL", "1");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe("configuration guard", () => {
  it("returns 503 when a server key is missing, without calling out", async () => {
    delete process.env.EMAILJS_PRIVATE_KEY;
    global.fetch = stubFetch();

    const res = await POST(request(validBody));

    expect(res.status).toBe(503);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("does not name the missing variable to the visitor", async () => {
    delete process.env.RECAPTCHA_SECRET_KEY;
    global.fetch = stubFetch();

    const body = await (await POST(request(validBody))).json();

    expect(body.error).not.toMatch(/RECAPTCHA|EMAILJS/i);
  });
});

describe("input validation", () => {
  beforeEach(() => {
    global.fetch = stubFetch();
  });

  it("rejects malformed JSON", async () => {
    const res = await POST(request("not json"));
    expect(res.status).toBe(400);
  });

  it.each([
    ["name", { ...validBody, name: "" }],
    ["email", { ...validBody, email: "" }],
    ["subject", { ...validBody, subject: "" }],
    ["message", { ...validBody, message: "" }],
  ])("rejects a blank %s", async (_field, body) => {
    const res = await POST(request(body));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toMatch(/fill out all fields/i);
  });

  it("treats whitespace-only fields as blank", async () => {
    const res = await POST(request({ ...validBody, name: "   " }));
    expect(res.status).toBe(400);
  });

  it("rejects non-string fields instead of coercing them", async () => {
    const res = await POST(request({ ...validBody, name: { evil: true } }));
    expect(res.status).toBe(400);
  });

  it.each(["notanemail", "no@tld", "@example.com", "spaces in@email.com"])(
    "rejects the invalid email %j",
    async (email) => {
      const res = await POST(request({ ...validBody, email }));
      expect(res.status).toBe(400);
      expect((await res.json()).error).toMatch(/valid email/i);
    }
  );

  it("requires a captcha token", async () => {
    const { captchaToken, ...withoutToken } = validBody;
    const res = await POST(request(withoutToken));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toMatch(/CAPTCHA/i);
  });

  it("caps oversized fields rather than forwarding them whole", async () => {
    global.fetch = stubFetch();
    await POST(request({ ...validBody, message: "x".repeat(9000) }));

    const emailCall = global.fetch.mock.calls.find(
      ([url]) => String(url) === EMAILJS
    );
    const sent = JSON.parse(emailCall[1].body);

    expect(sent.template_params.message.length).toBe(5000);
  });
});

describe("captcha verification", () => {
  it("sends the secret and the token to Google", async () => {
    global.fetch = stubFetch();
    await POST(request(validBody, { ip: "9.9.9.9" }));

    const call = global.fetch.mock.calls.find(
      ([url]) => String(url) === SITEVERIFY
    );
    const params = call[1].body;

    expect(params.get("secret")).toBe("test-secret");
    expect(params.get("response")).toBe("token-from-widget");
    expect(params.get("remoteip")).toBe("9.9.9.9");
  });

  it("rejects the submission when Google says the token is bad", async () => {
    global.fetch = stubFetch({
      captchaOk: false,
      codes: ["invalid-input-response"],
    });

    const res = await POST(request(validBody));

    expect(res.status).toBe(400);
    expect((await res.json()).error).toMatch(/CAPTCHA verification failed/i);
  });

  it("never sends the email when the captcha fails", async () => {
    global.fetch = stubFetch({ captchaOk: false });
    await POST(request(validBody));

    const emailCalls = global.fetch.mock.calls.filter(
      ([url]) => String(url) === EMAILJS
    );
    expect(emailCalls).toHaveLength(0);
  });

  it("logs Google's error codes so a bad secret is diagnosable", async () => {
    global.fetch = stubFetch({
      captchaOk: false,
      codes: ["invalid-input-secret"],
    });

    await POST(request(validBody));

    expect(console.error).toHaveBeenCalledWith(
      expect.stringContaining("invalid-input-secret")
    );
  });

  it("returns 502 when Google is unreachable", async () => {
    global.fetch = vi.fn(async () => {
      throw new Error("network down");
    });

    const res = await POST(request(validBody));
    expect(res.status).toBe(502);
  });
});

describe("sending", () => {
  it("sends with the private key as accessToken and returns 200", async () => {
    global.fetch = stubFetch();

    const res = await POST(request(validBody));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ sent: true });

    const [, init] = global.fetch.mock.calls.find(
      ([url]) => String(url) === EMAILJS
    );
    const sent = JSON.parse(init.body);

    expect(sent.service_id).toBe("test-service");
    expect(sent.template_id).toBe("test-template");
    expect(sent.user_id).toBe("test-public");
    expect(sent.accessToken).toBe("test-private");
    expect(sent.template_params).toEqual({
      name: "Ada",
      email: "ada@example.com",
      subject: "Hello",
      message: "Nice site",
    });
  });

  it("does not forward the captcha token to the email provider", async () => {
    global.fetch = stubFetch();
    await POST(request(validBody));

    const [, init] = global.fetch.mock.calls.find(
      ([url]) => String(url) === EMAILJS
    );

    expect(init.body).not.toContain("token-from-widget");
  });

  it("returns 502 and generic copy when the provider fails", async () => {
    global.fetch = stubFetch({ emailStatus: 500 });

    const res = await POST(request(validBody));
    const body = await res.json();

    expect(res.status).toBe(502);
    expect(body.error).toMatch(/something went wrong/i);
    // The provider's own message must stay in the log, not the response.
    expect(JSON.stringify(body)).not.toMatch(/provider detail/);
  });
});

describe("rate limiting", () => {
  it("throttles well-formed submissions after the 5th", async () => {
    global.fetch = stubFetch();
    const statuses = [];

    for (let i = 0; i < 6; i += 1) {
      const res = await POST(request(validBody, { ip: "7.7.7.7" }));
      statuses.push(res.status);
    }

    expect(statuses.slice(0, 5)).toEqual([200, 200, 200, 200, 200]);
    expect(statuses[5]).toBe(429);
  });

  it("does not spend the budget on validation failures", async () => {
    global.fetch = stubFetch();

    // Six typos from the same IP...
    for (let i = 0; i < 6; i += 1) {
      const res = await POST(
        request({ ...validBody, email: "typo" }, { ip: "8.8.8.8" })
      );
      expect(res.status).toBe(400);
    }

    // ...must leave a correct submission still able to get through.
    const res = await POST(request(validBody, { ip: "8.8.8.8" }));
    expect(res.status).toBe(200);
  });

  it("keeps budgets separate per client", async () => {
    global.fetch = stubFetch();

    for (let i = 0; i < 5; i += 1) {
      await POST(request(validBody, { ip: "1.1.1.1" }));
    }

    expect((await POST(request(validBody, { ip: "1.1.1.1" }))).status).toBe(
      429
    );
    expect((await POST(request(validBody, { ip: "2.2.2.2" }))).status).toBe(
      200
    );
  });
});
