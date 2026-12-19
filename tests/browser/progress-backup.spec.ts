import { expect, test } from "@playwright/test";

test.describe("Progress backup restore", () => {
  test("shows confirmation before replacing local progress", async ({ page }) => {
    await page.goto("/progress");

    await page.getByRole("combobox", { name: "Import behavior" }).click();
    await page.getByRole("option", { name: "Replace local progress" }).click();

    await page.locator('input[type="file"]').setInputFiles({
      name: "backup.json",
      mimeType: "application/json",
      buffer: Buffer.from(
        JSON.stringify({
          version: 1,
          progress: {},
        }),
      ),
    });

    await expect(page.getByText("Replace local progress?")).toBeVisible();
  });
});
