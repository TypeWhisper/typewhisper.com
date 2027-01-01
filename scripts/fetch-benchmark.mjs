import { readFileSync, writeFileSync } from "node:fs";
import { buildHeadline, SUMMARY_URL } from "./fetch-benchmark-lib.mjs";

const file = (name) => new URL(`../src/data/${name}`, import.meta.url);
const readJson = (name) => JSON.parse(readFileSync(file(name), "utf8"));

// The summary has no display names yet; a name in the summary wins over this list.
const names = readJson("benchmark-model-names.json");

// `--update-fallback` also refreshes the checked-in figures used when the benchmark is down.
const updateFallback = process.argv.includes("--update-fallback");

let headline;
try {
  const response = await fetch(SUMMARY_URL, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  headline = buildHeadline(await response.json(), names);
  if (updateFallback) {
    writeFileSync(file("benchmark-fallback.json"), JSON.stringify(headline, null, 2) + "\n");
  }
} catch (error) {
  if (updateFallback) throw error;
  console.warn(`Benchmark: using the checked-in figures, ${error.message}`);
  headline = readJson("benchmark-fallback.json");
}

writeFileSync(file("benchmark.json"), JSON.stringify(headline, null, 2) + "\n");
console.log(
  `Wrote benchmark figures: ${headline.models} models, latest run ${headline.latestRun}, to src/data/benchmark.json`,
);
