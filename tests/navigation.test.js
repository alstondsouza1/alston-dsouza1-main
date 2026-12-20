import { describe, expect, it } from "vitest";
import { isNavigationItemCurrent, primaryNavigation } from "@/data/navigation";

describe("primary navigation", () => {
  it("exposes the approved labels and destinations", () => {
    expect(primaryNavigation.map(({ label, href }) => [label, href])).toEqual([
      ["Home", "/#home"],
      ["Engineering", "/projects"],
      ["Operations", "/operations"],
      ["Experience", "/experience"],
      ["About", "/about"],
      ["Resumes", "/resumes"],
      ["Contact", "/contact"],
    ]);
  });

  it("marks pathway routes and nested case studies active", () => {
    const engineering = primaryNavigation.find(
      (item) => item.label === "Engineering"
    );
    const operations = primaryNavigation.find(
      (item) => item.label === "Operations"
    );
    expect(
      isNavigationItemCurrent("/projects/rate-my-course", engineering)
    ).toBe(true);
    expect(
      isNavigationItemCurrent(
        "/operations/campus-program-event-delivery",
        operations
      )
    ).toBe(true);
    expect(isNavigationItemCurrent("/about", engineering)).toBe(false);
  });
});
