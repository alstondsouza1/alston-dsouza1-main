import { describe, expect, it } from "vitest";
import sharp from "sharp";
import {
  homeDescription,
  homeStructuredData,
  homeTitle,
  jsonLd,
  projectStructuredData,
  socialImage,
} from "@/lib/seo";
import { caseStudyProjects, getCaseStudy } from "@/data/projects";
import { siteUrl } from "@/lib/siteUrl";

describe("SEO content", () => {
  it("uses consistent profile and website identifiers", () => {
    const data = homeStructuredData();
    expect(data["@graph"].map((item) => item["@type"])).toEqual([
      "Person",
      "WebSite",
      "ProfilePage",
    ]);
    expect(data["@graph"][2]).toMatchObject({
      url: siteUrl,
      name: homeTitle,
      description: homeDescription,
      mainEntity: { "@id": `${siteUrl}/#person` },
    });
  });
  it("builds project breadcrumbs and creative works from verified project records", () => {
    for (const project of caseStudyProjects) {
      const graph = projectStructuredData(getCaseStudy(project.id))["@graph"];
      expect(graph[0].itemListElement[1].item).toBe(
        `${siteUrl}/projects/${project.id}`
      );
      expect(graph[1]).toMatchObject({
        name: project.title,
        url: `${siteUrl}/projects/${project.id}`,
      });
    }
  });
  it("escapes HTML-sensitive characters in JSON-LD", () => {
    expect(jsonLd({ text: "</script>" })).not.toContain("<");
    expect(JSON.parse(jsonLd({ text: "</script>" })).text).toBe("</script>");
  });
  it("ships the branded social image at the required size", async () => {
    const image = await sharp(`public${socialImage}`).metadata();
    expect(image).toMatchObject({ width: 1200, height: 630, format: "png" });
    expect(image.exif).toBeUndefined();
  });
  it("keeps displayed photo derivatives free of sensitive metadata blocks", async () => {
    for (const name of [
      "professional-portrait-optimized.webp",
      "graduation-diploma-optimized.webp",
      "graduation-celebration-optimized.webp",
    ]) {
      const meta = await sharp(`public/images/${name}`).metadata();
      expect(meta.exif).toBeUndefined();
      expect(meta.iptc).toBeUndefined();
      expect(meta.xmp).toBeUndefined();
    }
  });
});
