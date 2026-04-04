import { test, expect } from "@playwright/test";

test.describe("Desktop Layout", () => {
  test("home page renders", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page).toHaveScreenshot("home.png", { maxDiffPixelRatio: 0.01 });
  });
});

test.describe("Control Panel", () => {
  test("index page renders component grid", async ({ page }) => {
    await page.goto("/ui-ux");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page).toHaveScreenshot("control-panel-index.png", { maxDiffPixelRatio: 0.01 });
  });

  test("task card component renders", async ({ page }) => {
    await page.goto("/ui-ux/components/task-card");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page).toHaveScreenshot("task-card.png", { maxDiffPixelRatio: 0.01 });
  });

  test("style kit page renders", async ({ page }) => {
    await page.goto("/ui-ux/design-system/style-kit");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page).toHaveScreenshot("style-kit.png", { maxDiffPixelRatio: 0.01 });
  });
});
