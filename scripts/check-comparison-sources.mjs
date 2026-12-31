/**
 * Reports sources of the comparison pages that were last read more than 60
 * days ago, and links that are gone or lead elsewhere. It only reports: the
 * exit code is always 0. In GitHub Actions the findings show up as warnings.
 *
 *   npm run check:sources
 */
import { comparisonSources } from "../src/data/comparison-sources.ts";
import {
  ageInDays,
  linkState,
  maxAgeDays,
  movedTo,
  outdatedSources,
  sourceUrl,
} from "./comparison-sources-lib.mjs";

const inActions = Boolean(process.env.GITHUB_ACTIONS);
const file = "src/data/comparison-sources.ts";
const report = (level, message) =>
  console.log(inActions ? `::${level} file=${file}::${message}` : `${level}: ${message}`);

const sources = Object.entries(comparisonSources);

const outdated = outdatedSources(comparisonSources);
for (const id of outdated) {
  const { checked } = comparisonSources[id];
  report("warning", `${id} was last read ${ageInDays(checked)} days ago (${checked}), limit ${maxAgeDays}`);
}

async function checkLink([id, source]) {
  const url = sourceUrl(source.url);
  try {
    const response = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; link-check)" },
      signal: AbortSignal.timeout(15_000),
    });
    await response.body?.cancel();
    const state = linkState(response.status);
    const moved = state === "ok" ? movedTo(url, response.url) : null;
    if (state === "dead") report("warning", `${id} is gone (${response.status}): ${url}`);
    else if (state === "unclear") report("notice", `${id} could not be checked (${response.status}): ${url}`);
    else if (moved) report("warning", `${id} now leads to ${moved}`);
    return moved ? "moved" : state;
  } catch (error) {
    report("notice", `${id} could not be checked (${error.cause?.code ?? error.name}): ${url}`);
    return "unclear";
  }
}

const queue = [...sources];
const states = [];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) states.push(await checkLink(next));
  }),
);

const count = (state) => states.filter((item) => item === state).length;
console.log(
  `${sources.length} sources: ${outdated.length} older than ${maxAgeDays} days, ` +
    `${count("dead")} gone, ${count("moved")} moved, ${count("unclear")} could not be checked`,
);
