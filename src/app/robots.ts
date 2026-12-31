import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";
import { isIndexingEnabled } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  const url = siteUrl();
  const approved = isIndexingEnabled();
  return {
    rules: {
      userAgent: "*",
      ...(approved ? { allow: "/" } : { disallow: "/" }),
    },
    ...(url ? { sitemap: `${url}/sitemap.xml` } : {}),
  };
}
