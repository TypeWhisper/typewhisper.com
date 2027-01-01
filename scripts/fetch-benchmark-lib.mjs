/**
 * Key figures of the TypeWhisper STT Benchmark for /benchmark/, from the summary the benchmark
 * publishes with every deploy. The rules are those of its leaderboard: word error rate pooled over
 * the clips of the core suites of a language, without accented speech, and only models that ran
 * all of these suites.
 */
export const BENCHMARK_URL = "https://typewhisper.github.io/typewhisper-benchmark/";
export const SUMMARY_URL = `${BENCHMARK_URL}data/generated/summary.json`;

const SUMMARY_SCHEMA = 1;
const LANGUAGE_ORDER = ["en", "de", "fr", "es", "it", "pt", "nl", "ru"];

const languageRank = (language) => {
  const index = LANGUAGE_ORDER.indexOf(language);
  return index < 0 ? LANGUAGE_ORDER.length : index;
};

/** Readable name for a model nobody has named yet: "acme:new-model-2b" -> "New Model 2b". */
function nameFromId(id) {
  return id
    .slice(id.indexOf(":") + 1)
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

/** Pooled word error rate, or null when the model did not run every suite. */
function pooledWer(cells, suites) {
  let sum = 0;
  let clips = 0;
  for (const suite of suites) {
    const cell = cells?.[suite];
    if (!cell?.ok || typeof cell.wer !== "number") return null;
    sum += cell.wer * cell.ok;
    clips += cell.ok;
  }
  return clips > 0 ? sum / clips : null;
}

/** Throws when the summary has another shape, so the caller keeps the last good figures. */
export function buildHeadline(summary, names = {}) {
  if (summary?.schema !== SUMMARY_SCHEMA) {
    throw new Error(`unknown summary schema ${summary?.schema}`);
  }
  const suites = Object.entries(summary.suites);
  const models = Object.entries(summary.models).map(([id, model]) => ({
    id,
    name: model.name ?? names[id] ?? nameFromId(id),
    cloud: model.type === "cloud",
    lastRun: model.lastRun,
  }));

  const best = [];
  for (const language of new Set(suites.map(([, suite]) => suite.language))) {
    if (language === "auto") continue;
    const scope = suites
      .filter(
        ([, suite]) =>
          suite.language === language &&
          suite.tier === "core" &&
          suite.category !== "accented-speech",
      )
      .map(([id]) => id);
    const ranked = models
      .map((model) => ({ ...model, wer: pooledWer(summary.cells[model.id], scope) }))
      .filter((model) => model.wer !== null)
      .sort((a, b) => a.wer - b.wer || a.name.localeCompare(b.name));
    const entry = (model) => model ? { id: model.id, name: model.name, wer: model.wer } : null;
    const local = entry(ranked.find((model) => !model.cloud));
    const cloud = entry(ranked.find((model) => model.cloud));
    if (local || cloud) best.push({ language, local, cloud });
  }
  if (!best.length) throw new Error("no complete results");
  best.sort(
    (a, b) =>
      languageRank(a.language) - languageRank(b.language) ||
      a.language.localeCompare(b.language),
  );

  return {
    models: models.length,
    clips: suites.reduce((sum, [, suite]) => sum + suite.clips, 0),
    latestRun: models.map((model) => model.lastRun).filter(Boolean).sort().pop(),
    best,
  };
}
