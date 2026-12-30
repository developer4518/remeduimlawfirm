import { test, expect } from "@playwright/test";
import { advocates, firm } from "../src/lib/content";

test("approved team portraits, roles and chamber replace the placeholders", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.addInitScript(() =>
    sessionStorage.setItem("remedium-disclaimer-v1", "accepted"),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/our-team"]) {
    await page.goto(path);
    await expect(page.locator(".reference-profile")).toHaveCount(5);
    for (const advocate of advocates) {
      const card = page
        .locator(".reference-profile")
        .filter({
          has: page.getByRole("heading", { name: advocate.name, exact: true }),
        });
      await expect(
        card.getByText(advocate.role, { exact: true }),
      ).toBeVisible();
      const image = card.locator("img");
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
    }
    expect(await page.locator("main").innerText()).not.toMatch(
      /₹99|photograph awaiting|Advocate profile \d/i,
    );
    for (const width of [320, 390, 640, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${path} at ${width}px`,
      ).toBe(true);
    }
  }
  await page.goto("/contact");
  await expect(page.locator("main address")).toHaveText(firm.address);
  await expect(page.locator("footer")).toContainText(firm.address);
  expect(await page.locator("body").innerText()).not.toMatch(
    /Gagan Vihar|316 Basement|Krishna Nagar/,
  );
  await expect(page.locator("main address a")).toHaveAttribute(
    "href",
    firm.maps,
  );
});
