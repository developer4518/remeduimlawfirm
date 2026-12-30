import { test, expect } from "@playwright/test";

for (const path of ["/", "/practice-areas"]) {
  test(`free consultation form validates and prepares the WhatsApp request on ${path}`, async ({
    page,
  }) => {
    test.setTimeout(90000);
    await page.addInitScript(() => {
      sessionStorage.setItem("remedium-disclaimer-v1", "accepted");
    });
    // Intercept the redirect so this test never sends data to WhatsApp.
    await page.route("https://wa.me/**", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<p>WhatsApp redirect intercepted for testing.</p>",
      }),
    );

    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const section = page.locator(".consultation-section");
      await expect(section.getByText("Free", { exact: true })).toBeVisible();
      const trigger = section.getByRole("button", {
        name: "Book an appointment",
      });
      const dialog = page.getByRole("dialog", {
        name: "Request your appointment.",
      });
      await expect(dialog).toBeHidden();
      await trigger.click();
      await expect(dialog).toBeVisible();
      await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
      await trigger.click();
      await dialog
        .getByRole("button", { name: "Close appointment form" })
        .click();
      await expect(dialog).toBeHidden();
      await trigger.click();
      await page.mouse.click(2, 2);
      await expect(dialog).toBeHidden();
      await trigger.click();
      const bounds = await dialog.boundingBox();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.width).toBeLessThanOrEqual(width);
      const form = dialog.getByRole("form");
      await form.getByLabel("Your name").fill("Test Visitor");
      const phone = form.getByLabel("Mobile number");
      await phone.fill("1234567890");
      const date = form.getByLabel("Preferred date");
      await date.fill((await date.getAttribute("min"))!);
      await form.getByLabel("Preferred time (IST)").fill("10:30");
      await form
        .getByLabel("Brief enquiry (optional)")
        .fill("General consultation & appointment");
      await form
        .getByRole("button", { name: "Request appointment on WhatsApp" })
        .click();
      expect(
        await phone.evaluate(
          (input: HTMLInputElement) => input.validity.patternMismatch,
        ),
      ).toBe(true);
      expect(
        await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
      ).toBe(true);
      expect(new URL(page.url()).pathname).toBe(path);
      await phone.fill("9876543210");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      await Promise.all([
        page.waitForURL("https://wa.me/**"),
        form
          .getByRole("button", { name: "Request appointment on WhatsApp" })
          .click(),
      ]);
      const url = new URL(page.url());
      expect(url.pathname).toBe("/918750005591");
      const message = url.searchParams.get("text")!;
      expect(message).toContain("Consultation fee: Free");
      expect(message).not.toContain("₹99");
      expect(message).toContain("Name: Test Visitor");
      expect(message).toContain("Mobile: +91 9876543210");
      expect(message).toContain("Preferred time: 10:30 IST");
      expect(message).toContain("General consultation & appointment");
    }
  });
}

test("booking popup stays usable in landscape and mobile navigation", async ({
  page,
}) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("remedium-disclaimer-v1", "accepted"),
  );
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/");
  await page.locator(".hero-booking-button").click();
  const dialog = page.getByRole("dialog", {
    name: "Request your appointment.",
  });
  await expect(dialog).toBeVisible();
  const bounds = await dialog.boundingBox();
  expect(bounds!.y).toBeGreaterThanOrEqual(0);
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(390);
  await dialog.getByRole("button", { name: "Close appointment form" }).focus();
  await page.keyboard.press("Shift+Tab");
  await expect(
    dialog.getByRole("button", { name: "Request appointment on WhatsApp" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    dialog.getByRole("button", { name: "Close appointment form" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator(".mobile-booking-button").click();
  await expect(dialog).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeHidden();
  await page.keyboard.press("Escape");
});
