import type { MetadataRoute } from "next";
import { articles, services, siteUrl } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  if (!base) return [];
  const paths = [
    "",
    "/about",
    "/practice-areas",
    "/our-team",
    "/insights",
    "/faqs",
    "/contact",
    "/privacy-policy",
    "/disclaimer",
    ...services.map((s) => `/practice-areas/${s.slug}`),
    ...articles.map((a) => `/insights/${a.slug}`),
  ];
  return paths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
