import { test, expect } from "@playwright/test";
import { services } from "../src/lib/content";

test("practice listing keeps two cards per row from phone to desktop", async ({
  page,
}) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("remedium-disclaimer-v1", "accepted"),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/practice-areas");
  const cards = page.locator(".practice-card");
  await expect(cards).toHaveCount(services.length);
  for (const width of [320, 360, 390, 480, 640, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const first = await cards.nth(0).boundingBox();
    const second = await cards.nth(1).boundingBox();
    const third = await cards.nth(2).boundingBox();
    expect(
      Math.abs(first!.y - second!.y),
      `First row at ${width}px`,
    ).toBeLessThan(2);
    expect(second!.x).toBeGreaterThan(first!.x + first!.width);
    expect(
      Math.abs(first!.x - third!.x),
      `Second row at ${width}px`,
    ).toBeLessThan(2);
    expect(third!.y).toBeGreaterThan(first!.y + first!.height);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `Listing overflow at ${width}px`,
    ).toBe(true);
  }
});

test("every practice card opens its own substantial, readable guide", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.addInitScript(() =>
    sessionStorage.setItem("remedium-disclaimer-v1", "accepted"),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  const overviews = new Set<string>();
  for (const service of services) {
    await page.goto("/practice-areas");
    await page
      .locator(`.practice-card[href="/practice-areas/${service.slug}"]`)
      .click();
    await expect(page).toHaveURL(
      new RegExp(`/practice-areas/${service.slug}$`),
    );
    await expect(
      page.getByRole("heading", { level: 1, name: service.title, exact: true }),
    ).toBeVisible();
    const guide = page.locator(".practice-guide");
    expect(
      (await guide.innerText()).split(/\s+/).length,
      `${service.title} guide depth`,
    ).toBeGreaterThan(400);
    overviews.add(await guide.locator(":scope > p").nth(2).innerText());
    await expect(guide.locator(".guide-matter")).toHaveCount(3);
    await expect(guide.locator(".guide-documents li")).toHaveCount(5);
    await expect(guide.locator(".guide-faqs details")).toHaveCount(3);
    await guide.locator(".guide-faqs summary").first().click();
    await expect(guide.locator(".guide-faqs details").first()).toHaveAttribute(
      "open",
      "",
    );
    await expect(
      guide.locator(".guide-faqs details").first().locator("p"),
    ).toBeVisible();
    expect(await guide.locator(".guide-references a").count()).toBeGreaterThan(
      0,
    );
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${service.slug} overflow at ${width}px`,
      ).toBe(true);
    }
  }
  expect(overviews.size).toBe(services.length);
});
