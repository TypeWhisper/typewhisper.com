import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

import { getSwipeCoachAppStoreUrl, swipeCoach } from "../src/lib/swipecoach.ts";

test("SwipeCoach links the App Store only once it is live", () => {
  const { appStoreAvailable } = swipeCoach;
  try {
    swipeCoach.appStoreAvailable = false;
    assert.equal(getSwipeCoachAppStoreUrl("de"), null);
    swipeCoach.appStoreAvailable = true;
    assert.equal(getSwipeCoachAppStoreUrl("de"), "https://apps.apple.com/de/app/id6850639294");
    assert.equal(getSwipeCoachAppStoreUrl("en"), "https://apps.apple.com/us/app/id6850639294");
  } finally {
    swipeCoach.appStoreAvailable = appStoreAvailable;
  }
});

test("the unprefixed app URLs redirect to a locale", async () => {
  for (const [file, path] of [
    ["index", "/apps"],
    ["swipecoach", "/apps/swipecoach"],
  ]) {
    const page = await readFile(`src/pages/apps/${file}.astro`, "utf8");
    assert.ok(page.includes(`<LocalizedRedirect path="${path}" />`), file);
  }
});

test("SwipeCoach has its captures and share image in both languages", async () => {
  for (const locale of ["en", "de"]) {
    await access(`public/apps/swipecoach-share-${locale}.png`);
    for (const name of ["trace", "recall", "miss"])
      await access(`public/screenshots/${locale}/swipecoach/${name}.webp`);
  }
});
