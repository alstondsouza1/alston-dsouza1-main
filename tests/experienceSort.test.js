import { describe, expect, it } from "vitest";
import { sortExperiencesByEndDate } from "@/lib/experienceSort";

describe("experience chronology", () => {
  it("sorts by role end date, newest first, without mutating the source", () => {
    const roles = [
      { id: "older", date: "Jul 2021 – Apr 2022" },
      { id: "newer", date: "Jun 2024 – Sep 2025" },
      { id: "middle", date: "May 2023 – Jun 2026" },
    ];
    expect(sortExperiencesByEndDate(roles).map(({ id }) => id)).toEqual([
      "middle",
      "newer",
      "older",
    ]);
    expect(roles.map(({ id }) => id)).toEqual(["older", "newer", "middle"]);
  });
});
