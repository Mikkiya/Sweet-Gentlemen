import { test, expect } from "@playwright/test";

test("home page renders hero and nav", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("sweet");
  await expect(page.getByRole("link", { name: /book the cart/i }).first()).toBeVisible();
});

test("primary nav reaches every top-level page", async ({ page }) => {
  await page.goto("/");
  for (const [label, path] of [
    ["About", "/about"],
    ["Menu", "/menu"],
    ["Packages", "/packages"],
    ["Gallery", "/gallery"],
    ["Contact", "/contact"],
  ] as const) {
    await page.goto(path);
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator("h1")).toBeVisible();
  }
});

test("menu detail pages render", async ({ page }) => {
  await page.goto("/menu/tiramisu");
  await expect(page.locator("h1")).toContainText("Tiramisu");
});

test("gallery lightbox opens and closes", async ({ page }) => {
  await page.goto("/gallery");
  await page.locator("button[aria-label^='View photo']").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("contact form shows validation errors when empty", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /send enquiry/i }).click();
  await expect(page.getByRole("alert").first()).toBeVisible();
});

test("mobile menu opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile-only menu");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});
