import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { experiences } from "@/data/experience";
import {
  getOperationsCaseStudy,
  operationsCaseStudies,
} from "@/data/operations";
import { getPathwayFromSearch } from "@/lib/pathwayFilter";
import { siteUrl } from "@/lib/siteUrl";

describe("operations portfolio evidence", () => {
  it("has three distinct, role-attributed case studies with verified scope", () => {
    expect(operationsCaseStudies.map(({ id }) => id)).toEqual([
      "campus-program-event-delivery",
      "international-protocol-guest-operations",
      "recruitment-workforce-coordination",
    ]);
    expect(
      getOperationsCaseStudy("campus-program-event-delivery")
    ).toMatchObject({
      organization: "Green River College",
      role: "Event & Program Coordinator",
      outcomes: expect.arrayContaining([
        { value: "35+", label: "annual campus programs" },
        { value: "3,500+", label: "participants served" },
        { value: "$45,000", label: "annual program budgets" },
        { value: "25%", label: "less preparation time" },
      ]),
    });
    expect(
      getOperationsCaseStudy("international-protocol-guest-operations")
    ).toMatchObject({
      organization: "Expo 2020 Dubai",
      role: "Protocol & Guest Service Coordinator",
      outcomes: [
        { value: "50+", label: "international delegations supported" },
      ],
    });
    expect(
      getOperationsCaseStudy("recruitment-workforce-coordination")
    ).toMatchObject({
      role: "HR & Workforce Operations Intern",
      outcomes: expect.arrayContaining([
        { value: "130+", label: "candidate interviews" },
        { value: "25%", label: "reduction in turnaround time" },
      ]),
    });
  });

  it("keeps the separate Expo City coordination role and maps case studies to source roles", () => {
    const expoCity = experiences.find(
      (role) => role.id === "expo-city-project-coordinator"
    );
    expect(expoCity.company).toBe("Expo City Dubai");
    expect(expoCity.bullets.join(" ")).toMatch(
      /five concurrent operational workstreams/
    );
    expect(expoCity.bullets.join(" ")).toMatch(/overdue deliverables by 20%/);
    for (const study of operationsCaseStudies) {
      expect(study.summary).toBeTruthy();
      expect(study.scope.length).toBeGreaterThan(0);
      expect(study.contribution.length).toBeGreaterThan(0);
      expect(study.competencies.length).toBeGreaterThan(0);
      expect(
        experiences.some((role) => role.operationsCaseStudyId === study.id)
      ).toBe(true);
    }
    expect(getOperationsCaseStudy("unknown")).toBeUndefined();
  });

  it("shares valid experience filters through URL parameters and safely defaults invalid values", () => {
    expect(getPathwayFromSearch("?pathway=operations")).toBe("operations");
    expect(getPathwayFromSearch("?pathway=engineering")).toBe("engineering");
    expect(getPathwayFromSearch("?pathway=all")).toBe("all");
    expect(getPathwayFromSearch("?pathway=other")).toBe("all");
    expect(getPathwayFromSearch("?pathway=operations&x=1")).toBe("operations");
  });

  it("includes the operations landing page and all case studies in the sitemap", () => {
    const urls = sitemap().map(({ url }) => url);
    expect(urls).toContain(`${siteUrl}/operations`);
    for (const study of operationsCaseStudies) {
      expect(urls).toContain(`${siteUrl}/operations/${study.id}`);
    }
  });
});
