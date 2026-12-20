import { describe, expect, it } from "vitest";
import { isRecaptchaHostAllowed } from "@/lib/recaptchaHosts";

describe("reCAPTCHA hostname guard", () => {
  const config = {
    productionUrl: "https://alstondsouza.vercel.app/",
    additionalHosts: "review.example.com, preview.example.com ",
  };

  it("allows the canonical production hostname and explicit additions", () => {
    expect(
      isRecaptchaHostAllowed({ hostname: "alstondsouza.vercel.app", ...config })
    ).toBe(true);
    expect(
      isRecaptchaHostAllowed({ hostname: "review.example.com", ...config })
    ).toBe(true);
  });

  it("rejects unconfigured preview hosts and malformed canonical URLs", () => {
    expect(
      isRecaptchaHostAllowed({ hostname: "random.vercel.app", ...config })
    ).toBe(false);
    expect(
      isRecaptchaHostAllowed({
        hostname: "review.example.com",
        ...config,
        productionUrl: "invalid",
      })
    ).toBe(false);
  });
});
