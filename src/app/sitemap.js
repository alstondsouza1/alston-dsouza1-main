import { siteUrl } from "@/lib/siteUrl";
import { projects } from "@/data/projects";

export default function sitemap() {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
