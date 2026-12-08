import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";
import { profile } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.site}/` },
    { url: `${profile.site}/projects/` },
    ...caseStudies.map((project) => ({ url: `${profile.site}/projects/${project.slug}/` })),
  ];
}
