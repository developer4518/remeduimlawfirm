import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";
import { contentPaths } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  if (!base) return [];
  return contentPaths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
