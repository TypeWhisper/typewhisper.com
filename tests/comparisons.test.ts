import assert from "node:assert/strict";
import test from "node:test";
import {
  checkedOn,
  citedSources,
  comparisonRows,
  comparisons,
  comparisonText,
  dictationPaths,
  overviewClaims,
  overviewSources,
  typewhisperOverview,
  vendorPrices,
  type Claim,
  type Localized,
} from "../src/data/comparisons.ts";
import {
  comparisonSources,
  type ComparisonSource,
  type ProductId,
  type SourceId,
} from "../src/data/comparison-sources.ts";

const vendorHosts: Record<Exclude<ProductId, "typewhisper">, RegExp> = {
  "wispr-flow": /(^|\.)wisprflow\.ai$/,
  superwhisper: /(^|\.)superwhisper\.com$/,
  macwhisper: /(^|\.)macwhisper\.com$|^goodsnooze\.gumroad\.com$/,
};

const sourceOf = (id: SourceId): ComparisonSource => comparisonSources[id];

function claimsOf(comparison: (typeof comparisons)[number]) {
  const rows = comparisonRows(comparison);
  const them: Claim[] = [
    dictationPaths[comparison.id].note,
    ...Object.values(comparison.overview),
    ...comparison.choose.them,
    ...rows.flatMap((row) => (row.them ? [row.them] : [])),
  ];
  const us: Claim[] = [
    dictationPaths.typewhisper.note,
    ...Object.values(typewhisperOverview),
    ...comparison.choose.us,
    ...rows.map((row) => row.us),
  ];
  return { them, us };
}

test("every statement about an app cites sources of its own vendor", () => {
  for (const comparison of comparisons) {
    const { them, us } = claimsOf(comparison);
    for (const [product, claims] of [
      [comparison.id, them],
      ["typewhisper", us],
    ] as const) {
      for (const claim of claims) {
        assert.ok(claim.sources.length > 0, claim.text.en);
        for (const id of claim.sources) {
          assert.equal(sourceOf(id).product, product, `${id}: ${claim.text.en}`);
        }
      }
    }
  }
});

test("sources live on the vendor's site and carry a valid date", () => {
  for (const [id, source] of Object.entries<ComparisonSource>(comparisonSources)) {
    assert.match(source.checked, /^\d{4}-\d{2}-\d{2}$/, id);
    assert.equal(new Date(source.checked).toISOString().slice(0, 10), source.checked, id);
    if (source.product === "typewhisper") {
      assert.match(source.url, /^\/|^https:\/\/github\.com\/TypeWhisper/, id);
    } else {
      assert.match(new URL(source.url).hostname, vendorHosts[source.product], id);
    }
  }
});

test("every source and every vendor price is used", () => {
  const cited = new Set(comparisons.flatMap(citedSources));
  assert.deepEqual(Object.keys(comparisonSources).filter((id) => !cited.has(id as SourceId)), []);

  const texts = JSON.stringify(comparisons);
  for (const key of Object.keys(vendorPrices)) assert.ok(texts.includes(`{${key}}`), key);
});

test("the overview cites a source for everything it says", () => {
  assert.equal(overviewClaims.length, (comparisons.length + 1) * 4);
  for (const claim of overviewClaims) {
    assert.ok(claim.sources.length > 0, claim.text.en);
    for (const id of claim.sources) assert.ok(overviewSources.includes(id), id);
  }
});

test("a price is cited where it is named", () => {
  for (const comparison of comparisons) {
    for (const claim of claimsOf(comparison).them) {
      for (const [, key] of claim.text.en.matchAll(/\{(\w+)\}/g)) {
        const price = vendorPrices[key as keyof typeof vendorPrices];
        assert.ok(claim.sources.includes(price.source as SourceId), `${key}: ${claim.text.en}`);
      }
    }
  }
});

test("texts are complete in both languages, with prices and without dashes", () => {
  const texts: Localized[] = comparisons.flatMap((comparison) => {
    const { them, us } = claimsOf(comparison);
    return [
      comparison.title,
      comparison.lede,
      comparison.meta.title,
      comparison.meta.description,
      ...[...them, ...us].map((claim) => claim.text),
    ];
  });
  for (const text of texts) {
    assert.deepEqual(text.en.match(/\{\w+\}/g), text.de.match(/\{\w+\}/g), text.en);
    for (const locale of ["en", "de"] as const) {
      const filled = comparisonText(text, locale);
      assert.ok(filled.trim());
      assert.doesNotMatch(filled, /[{}–—]/, filled);
    }
  }
});

test("prices follow the format of the locale", () => {
  const price = { en: "{superMonthly}", de: "{superMonthly}" };
  assert.equal(comparisonText(price, "en"), "$8.49");
  assert.equal(comparisonText(price, "de"), "8,49\u00a0$");
  assert.throws(() => comparisonText({ en: "{nope}", de: "{nope}" }, "en"), /nope/);
});

test("a page shows the oldest check among its sources", () => {
  const ids = citedSources(comparisons[0]);
  assert.equal(checkedOn(ids), ids.map((id) => sourceOf(id).checked).sort()[0]);
});
