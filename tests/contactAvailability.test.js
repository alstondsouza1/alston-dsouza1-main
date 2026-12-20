import { describe, expect, it } from "vitest";
import { isContactVerificationAvailable } from "@/lib/contactAvailability";

describe("contact submission availability", () => {
  it("requires a site key, an allowed host, and a working verification widget", () => {
    expect(
      isContactVerificationAvailable({
        siteKey: "site-key",
        hostnameAllowed: true,
        unavailable: false,
      })
    ).toBe(true);
    expect(
      isContactVerificationAvailable({
        siteKey: "site-key",
        hostnameAllowed: false,
        unavailable: false,
      })
    ).toBe(false);
    expect(
      isContactVerificationAvailable({
        siteKey: "site-key",
        hostnameAllowed: true,
        unavailable: true,
      })
    ).toBe(false);
    expect(
      isContactVerificationAvailable({
        siteKey: undefined,
        hostnameAllowed: true,
        unavailable: false,
      })
    ).toBe(false);
  });
});
