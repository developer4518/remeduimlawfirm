import { test, expect } from "@playwright/test";
import { services } from "../src/lib/content";

test("disclaimer blocks entry, traps focus and persists acceptance in the tab", async ({
  page,
}) => {
  await page.goto("/practice-areas/civil-litigation");
  const dialog = page.getByRole("dialog", { name: "Disclaimer" });
  await expect(dialog).toBeVisible();
  await expect(page.locator("#main").locator("..")).toHaveAttribute(
    "inert",
    "",
  );
  const accept = page.getByRole("button", { name: "Accept", exact: true });
  const decline = page.getByRole("button", {
    name: "Not Accepted",
    exact: true,
  });
  await expect(accept).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(decline).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(accept).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeVisible();
  await page.screenshot({ path: "test-results/disclaimer-desktop.png" });
  await accept.click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator("#main")).toBeFocused();
  await page.reload();
  await expect(page.locator("#main").locator("..")).not.toHaveAttribute(
    "inert",
    "",
  );
  await expect(dialog).toHaveCount(0);
  await page.goto("/contact");
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "+91 87500 05591", exact: true }).first(),
  ).toBeVisible();
});

test("declining attempts to close the tab and otherwise replaces the website with an exit screen", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.close = () => {
      document.documentElement.dataset.closeAttempted = "true";
    };
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Not Accepted", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-close-attempted",
    "true",
  );
  await expect(
    page.getByRole("heading", { name: "You have left the website." }),
  ).toBeVisible();
  await expect(page.locator("#main")).toHaveCount(0);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "You have left the website." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Return to disclaimer" }).click();
  await expect(page.getByRole("dialog", { name: "Disclaimer" })).toBeVisible();
});

test("mobile disclaimer fits the viewport and acceptance works without session storage", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error("Storage blocked");
    };
    Storage.prototype.setItem = () => {
      throw new Error("Storage blocked");
    };
  });
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/");
  await expect(page.getByRole("dialog", { name: "Disclaimer" })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page
    .getByRole("button", { name: "Accept", exact: true })
    .scrollIntoViewIfNeeded();
  await page.screenshot({ path: "test-results/disclaimer-mobile.png" });
  await page.getByRole("button", { name: "Accept", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "Disclaimer" })).toHaveCount(0);
  await page.getByRole("link", { name: "Remedium Law Firm home" }).click();
  await expect(page.getByRole("dialog", { name: "Disclaimer" })).toHaveCount(0);
});

test("confirmed services and the recreated logo are shown", async ({
  page,
  request,
}) => {
  await page.goto("/practice-areas");
  await page.getByRole("button", { name: "Accept", exact: true }).click();
  await expect(page.locator(".practice-card")).toHaveCount(services.length);
  await expect(
    page.getByRole("heading", {
      name: "Legal Drafting & Documentation",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Practice areas awaiting firm confirmation"),
  ).toHaveCount(0);
  expect((await request.get("/brand/remedium-emblem.png")).status()).toBe(200);
  await expect
    .poll(() =>
      page
        .locator(".brand-emblem")
        .evaluate((img: HTMLImageElement) => img.naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.goto("/practice-areas/legal-drafting");
  await expect(
    page.getByRole("heading", {
      name: "Legal Drafting & Documentation",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Prepare the background", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Proposed service", { exact: false }),
  ).toHaveCount(0);
  await page.goto("/practice-areas/negotiable-instruments-act");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Negotiable Instruments Act",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", {
      name: "Negotiable instruments — reference reading (PDF)",
    }),
  ).toHaveAttribute(
    "href",
    "https://cdnbbsr.s3waas.gov.in/s3ec05740a02d0786a4239a62076f650cd/uploads/2023/11/2023111188.pdf",
  );
});
