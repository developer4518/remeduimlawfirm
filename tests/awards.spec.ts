import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("remedium-disclaimer-v1", "accepted"),
  );
});

test("About awards load fully and stay responsive from small phones to wide screens", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/about");
  const section = page.getByRole("region", {
    name: "Moments of honour. A commitment to service.",
  });
  const cards = section.getByRole("button", { name: /^View / });
  await expect(cards).toHaveCount(4);
  for (let index = 0; index < 4; index++) {
    const image = cards.nth(index).locator("img");
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
      .toBeGreaterThan(0);
    await expect(image).toHaveCSS("object-fit", "contain");
  }
  for (const width of [320, 390, 599, 600, 768, 960, 1100, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await section.scrollIntoViewIfNeeded();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `Page fits ${width}px`,
    ).toBe(true);
    const first = (await cards.nth(0).boundingBox())!;
    const second = (await cards.nth(1).boundingBox())!;
    const third = (await cards.nth(2).boundingBox())!;
    expect(Math.abs(first.y - second.y)).toBeLessThan(2);
    expect(second.x).toBeGreaterThan(first.x + first.width);
    expect(third.y > first.y + first.height).toBe(width < 1100);
    for (let index = 0; index < 4; index++) {
      const card = (await cards.nth(index).boundingBox())!;
      expect(card.x).toBeGreaterThanOrEqual(0);
      expect(card.x + card.width).toBeLessThanOrEqual(width);
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await section.scrollIntoViewIfNeeded();
  await section.screenshot({ path: "test-results/awards-desktop.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  await section.screenshot({ path: "test-results/awards-mobile.png" });
  expect(errors).toEqual([]);
});

test("award viewer supports keyboard, mobile, focus restoration and reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/about");
  const card = page.getByRole("button", {
    name: "View Utkarsh Shikhar Award, Media Nai Subah · 2025",
    exact: true,
  });
  await card.scrollIntoViewIfNeeded();
  await card.hover({ position: { x: 30, y: 40 } });
  await expect
    .poll(() => card.evaluate((node) => getComputedStyle(node).transform))
    .not.toBe("none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(card).toHaveCSS("transform", "none");
  await card.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  const close = dialog.getByRole("button", { name: "Close award photograph" });
  await expect(dialog).toBeVisible();
  await expect(close).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe(
    "hidden",
  );
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("Media Nai Subah · 2026");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("Media Nai Subah · 2025");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("Mahatma Gandhi Excellence Award");
  await page.setViewportSize({ width: 320, height: 568 });
  const bounds = (await dialog.boundingBox())!;
  expect(bounds.x).toBeGreaterThanOrEqual(0);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
  expect(bounds.height).toBeLessThanOrEqual(568);
  await dialog.getByRole("button", { name: "Next award" }).click();
  await expect(dialog).toContainText("Media Nai Subah · 2025");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(card).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
  await card.click();
  await close.click();
  await expect(dialog).not.toBeVisible();
});
