import { expect, test } from "@playwright/test";

const recovery = {
  en: "Immediately (disable recovery)",
  de: "Sofort (Wiederherstellung deaktivieren)",
} as const;

for (const locale of ["en", "de"] as const) {
  test(`${locale}: the business page covers stored data and central controls`, async ({
    page,
  }) => {
    await page.goto(`/${locale}/business/`);
    const section = page.locator("#confidential");

    await expect(section.locator("[data-storage-platform]")).toHaveCount(4);
    await expect(section.locator('[data-storage-platform="mac"]')).toContainText(
      recovery[locale],
    );
    // A missing translation would show its key.
    await expect(section).not.toContainText("business.confidential");

    for (const path of [
      "mac/managed-settings",
      "windows/managed-settings",
      "mac/deployment",
      "windows/deployment",
    ]) {
      await expect(
        section.locator(`a[href="/${locale}/docs/${path}/"]`),
      ).toHaveCount(1);
    }
  });

  test(`${locale}: the business page fits a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}/business/`);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
