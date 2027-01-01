import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { buildHeadline } from "../scripts/fetch-benchmark-lib.mjs";

const suite = (language, extra = {}) => ({
  language,
  tier: "core",
  category: "clean-speech",
  clips: 10,
  ...extra,
});
const cell = (wer, ok = 10) => ({ n: ok, ok, wer });

const summary = {
  schema: 1,
  suites: {
    "a-de": suite("de"),
    "b-de": suite("de"),
    "accent-de": suite("de", { category: "accented-speech" }),
    "hard-de": suite("de", { tier: "diagnostic" }),
    "a-en": suite("en"),
    mixed: suite("auto", { tier: "diagnostic" }),
  },
  models: {
    "x:local-one": { type: "local", lastRun: "2026-12-01" },
    "x:partial": { type: "local", lastRun: "2026-12-03" },
    "apple:system": { type: "system", lastRun: "2026-12-02" },
    "y:cloud": { type: "cloud", name: "Named Cloud" },
  },
  cells: {
    // Pooled over clips: (0.1 * 30 + 0.3 * 10) / 40 = 0.15
    "x:local-one": {
      "a-de": cell(0.1, 30),
      "b-de": cell(0.3),
      "accent-de": cell(0.9),
      "hard-de": cell(0.9),
    },
    "x:partial": { "a-de": cell(0.01), "b-de": { n: 10, ok: 0, skip: 10 } },
    "apple:system": { "a-de": cell(0.2), "b-de": cell(0.2), "a-en": cell(0.05) },
    "y:cloud": { "a-de": cell(0.02), "b-de": cell(0.02) },
  },
};

test("benchmark figures follow the rules of the leaderboard", () => {
  const headline = buildHeadline(summary, { "x:local-one": "Local One" });
  assert.equal(headline.models, 4);
  assert.equal(headline.clips, 60);
  assert.equal(headline.latestRun, "2026-12-03");
  assert.deepEqual(headline.best.map((row) => row.language), ["en", "de"]);

  const [en, de] = headline.best;
  assert.equal(en.cloud, null);
  // No listed name: derived from the id. System models run on the device.
  assert.equal(en.local.name, "System");
  // A model that skipped a suite does not win.
  assert.equal(de.local.name, "Local One");
  assert.ok(Math.abs(de.local.wer - 0.15) < 1e-9);
  assert.equal(de.cloud.name, "Named Cloud");
});

test("an unknown or empty summary is refused", () => {
  assert.throws(() => buildHeadline({ ...summary, schema: 2 }), /schema 2/);
  assert.throws(() => buildHeadline({ ...summary, cells: {} }), /no complete results/);
});

test("the checked-in fallback covers English and German", () => {
  const fallback = JSON.parse(
    readFileSync(new URL("../src/data/benchmark-fallback.json", import.meta.url), "utf8"),
  );
  for (const language of ["en", "de"]) {
    const row = fallback.best.find((entry) => entry.language === language);
    assert.ok(row.local.wer > 0 && row.cloud.wer > 0);
  }
  assert.match(fallback.latestRun, /^\d{4}-\d{2}-\d{2}$/);
});
