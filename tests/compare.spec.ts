import { expect, test } from "@playwright/test";

const slugs = ["wispr-flow", "superwhisper", "macwhisper"] as const;
const paths = ["compare", ...slugs.map((slug) => `compare/${slug}`)];

for (const locale of ["en", "de"] as const) {
  for (const path of paths) {
    test(`${locale}: /${path}/ names its date, its languages, and its authors`, async ({ page }) => {
      const response = await page.goto(`/${locale}/${path}/`);
      expect(response?.status()).toBe(200);

      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByTestId("page-head")).toContainText(
        locale === "de" ? /Stand: \d{1,2}\. \S+ \d{4}/ : /As of \S+ \d{1,2}, \d{4}/,
      );
      await expect(page.getByTestId("page-head")).toContainText(
        locale === "de" ? "Wir entwickeln TypeWhisper" : "We build TypeWhisper",
      );
      // A missing translation would show its key.
      await expect(page.locator("main")).not.toContainText("compare.");

      for (const language of ["en", "de"]) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${language}"]`)).toHaveAttribute(
          "href",
          new RegExp(`/${language}/${path}/$`),
        );
      }
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp(`/${locale}/${path}/$`),
      );
    });

    test(`${locale}: /${path}/ fits a small phone`, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(`/${locale}/${path}/`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test(`${locale}: every source number leads to a source`, async ({ page }) => {
    for (const path of paths) {
      await page.goto(`/${locale}/${path}/`);
      const missing = await page.locator(".compare-refs a").evaluateAll((links) =>
        links
          .map((link) => link.getAttribute("href") ?? "")
          .filter((href) => !/^#source-\d+$/.test(href) || !document.querySelector(href)),
      );
      expect(missing).toEqual([]);
      expect(await page.locator(".compare-refs a").count()).toBeGreaterThan(20);
    }
  });

  test(`${locale}: the footer links to the overview`, async ({ page }) => {
    await page.goto(`/${locale}/compare/`);
    await expect(page.locator(`footer a[href="/${locale}/compare/"]`)).toHaveCount(1);
  });

  test(`${locale}: the other app comes first when it is the better choice`, async ({ page }) => {
    await page.goto(`/${locale}/compare/superwhisper/`);
    await expect(page.locator("[data-choose]").first()).toHaveAttribute(
      "data-choose",
      "superwhisper",
    );
  });
}
