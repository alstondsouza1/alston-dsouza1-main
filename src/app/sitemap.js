import { siteUrl } from "@/lib/siteUrl";
import { caseStudyProjects } from "@/data/projects";
import { operationsCaseStudies } from "@/data/operations";

export default function sitemap() {
  const staticPages = [
    "/projects",
    "/experience",
    "/about",
    "/guide",
    "/os",
    "/resumes",
    "/contact",
    "/operations",
  ];
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...staticPages.map((path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    ...caseStudyProjects.map((project) => ({
      url: `${siteUrl}/projects/${project.id}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    ...operationsCaseStudies.map((study) => ({
      url: `${siteUrl}/operations/${study.id}`,
      changeFrequency: "yearly",
      priority: 0.6,
    })),
  ];
}
