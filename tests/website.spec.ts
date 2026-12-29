import { test, expect } from "@playwright/test";
import { services, articles } from "../src/lib/content";

test("all linked pages render, stay within the viewport and expose draft indexing controls", async ({
  page,
  request,
}) => {
  test.setTimeout(120000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const paths = new Set(["/"]);
  for (const path of paths) {
    const response = await page.goto(path);
    if (path === "/")
      await page.getByRole("button", { name: "Accept", exact: true }).click();
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, nofollow",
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
    for (const width of [1440, 768, 390, 360]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${path} at ${width}px`,
      ).toBe(true);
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
  expect(paths.size).toBe(24);
  expect(errors).toEqual([]);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /",
  );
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
  await expect(page.locator('main a[href="tel:+918750005591"]')).toBeVisible();
  const maps = page.locator('main a[href^="https://maps.google.com"]');
  expect(await maps.count()).toBe(3);
  await expect(page.locator("form")).toHaveCount(0);
  await page.screenshot({
    path: "test-results/contact-mobile.png",
    fullPage: true,
  });
});

test("desktop renders 3D and reduced motion retains static artwork", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.getByRole("button", { name: "Accept", exact: true }).click();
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
    await expect(page.locator("canvas"), path).toBeVisible();
    await expect(page.locator(".architecture-fallback"), path).toHaveCSS(
      "opacity",
      "0",
    );
  }
  expect(errors).toEqual([]);
});
