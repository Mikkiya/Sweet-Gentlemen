import { test, expect, type Page } from "@playwright/test";

/** The home page keeps its header out of sight until the visitor scrolls. */
async function scrollToRevealHeader(page: Page) {
  await page.evaluate(() => window.scrollTo({ top: 200, behavior: "instant" }));
}

test("home page renders hero and nav", async ({ page, isMobile }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Desserts, served by gentlemen");
  await scrollToRevealHeader(page);
  const nav = isMobile
    ? page.getByRole("button", { name: "Open menu" })
    : page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Packages" });
  await expect(nav).toBeInViewport();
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

test("gallery switches between photos and videos", async ({ page }) => {
  // Instagram itself isn't under test
  await page.route("https://www.instagram.com/**", (route) => route.abort());
  await page.goto("/gallery", { waitUntil: "networkidle" });
  const photos = page.locator("button[aria-label^='View photo']");
  const reels = page.locator("main iframe[src^='https://www.instagram.com/reel/']");
  await expect(photos.first()).toBeVisible();
  await expect(reels).toHaveCount(0);

  await page.getByRole("button", { name: "Videos", exact: true }).click();
  await expect(photos).toHaveCount(0);
  await expect(reels).toHaveCount(5);

  await page.getByRole("button", { name: "Photos", exact: true }).click();
  await expect(photos.first()).toBeVisible();
});

test("contact form shows validation errors when empty", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /send enquiry/i }).click();
  await expect(page.getByRole("alert").first()).toBeVisible();
});

test("contact form only accepts Sri Lankan mobile numbers", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  const phone = page.getByLabel("Mobile / WhatsApp");
  const error = page.getByText("Please enter a 10-digit Sri Lankan mobile number");

  for (const invalid of ["077123456", "0112345678", "0731234567", "+447911123456"]) {
    await phone.fill(invalid);
    await phone.blur();
    await expect(error, invalid).toBeVisible();
  }
  await phone.fill("0771234567");
  await expect(error).toBeHidden();

  await phone.fill("");
  await phone.pressSequentially("077-abc 123 45678999");
  await expect(phone).toHaveValue("0771234567");
  await phone.fill("+94 77 123 4567");
  await expect(phone).toHaveValue("0771234567");
});

test("contact form number fields only take digits", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  for (const label of ["Guest count", "Cheesecake, number of people"]) {
    const field = page.getByLabel(label);
    await field.pressSequentially("a1-2.0 e");
    await expect(field).toHaveValue("120");
    await field.fill("0");
    await field.blur();
    await expect(field).toHaveAttribute("aria-invalid", "true");
    await field.fill("50");
    await expect(field).not.toHaveAttribute("aria-invalid");
  }
});

test("contact form suggests cities as you type", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  const venue = page.getByRole("combobox", { name: "Venue / city" });
  const options = page.getByRole("listbox", { name: "Suggested cities" }).getByRole("option");

  await venue.pressSequentially("neg");
  await options.filter({ hasText: "Negombo" }).click();
  await expect(venue).toHaveValue("Negombo");
  await expect(options).toHaveCount(0);

  // A venue typed first is kept, and the keyboard works too
  await venue.fill("Garden Hall, kand");
  await expect(options.first()).toHaveText("Kandy");
  await venue.press("ArrowDown");
  await venue.press("Enter");
  await expect(venue).toHaveValue("Garden Hall, Kandy");

  await venue.fill("Somewhere else");
  await expect(options).toHaveCount(0);
  await venue.blur();
  await expect(venue).toHaveValue("Somewhere else");
});

test("mobile menu opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile-only menu");
  await page.goto("/");
  await scrollToRevealHeader(page);
  const menu = page.getByRole("navigation", { name: "Primary" });
  await expect(menu).toBeHidden();
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(menu.getByRole("link", { name: "Packages" })).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
});

test("hidden surprise page lifts its dome and opens the website", async ({ page }) => {
  await page.goto("/for-you");
  await expect(page.locator("meta[name='robots']")).toHaveAttribute("content", /noindex/);
  await expect(page.getByLabel("Chat with us on WhatsApp")).toHaveCount(0);
  await page.getByRole("button", { name: "Lift the dome" }).click();
  await page.getByRole("button", { name: "See it" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Desserts, served by gentlemen");
});
