import { test, expect } from "@playwright/test";
import { articles, services } from "../src/lib/content";

const legacyPages = [
  { source: "/contact.html", destination: "/contact", title: "Contact Us" },
  { source: "/team.html", destination: "/our-team", title: "Our Legal Team" },
];

for (const { source, destination: target, title } of legacyPages) {
  test(`${source} permanently redirects in one hop and preserves query parameters`, async ({
    request,
  }) => {
    for (const query of ["", "?utm_source=google&ref=old-site"]) {
      const response = await request.get(`${source}${query}`, {
        maxRedirects: 0,
      });
      expect(response.status()).toBe(308);
      expect(response.headers().location).toBe(`${target}${query}`);

      const destination = await request.get(response.headers().location, {
        maxRedirects: 0,
      });
      expect(destination.status()).toBe(200);
      expect(destination.headers().location).toBeUndefined();
      expect(await destination.text()).toContain(title);
    }
  });

  test(`${source} redirect stays on the requested host`, async ({
    request,
  }) => {
    // Synthetic host headers check application behavior without assuming a production domain.
    for (const host of ["example.test", "www.example.test"]) {
      const response = await request.get(source, {
        headers: { host },
        maxRedirects: 0,
      });
      expect(response.status()).toBe(308);
      expect(response.headers().location).toBe(target);
    }
  });
}

test("unknown URLs remain 404s without redirects", async ({ request }) => {
  for (const path of [
    "/unknown-legacy-page.html",
    "/missing-page",
    "/nested/contact.html",
    "/contact.html/extra",
    "/nested/team.html",
    "/team.html/extra",
    "/practice-areas/unknown-service",
    "/insights/unknown-article",
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
    expect(response.headers().location, path).toBeUndefined();
  }
});

test("all current content routes respond directly and internal links avoid legacy HTML URLs", async ({
  request,
}) => {
  const paths = [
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
  for (const path of paths) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
    expect(response.headers().location, path).toBeUndefined();
    expect(await response.text(), path).not.toMatch(
      /href=["']\/[^"']*\.html(?:[?#][^"']*)?["']/i,
    );
  }
});
