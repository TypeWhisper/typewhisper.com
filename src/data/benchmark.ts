import data from "./benchmark.json";

/** Key figures of the benchmark, written by scripts/fetch-benchmark.mjs before dev and build. */
export interface BestModel {
  /** Model id in links to the benchmark, `<provider>:<model>`. */
  id: string;
  name: string;
  /** Word error rate, 0 to 1. */
  wer: number;
}

interface BenchmarkFigures {
  models: number;
  clips: number;
  latestRun: string;
  best: { language: string; local: BestModel | null; cloud: BestModel | null }[];
}

const figures = data as BenchmarkFigures;

/**
 * Where the benchmark's code and data live. The page loads both from there, so this site holds no copy.
 * PUBLIC_BENCHMARK_URL points a local build at another copy.
 */
export const benchmarkUrl: string =
  import.meta.env.PUBLIC_BENCHMARK_URL ?? "https://typewhisper.github.io/typewhisper-benchmark/";
export const modelCount = figures.models;
export const clipCount = figures.clips;
export const latestRun = figures.latestRun;
export const bestByLanguage = figures.best;
export const languageCount = figures.best.length;
