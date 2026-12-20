import { describe, expect, it } from "vitest";
import {
  additionalProjects,
  caseStudyProjects,
  featuredProjects,
  getCaseStudy,
  projects,
} from "@/data/projects";
import sitemap from "@/app/sitemap";
import { siteUrl } from "@/lib/siteUrl";
import { existsSync } from "node:fs";
import { join } from "node:path";

describe("public case studies", () => {
  it("provides exactly the verified project routes and rejects unknown IDs", () => {
    expect(caseStudyProjects.map((project) => project.id)).toEqual([
      "tailor-that-resume",
      "running-start-support-portal",
      "salamander-tracker",
      "rate-my-course",
      "green-or-not",
    ]);
    expect(getCaseStudy("unknown-project")).toBeNull();
    expect(getCaseStudy("ticket-assistant-rag")).toBeNull();
  });
  it("keeps details, links and private project status consistent", () => {
    for (const project of caseStudyProjects) {
      const study = getCaseStudy(project.id);
      expect(study.title).toBe(project.title);
      expect(study.caseStudy.purpose).toBeTruthy();
      expect(study.caseStudy.sections.length).toBeGreaterThan(0);
      expect(study.github).toBe(project.github);
      expect(study.project_site).toBe(project.project_site);
      if (project.image) {
        expect(
          existsSync(join(process.cwd(), "public", project.image.src))
        ).toBe(true);
        expect(project.image.alt).toBeTruthy();
      }
    }
    expect(getCaseStudy("tailor-that-resume").github).toBe("");
    expect(getCaseStudy("tailor-that-resume").note).toMatch(/private repo/i);
  });
  it("preserves project-specific evidence and states important limits", () => {
    const runningStart = getCaseStudy("running-start-support-portal");
    expect(runningStart.caseStudy.role).toMatch(/four-person/);
    expect(runningStart.caseStudy.role).toMatch(/I worked with a four-person/);
    expect(runningStart.caseStudy.role).toMatch(/leading deployment/);
    expect(runningStart.caseStudy.workflow).toEqual([
      "React + Vite portal",
      "Node.js + Express API",
      "MySQL data store",
    ]);

    const salamander = getCaseStudy("salamander-tracker");
    expect(salamander.caseStudy.workflow).toEqual([
      "Video frames",
      "Grayscale & thresholding",
      "Contour detection",
      "Centroid tracking",
    ]);
    expect(salamander.caseStudy.sections[0].paragraphs.join(" ")).toMatch(
      /Java video-processing JAR and returns centroid data as CSV/
    );

    const greenOrNot = getCaseStudy("green-or-not");
    expect(greenOrNot.caseStudy.sections[1].paragraphs.join(" ")).toMatch(
      /does not validate environmental claims or establish scientific accuracy/
    );
    expect(getCaseStudy("ticket-assistant-rag")).toBeNull();
    const ticketAssistant = projects.find(
      (project) => project.id === "ticket-assistant-rag"
    );
    expect(ticketAssistant.projectType).toMatch(/confidential/i);
    expect(ticketAssistant.note).toMatch(/not verified chatbot users/i);
    const visitorCopy = caseStudyProjects
      .flatMap((project) => {
        const study = getCaseStudy(project.id).caseStudy;
        return [
          study.role,
          ...study.sections.flatMap((section) => section.paragraphs),
        ];
      })
      .filter(Boolean)
      .join(" ");
    expect(visitorCopy).not.toMatch(
      /verified project description|public repository documents|inspected course list|repository snapshot inspected/i
    );
  });
  it("keeps a meaningful featured-project hierarchy without dropping projects", () => {
    expect(featuredProjects.map((project) => project.id)).toEqual([
      "tailor-that-resume",
      "running-start-support-portal",
      "salamander-tracker",
    ]);
    expect([...featuredProjects, ...additionalProjects]).toHaveLength(
      projects.length
    );
    expect(additionalProjects.map((project) => project.id)).toEqual([
      "ticket-assistant-rag",
      "rate-my-course",
      "green-or-not",
    ]);
  });
  it("lists every public case study in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain(siteUrl);
    for (const project of caseStudyProjects) {
      expect(urls).toContain(`${siteUrl}/projects/${project.id}`);
    }
  });
});
