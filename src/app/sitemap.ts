import type { MetadataRoute } from "next";
import { getProjects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects();
  const latest = projects.map((p) => p.updatedAt).sort().at(-1);

  return [
    { url: site.url, lastModified: latest, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/projects`, lastModified: latest, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((p) => ({
      url: `${site.url}/projects/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "monthly" as const,
      priority: p.featured ? 0.7 : 0.5,
    })),
  ];
}
