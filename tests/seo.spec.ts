import { test, expect } from "@playwright/test";
import {
  contentPaths,
  isIndexingEnabled,
  productionOrigin,
} from "../src/lib/seo";

const expectIndexing = process.env.SEO_EXPECT_INDEXING !== "false";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("remedium-disclaimer-v1", "accepted"),
  );
});

test("indexing protects preview, development, staging origins and explicit opt-outs", () => {
  const production = {
    nodeEnv: "production",
    vercelEnv: "production",
    launchApproved: "true",
    origin: productionOrigin,
  };
  expect(isIndexingEnabled(production)).toBe(true);
  expect(isIndexingEnabled({ ...production, launchApproved: undefined })).toBe(
    true,
  );
  expect(isIndexingEnabled({ ...production, launchApproved: "false" })).toBe(
    false,
  );
  expect(isIndexingEnabled({ ...production, vercelEnv: "preview" })).toBe(
    false,
  );
  expect(isIndexingEnabled({ ...production, vercelEnv: "development" })).toBe(
    false,
  );
  expect(isIndexingEnabled({ ...production, nodeEnv: "development" })).toBe(
    false,
  );
  expect(
    isIndexingEnabled({
      ...production,
      origin: "https://staging.example.test",
    }),
  ).toBe(false);
});

test("all 25 content pages have unique metadata, self canonicals and matching social URLs", async ({
  page,
  request,
}) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of contentPaths) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    const metadata = await page.evaluate((markup) => {
      const doc = new DOMParser().parseFromString(markup, "text/html");
      const meta = (selector: string) =>
        doc.querySelector(selector)?.getAttribute("content");
      return {
        title: doc.title,
        description: meta('meta[name="description"]'),
        keywords: meta('meta[name="keywords"]'),
        canonicals: Array.from(
          doc.querySelectorAll('link[rel="canonical"]'),
          (element) => element.getAttribute("href"),
        ),
        ogTitle: meta('meta[property="og:title"]'),
        ogDescription: meta('meta[property="og:description"]'),
        ogUrl: meta('meta[property="og:url"]'),
        ogType: meta('meta[property="og:type"]'),
        image: meta('meta[property="og:image"]'),
        twitterTitle: meta('meta[name="twitter:title"]'),
        twitterCard: meta('meta[name="twitter:card"]'),
        robots: meta('meta[name="robots"]'),
        h1Count: doc.querySelectorAll("h1").length,
      };
    }, html);
    const canonical = `${productionOrigin}${path}`;
    expect(
      metadata.canonicals.map((url) => new URL(url!).href),
      path,
    ).toEqual([canonical]);
    expect(metadata.title, path).toContain("Remedium Law Firm");
    expect(metadata.description?.length, path).toBeGreaterThan(50);
    expect(metadata.keywords, path).toContain("Remedium Law Firm");
    expect(metadata.ogTitle, path).toBe(metadata.title);
    expect(metadata.twitterTitle, path).toBe(metadata.title);
    expect(metadata.ogDescription, path).toBe(metadata.description);
    expect(new URL(metadata.ogUrl!).href, path).toBe(canonical);
    expect(metadata.ogType, path).toBe(
      path.startsWith("/insights/") ? "article" : "website",
    );
    expect(metadata.image, path).toBe(`${productionOrigin}/opengraph-image`);
    expect(metadata.twitterCard, path).toBe("summary_large_image");
    expect(metadata.robots, path).toBe(
      expectIndexing ? "index, follow" : "noindex, nofollow",
    );
    expect(metadata.h1Count, path).toBe(1);
    titles.add(metadata.title);
    descriptions.add(metadata.description!);
  }
  expect(titles.size).toBe(contentPaths.length);
  expect(descriptions.size).toBe(contentPaths.length);
});

test("sitemap and robots expose canonical www routes and never legacy or missing pages", async ({
  page,
  request,
}) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("xml");
  const xml = await response.text();
  const urls = await page.evaluate((markup) => {
    const doc = new DOMParser().parseFromString(markup, "application/xml");
    if (doc.querySelector("parsererror"))
      throw new Error("Invalid sitemap XML");
    return Array.from(doc.querySelectorAll("loc"), (node) => node.textContent);
  }, xml);
  expect(urls.sort()).toEqual(
    contentPaths.map((path) => `${productionOrigin}${path}`).sort(),
  );
  expect(xml).not.toContain(".html");
  expect(xml).not.toContain("localhost");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${productionOrigin}/sitemap.xml`);
  expect(robots).toContain(expectIndexing ? "Allow: /" : "Disallow: /");
  if (expectIndexing) expect(robots).not.toContain("Disallow: /");
});

test("firm schema uses supplied contact details and breadcrumbs match nested routes", async ({
  page,
}) => {
  await page.goto("/contact");
  const data = await page
    .locator('script[type="application/ld+json"]')
    .first()
    .textContent();
  const graph = JSON.parse(data!)["@graph"];
  const firm = graph.find(
    (entity: Record<string, unknown>) => entity["@type"] === "LegalService",
  );
  expect(firm.url).toBe(`${productionOrigin}/`);
  expect(firm.telephone).toBe("+918750005591");
  expect(firm.email).toBe("info@remediumlawfirm.in");
  expect(firm.address.postalCode).toBe("110051");
  expect(firm).not.toHaveProperty("aggregateRating");
  expect(firm).not.toHaveProperty("openingHours");
  for (const path of [
    "/practice-areas/criminal-law",
    "/insights/reading-an-agreement-with-care",
  ]) {
    await page.goto(path);
    const payloads = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const breadcrumb = payloads
      .map((payload) => JSON.parse(payload))
      .find((payload) => payload["@type"] === "BreadcrumbList");
    expect(breadcrumb.itemListElement).toHaveLength(3);
    expect(breadcrumb.itemListElement[2].item).toBe(
      `${productionOrigin}${path}`,
    );
    await expect(
      page
        .getByRole("navigation", { name: "Breadcrumb", exact: true })
        .locator("a"),
    ).toHaveCount(2);
  }
});

test("social image is a PNG and unknown URLs remain noindex 404s", async ({
  page,
  request,
}) => {
  const image = await request.get("/opengraph-image");
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  const bytes = await image.body();
  expect(bytes.subarray(1, 4).toString()).toBe("PNG");
  expect((await page.goto("/missing-seo-page"))?.status()).toBe(404);
  const robots = await page.locator('meta[name="robots"]').allTextContents();
  expect(robots.length).toBeGreaterThan(0);
  expect(
    await page
      .locator('meta[name="robots"]')
      .evaluateAll((nodes) =>
        nodes.some((node) => node.getAttribute("content")?.includes("noindex")),
      ),
  ).toBe(true);
});
