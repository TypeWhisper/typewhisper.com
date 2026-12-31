import assert from "node:assert/strict";
import test from "node:test";
import { linkState, movedTo, outdatedSources, sourceUrl } from "../scripts/comparison-sources-lib.mjs";

test("a source counts as outdated after more than 60 days", () => {
  const sources = { old: { checked: "2026-12-31" }, fresh: { checked: "2027-01-01" } };
  assert.deepEqual(outdatedSources(sources, new Date("2027-03-01T12:00:00Z")), []);
  assert.deepEqual(outdatedSources(sources, new Date("2027-03-02T12:00:00Z")), ["old"]);
});

test("paths of this website become the address of the English page", () => {
  assert.equal(sourceUrl("/"), "https://www.typewhisper.com/en/");
  assert.equal(sourceUrl("/docs/mac/features"), "https://www.typewhisper.com/en/docs/mac/features/");
  assert.equal(sourceUrl("https://example.com/a"), "https://example.com/a");
});

test("only a missing page counts as gone", () => {
  assert.equal(linkState(200), "ok");
  assert.equal(linkState(404), "dead");
  assert.equal(linkState(410), "dead");
  for (const status of [403, 429, 500]) assert.equal(linkState(status), "unclear");
});

test("a redirect to another page is reported, a slash or www is not", () => {
  assert.equal(movedTo("https://example.com/a", "https://www.example.com/a/"), null);
  assert.equal(movedTo("https://example.com/a", "https://example.com/"), "https://example.com/");
});
