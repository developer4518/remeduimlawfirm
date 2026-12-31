import type { Metadata } from "next";
import { articles, firm, services, siteUrl } from "./content";

export const productionOrigin = "https://www.remediumlawfirm.in";
export const defaultDescription =
  "Remedium Law Firm in Gagan Vihar, Delhi. Explore civil, criminal, family, property and commercial law services, meet our advocates and contact the firm.";
export const siteKeywords = [
  "Remedium Law Firm",
  "law firm in Delhi",
  "advocates in Gagan Vihar",
  "legal services Krishna Nagar Delhi",
];

// Explicit opt-out and preview protection take precedence over production indexing.
export function isIndexingEnabled({
  nodeEnv = process.env.NODE_ENV,
  vercelEnv = process.env.VERCEL_ENV,
  launchApproved = process.env.SITE_LAUNCH_APPROVED,
  origin = siteUrl(),
}: {
  nodeEnv?: string;
  vercelEnv?: string;
  launchApproved?: string;
  origin?: string;
} = {}) {
  return (
    nodeEnv === "production" &&
    origin === productionOrigin &&
    launchApproved !== "false" &&
    (!vercelEnv || vercelEnv === "production")
  );
}

export function pageMetadata({
  path,
  title,
  description,
  keywords = [],
  article = false,
}: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  article?: boolean;
}): Metadata {
  const base = siteUrl();
  const url = base ? `${base}${path === "/" ? "/" : path}` : undefined;
  const fullTitle = `${title} | ${firm.name}`;
  const image = base ? `${base}/opengraph-image` : undefined;
  return {
    title: { absolute: fullTitle },
    description,
    keywords: [...new Set([...siteKeywords, ...keywords])],
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      type: article ? "article" : "website",
      title: fullTitle,
      description,
      siteName: firm.name,
      locale: "en_IN",
      ...(url ? { url } : {}),
      ...(image
        ? {
            images: [
              {
                url: image,
                width: 1200,
                height: 630,
                alt: "Remedium Law Firm — Legal services in Delhi",
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image
        ? {
            images: [
              {
                url: image,
                alt: "Remedium Law Firm — Legal services in Delhi",
              },
            ],
          }
        : {}),
    },
  };
}

export const contentPaths = [
  "/",
  "/about",
  "/practice-areas",
  "/our-team",
  "/insights",
  "/faqs",
  "/contact",
  "/privacy-policy",
  "/disclaimer",
  ...services.map((service) => `/practice-areas/${service.slug}`),
  ...articles.map((article) => `/insights/${article.slug}`),
];
