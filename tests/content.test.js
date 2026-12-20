import { education } from "../src/data/education";
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { careerPathways } from "../src/data/profile";
import { experiences } from "../src/data/experience";
import { impactMetrics } from "../src/data/impact";
import { projects } from "../src/data/projects";
import { legacyResumeUrl, resumes } from "../src/data/resumes";

const pathwayIds = new Set(careerPathways.map((pathway) => pathway.id));

function checkIds(items) {
  expect(new Set(items.map((item) => item.id)).size).toBe(items.length);
  items.forEach((item) => expect(item.id).toBeTruthy());
}

describe("professional content", () => {
  it("uses unique IDs and valid pathway categories for roles and projects", () => {
    [careerPathways, experiences, projects, impactMetrics, resumes].forEach(
      checkIds
    );
    [...experiences, ...projects].forEach((item) => {
      expect(item.categories.length).toBeGreaterThan(0);
      item.categories.forEach((category) =>
        expect(pathwayIds.has(category)).toBe(true)
      );
    });
  });

  it("keeps confirmed education, employment dates, and project name", () => {
    expect(
      education.find(
        (item) => item.id === "modul-mass-communication-journalism"
      )
    ).toMatchObject({
      school: "MODUL University Dubai",
      degree: "Bachelor of Mass Communication and Journalism",
      date: "Sep 2018 – Jul 2020 | Graduated",
    });
    expect(
      experiences.find((item) => item.id === "grc-it-help-desk")
    ).toMatchObject({
      role: "IT Help Desk Support",
      date: "Oct 2022 – May 2023",
    });
    expect(
      projects.find((item) => item.id === "tailor-that-resume").title
    ).toBe("Tailor That Resume");
  });

  it("links impact and employer projects to existing roles", () => {
    const roleIds = new Set(experiences.map((role) => role.id));
    impactMetrics.forEach((metric) => {
      expect(roleIds.has(metric.experienceId)).toBe(true);
      expect(metric.context).toBeTruthy();
    });
    projects
      .filter((project) => project.experienceId)
      .forEach((project) => {
        expect(roleIds.has(project.experienceId)).toBe(true);
      });
  });

  it("keeps résumé downloads and the legacy URL backed by local files", () => {
    expect(resumes.map((resume) => resume.id).sort()).toEqual([
      "engineering",
      "operations",
    ]);
    resumes.forEach((resume) => {
      expect(resume.url).toBe(`/resumes/${resume.filename}`);
      expect(existsSync(join(process.cwd(), "public", resume.url))).toBe(true);
    });
    expect(existsSync(join(process.cwd(), "public", legacyResumeUrl))).toBe(
      true
    );
  });
});

describe("leadership and photography content", () => {
  it("preserves the two verified recognitions and their dates", async () => {
    const { recognition } = await import("../src/data/community");
    expect(recognition).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "commencement-speaker-2026",
          year: "2026",
          organization: "Green River College",
        }),
        expect.objectContaining({
          id: "civic-leadership-2024",
          year: "2024",
          organization: "Green River College",
        }),
      ])
    );
  });
  it("keeps public derivatives available without exposing private originals", () => {
    for (const filename of [
      "professional-portrait-optimized.webp",
      "me.webp",
      "graduation-diploma-optimized.webp",
      "graduation-celebration-optimized.webp",
    ]) {
      expect(existsSync(join(process.cwd(), "public/images", filename))).toBe(
        true
      );
    }
    for (const filename of [
      "professional-portrait.jpg",
      "graduation-diploma.webp",
      "graduation-celebration.webp",
    ]) {
      expect(existsSync(join(process.cwd(), "public/images", filename))).toBe(
        false
      );
    }
  });
});
