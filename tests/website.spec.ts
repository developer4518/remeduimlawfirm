import { test, expect } from "@playwright/test";
import { services, articles } from "../src/lib/content";

test("all linked pages render, stay within the viewport and match robots indexing controls", async ({
  page,
  request,
}) => {
  test.setTimeout(120000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const paths = new Set(["/"]);
  const robots = await (await request.get("/robots.txt")).text();
  const expectedRobots = robots.includes("Disallow: /")
    ? "noindex, nofollow"
    : "index, follow";
  for (const path of paths) {
    const response = await page.goto(path);
    if (path === "/")
      await page.getByRole("button", { name: "Accept", exact: true }).click();
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      expectedRobots,
    );
    expect(await page.title()).toContain("Remedium Law Firm");
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((elements) =>
        elements.map((element) => element.getAttribute("href")!),
      );
    links.forEach((link) => {
      if (!link.includes("#")) paths.add(link);
    });
    for (const width of [
      320, 360, 390, 480, 640, 768, 820, 960, 1024, 1100, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${path} at ${width}px`,
      ).toBe(true);
      if (path === "/") {
        const title = await page.locator(".reference-hero-title").boundingBox();
        const card = await page.locator(".reference-hero-card").boundingBox();
        const overlaps =
          title &&
          card &&
          title.x < card.x + card.width &&
          title.x + title.width > card.x &&
          title.y < card.y + card.height &&
          title.y + title.height > card.y;
        expect(overlaps, `Home heading and booking card at ${width}px`).toBe(
          false,
        );
      }
    }
    if (path === "/") {
      await page.locator("img").evaluateAll(async (images) => {
        await Promise.all(
          images.map((img) => {
            if (!(img instanceof HTMLImageElement)) return Promise.resolve();
            img.loading = "eager";
            return img.decode().catch(() => undefined);
          }),
        );
      });
      await page.screenshot({
        path: "test-results/home-mobile.png",
        fullPage: true,
      });
    }
  }
  expect(paths.size).toBe(services.length + articles.length + 9);
  expect(errors).toEqual([]);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect(robots).toContain("User-Agent: *");
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await page.goto("/missing-page"))?.status()).toBe(404);
  await expect(
    page.getByRole("link", { name: "Return to home" }),
  ).toBeVisible();
});

test("mobile navigation, native accordion and direct contact options work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Accept", exact: true }).click();
  await page.getByRole("button", { name: "Open menu" }).click();
  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNav).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(mobileNav).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  await page.getByRole("button", { name: "Open menu" }).click();
  await mobileNav.getByRole("link", { name: "FAQs" }).click();
  await expect(page).toHaveURL(/\/faqs$/);
  await expect(mobileNav).toBeHidden();
  const question = page.locator("summary").first();
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await page.goto("/contact");
  await expect(
    page.locator('main a[href="tel:+918750005591"]').first(),
  ).toBeVisible();
  const maps = page.locator('main a[href^="https://maps.google.com"]');
  expect(await maps.count()).toBe(4);
  await expect(page.getByRole("form")).toHaveCount(0);
  await page.screenshot({
    path: "test-results/contact-mobile.png",
    fullPage: true,
  });
});

test("home retains 3D artwork and inner pages use readable photographic heroes", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.getByRole("button", { name: "Accept", exact: true }).click();
  await expect(page.locator(".reference-hero-title")).toHaveCSS("opacity", "1");
  await expect(page.locator(".reference-hero-title h1")).toHaveCSS(
    "color",
    "rgb(255, 255, 255)",
  );
  await expect(page.locator("canvas")).toBeVisible({ timeout: 20000 });
  await expect(page.locator(".architecture-fallback")).toHaveCSS(
    "opacity",
    "0",
  );
  await page.locator("img").evaluateAll(async (images) => {
    await Promise.all(
      images.map((img) => {
        if (!(img instanceof HTMLImageElement)) return Promise.resolve();
        img.loading = "eager";
        return img.decode().catch(() => undefined);
      }),
    );
  });
  await page.screenshot({
    path: "test-results/home-desktop.png",
    fullPage: true,
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".architecture-fallback")).toHaveCSS(
    "opacity",
    "1",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const path of [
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
  ]) {
    await page.goto(path);
    const heroImage = page.locator(".page-hero-image");
    await expect(heroImage, path).toBeVisible();
    await expect
      .poll(
        () =>
          heroImage.evaluate((image: HTMLImageElement) => image.naturalWidth),
        { message: `Hero photograph loads on ${path}` },
      )
      .toBeGreaterThan(0);
    expect(await heroImage.getAttribute("src"), path).not.toContain(
      "lady-justice",
    );
    await expect(page.locator(".page-hero h1"), path).toHaveCSS(
      "color",
      "rgb(255, 255, 255)",
    );
  }
  expect(errors).toEqual([]);
});
