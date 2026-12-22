import { expect, test } from "@playwright/test";

const copy = {
  en: {
    apps: "Apps from TypeWhisper",
    allApps: "All apps",
    title: "One word. One swipe.",
    soon: "Coming soon to the App Store",
    question: "My swipe is not recognized. What can I do?",
    answer: "Keep your finger on the screen",
    privacy: "Privacy in SwipeCoach",
    noData: "It collects no data.",
  },
  de: {
    apps: "Apps von TypeWhisper",
    allApps: "Alle Apps",
    title: "Ein Wort. Ein Swipe.",
    soon: "Demnächst im App Store",
    question: "Mein Swipe wird nicht erkannt. Was kann ich tun?",
    answer: "Lass den Finger",
    privacy: "Datenschutz bei SwipeCoach",
    noData: "Sie erhebt keine Daten.",
  },
} as const;

for (const locale of ["en", "de"] as const) {
  const text = copy[locale];

  test.describe(`${locale} app pages`, () => {
    test("the overview lists TypeWhisper and SwipeCoach", async ({ page }) => {
      await page.goto(`/${locale}/apps/`);
      await expect(page.getByRole("heading", { level: 1, name: text.apps })).toBeVisible();

      const typewhisper = page.getByTestId("apps-typewhisper");
      await expect(typewhisper.getByRole("heading", { level: 2, name: "TypeWhisper" })).toBeVisible();
      for (const platform of ["mac", "windows", "ios", "android"])
        await expect(typewhisper.locator(`a[data-download-platform="${platform}"]`)).toBeVisible();

      const swipecoach = page.getByTestId("apps-swipecoach");
      await expect(swipecoach.getByRole("heading", { level: 2, name: "SwipeCoach" })).toBeVisible();
      await expect(swipecoach.getByTestId("apps-swipecoach-soon")).toHaveText(text.soon);
      await swipecoach.getByTestId("apps-swipecoach-link").click();
      await expect(page).toHaveURL(`/${locale}/apps/swipecoach/`);
    });

    test("SwipeCoach shows the three steps and no store link before the release", async ({ page }) => {
      await page.goto(`/${locale}/apps/swipecoach/`);
      await expect(page.getByRole("heading", { level: 1, name: text.title })).toBeVisible();
      await expect(page.getByTestId("swipecoach-soon")).toHaveText(text.soon);
      await expect(page.getByTestId("swipecoach-store")).toHaveCount(0);

      const shots = page.getByTestId("swipecoach-steps").locator("img");
      await expect(shots).toHaveCount(3);
      for (const shot of await shots.all()) {
        await shot.scrollIntoViewIfNeeded();
        await expect
          .poll(() => shot.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0))
          .toBe(true);
      }

      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        `https://www.typewhisper.com/apps/swipecoach-share-${locale}.png`,
      );
    });

    // The App Store entry links #support and the privacy policy.
    test("the help opens at #support and leads to the privacy policy", async ({ page }) => {
      await page.goto(`/${locale}/apps/swipecoach/#support`);
      const help = page.locator("section#support");
      await expect(help).toBeInViewport();
      await help.getByText(text.question).click();
      await expect(help.getByText(text.answer)).toBeVisible();
      await expect(help.locator('a[href="mailto:hello@typewhisper.com"]')).toBeVisible();

      await help.getByRole("link", { name: text.privacy }).click();
      await expect(page).toHaveURL(`/${locale}/privacy/#swipecoach`);
      await expect(page.locator("h2#swipecoach")).toBeInViewport();
      await expect(page.getByText(text.noData)).toBeVisible();
      await expect(
        page.getByTestId("privacy-toc").locator('a[href="#swipecoach"]'),
      ).toBeVisible();
    });

    test("the footer links SwipeCoach and the overview", async ({ page }) => {
      await page.goto(`/${locale}/support/`);
      const footer = page.locator("footer");
      await expect(footer.getByRole("link", { name: "SwipeCoach" })).toHaveAttribute(
        "href",
        `/${locale}/apps/swipecoach/`,
      );
      await expect(footer.getByRole("link", { name: text.allApps })).toHaveAttribute(
        "href",
        `/${locale}/apps/`,
      );
    });

    for (const path of ["/apps/", "/apps/swipecoach/", "/privacy/"])
      test(`${path} fits a 360px phone`, async ({ page }) => {
        await page.setViewportSize({ width: 360, height: 800 });
        await page.goto(`/${locale}${path}`);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
        ).toBeLessThanOrEqual(0);
      });
  });
}

test("the unprefixed help URL forwards to a locale and keeps the anchor", async ({ page }) => {
  await page.goto("/apps/swipecoach/#support");
  await expect(page).toHaveURL(/\/(en|de)\/apps\/swipecoach\/#support$/);
});
