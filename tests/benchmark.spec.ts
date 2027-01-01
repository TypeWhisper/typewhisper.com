import { expect, test } from "@playwright/test";

const benchmarkUrl = "https://typewhisper.github.io/typewhisper-benchmark/";

const entry = `${benchmarkUrl}embed/benchmark.js*`;

for (const locale of ["en", "de"] as const) {
  test(`${locale}: benchmark page loads the app and keeps its links in the header`, async ({
    page,
  }) => {
    await page.route(entry, (route) =>
      route.fulfill({
        contentType: "text/javascript",
        headers: { "access-control-allow-origin": "*" },
        body: `export async function mount(element, { locale, onUrlChange }) {
          element.innerHTML = "<h1>App " + locale + "</h1>";
          history.replaceState(null, "", "?view=about");
          onUrlChange();
        }`,
      }),
    );
    await page.goto(`/${locale}/benchmark/?view=compare`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(`App ${locale}`);
    await expect(page.locator("#benchmark-static")).toHaveCount(0);
    const other = locale === "de" ? "en" : "de";
    await expect(
      page.getByTestId("site-header").locator(`a[href^="/${other}/benchmark/?"][href*="view=about"]`).first(),
    ).toBeAttached();
    await expect(
      page.locator(`footer a[href="/${locale}/benchmark/"]`),
    ).toBeVisible();
  });

  test(`${locale}: benchmark page shows figures when the app does not load`, async ({ page }) => {
    await page.route(entry, (route) => route.abort());
    await page.goto(`/${locale}/benchmark/?view=about`);
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(page.locator("[data-benchmark-original]")).toHaveAttribute(
      "href",
      `${benchmarkUrl}?view=about`,
    );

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
  });

  test(`${locale}: benchmark page shows figures when no script file loads`, async ({ page }) => {
    await page.route("**/*", (route) =>
      route.request().resourceType() === "script" ? route.abort() : route.continue(),
    );
    await page.clock.install();
    await page.goto(`/${locale}/benchmark/?view=about`);
    await expect(page.getByTestId("benchmark-best")).toBeHidden();
    await page.clock.fastForward(15_000);
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(page.getByTestId("benchmark-best")).toBeVisible();
    await expect(page.locator("[data-benchmark-original]")).toHaveAttribute(
      "href",
      `${benchmarkUrl}?view=about`,
    );
  });

  // The Windows download label is the longest one beside the navigation.
  test(`${locale}: navigation stays on one line at 1280px`, async ({ page }) => {
    await page.route(entry, (route) => route.abort());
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
