import { expect, test } from "@playwright/test";

const benchmarkUrl = "https://typewhisper.github.io/typewhisper-benchmark/";

for (const locale of ["en", "de"] as const) {
  test(`${locale}: benchmark page shows figures and links to the full benchmark`, async ({
    page,
  }) => {
    await page.goto(`/${locale}/benchmark/`);
    await expect(
      page.locator(`#main-content a.site-button[href="${benchmarkUrl}"]`),
    ).toBeVisible();

    const rows = page.getByTestId("benchmark-best").locator("tbody tr");
    expect(await rows.count()).toBeGreaterThan(1);
    await expect(rows.first()).toContainText(
      locale === "de" ? /\d,\d\s%/ : /\d\.\d%/,
    );
    await expect(rows.first().locator("td a").first()).toHaveAttribute(
      "href",
      /\?view=model&model=.+/,
    );
    // No placeholder is left in the text.
    await expect(page.locator("#main-content")).not.toContainText(/\{\w+\}/);
    await expect(
      page.locator(`footer a[href="/${locale}/benchmark/"]`),
    ).toBeVisible();
  });

  // The Windows download label is the longest one beside the navigation.
  test(`${locale}: navigation stays on one line at 1280px`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/${locale}/benchmark/?platform=windows`);
    const header = page.getByTestId("site-header");
    await expect(header.getByTestId("header-download")).toContainText("Microsoft Store");
    const nav = await header.locator("nav").boundingBox();
    const logo = await header.locator("a").first().boundingBox();
    const download = await header.getByTestId("header-download").boundingBox();
    expect(nav!.height).toBeLessThan(40);
    expect(nav!.x).toBeGreaterThanOrEqual(logo!.x + logo!.width);
    expect(nav!.x + nav!.width).toBeLessThanOrEqual(download!.x);
  });
}
