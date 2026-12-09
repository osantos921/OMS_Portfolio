import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getCaseStudies, getProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${site.lastUpdated}T00:00:00Z`);
  const routes = ["/", "/about", "/work", "/case-studies", "/skills", "/experience", "/contact"];
  return [
    ...routes.map((path) => ({ url: absoluteUrl(path), lastModified })),
    ...getProjects().map((p) => ({ url: absoluteUrl(`/work/${p.slug}`), lastModified })),
    ...getCaseStudies().map((c) => ({
      url: absoluteUrl(`/case-studies/${c.slug}`),
      lastModified: new Date(`${c.published}T00:00:00Z`),
    })),
  ];
}
