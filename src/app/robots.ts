import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";
export default function robots(): MetadataRoute.Robots {
  const url = siteUrl();
  const approved = process.env.SITE_LAUNCH_APPROVED === "true";
  return {
    rules: {
      userAgent: "*",
      ...(approved ? { allow: "/" } : { disallow: "/" }),
    },
    ...(url ? { sitemap: `${url}/sitemap.xml` } : {}),
  };
}
