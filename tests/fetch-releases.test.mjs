import test from "node:test";
import assert from "node:assert/strict";
import {
  buildRepoReleaseData,
  fetchIosAppStoreVersion,
  fetchReleaseData,
  IOS_BUNDLE_ID,
  IOS_LOOKUP_URL,
  findPlatformsWithoutVersion,
  preservePreviousReleaseData,
} from "../scripts/fetch-releases-lib.mjs";

function createRelease({
  id,
  tag,
  publishedAt,
  assets = [],
  body = null,
  name = tag,
}) {
  return {
    id,
    tag_name: tag,
    name,
    body,
    published_at: publishedAt,
    html_url: `https://example.com/releases/tag/${tag}`,
    assets,
  };
}

function createJsonResponse(body, init = {}) {
  const status = init.status ?? 200;
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: init.statusText ?? "OK",
    async json() {
      return body;
    },
  };
}

function createPaginatedFetch(responsesByPage) {
  const seenPages = [];

  const fetchFn = async (input) => {
    const url = new URL(String(input));
    const page = Number(url.searchParams.get("page") ?? "1");
    seenPages.push(page);
    return createJsonResponse(responsesByPage[page] ?? []);
  };

  return { fetchFn, seenPages };
}

const silentLogger = { warn() {} };

test("fetchReleaseData paginates past plugin-heavy first pages and restores direct stable downloads", async () => {
  const pluginHeavyPage = Array.from({ length: 100 }, (_, index) =>
    createRelease({
      id: index + 1,
      tag: `plugin-sample-v1.0.${index}`,
      publishedAt: `2026-04-24T12:${String(index % 60).padStart(2, "0")}:00Z`,
      assets: [
        {
          name: `Plugin-${index}.zip`,
          browser_download_url: `https://example.com/plugin-${index}.zip`,
        },
      ],
    }),
  );

  const stableOnPageTwo = createRelease({
    id: 500,
    tag: "v1.2.2",
    publishedAt: "2026-04-14T23:51:26Z",
    assets: [
      {
        name: "TypeWhisper-v1.2.2.dmg",
        browser_download_url: "https://example.com/TypeWhisper-v1.2.2.dmg",
      },
    ],
  });

  const prereleaseOnPageTwo = createRelease({
    id: 501,
    tag: "v1.3.0-rc5",
    publishedAt: "2026-04-24T12:34:27Z",
    assets: [
      {
        name: "TypeWhisper-v1.3.0-rc5.dmg",
        browser_download_url: "https://example.com/TypeWhisper-v1.3.0-rc5.dmg",
      },
    ],
  });

  const { fetchFn, seenPages } = createPaginatedFetch({
    1: pluginHeavyPage,
    2: [prereleaseOnPageTwo, stableOnPageTwo],
  });

  const { releases, downloads } = await fetchReleaseData({
    repos: [
      {
        apiUrl: "https://api.github.com/repos/example/typewhisper-mac/releases",
        platform: "mac",
        fallbackUrl: "https://example.com/typewhisper-mac/releases",
        pickAsset: (assets) => assets.find((asset) => asset.name.endsWith(".dmg")),
      },
    ],
    fetchFn,
    headers: { Accept: "application/json" },
    logger: silentLogger,
  });

  assert.deepEqual(seenPages, [1, 2]);
  assert.equal(downloads.mac.url, "https://example.com/TypeWhisper-v1.2.2.dmg");
  assert.equal(downloads.mac.version, "v1.2.2");
  assert.equal(downloads.mac.filename, "TypeWhisper-v1.2.2.dmg");
  assert.ok(releases.some((release) => release.tag_name === "v1.2.2"));
  assert.ok(releases.some((release) => release.tag_name === "v1.3.0-rc5"));
  assert.equal(
    releases.some((release) => release.tag_name.startsWith("plugin-")),
    false,
  );
});

test("buildRepoReleaseData leaves model file releases out of the app releases", () => {
  const { releases, download } = buildRepoReleaseData(
    [
      createRelease({
        id: 3,
        tag: "v1.1.0-daily.20261002.65",
        publishedAt: "2026-10-02T10:28:38Z",
      }),
      createRelease({
        id: 2,
        tag: "model-parakeet-ultra-int8-v1",
        name: "Parakeet Ultra 0.6B model files (int8)",
        publishedAt: "2026-10-01T21:53:25Z",
      }),
      createRelease({
        id: 1,
        tag: "v1.0.9",
        publishedAt: "2026-07-15T10:00:00Z",
        assets: [
          {
            name: "TypeWhisper-win-x64-Setup.exe",
            browser_download_url: "https://example.com/Setup.exe",
          },
        ],
      }),
    ],
    {
      platform: "windows",
      fallbackUrl: "https://example.com/typewhisper-win/releases",
      pickAsset: (assets) => assets.find((asset) => asset.name.endsWith(".exe")),
    },
    silentLogger,
  );

  assert.deepEqual(
    releases.map((release) => release.tag_name),
    ["v1.1.0-daily.20261002.65", "v1.0.9"],
  );
  assert.equal(download.version, "v1.0.9");
});

test("fetchReleaseData falls back when no stable release contains the expected asset", async () => {
  const { fetchFn } = createPaginatedFetch({
    1: [
      createRelease({
        id: 42,
        tag: "v1.2.2",
        publishedAt: "2026-04-14T23:51:26Z",
        assets: [
          {
            name: "TypeWhisper-v1.2.2.zip",
            browser_download_url: "https://example.com/TypeWhisper-v1.2.2.zip",
          },
        ],
      }),
    ],
  });

  const { downloads } = await fetchReleaseData({
    repos: [
      {
        apiUrl: "https://api.github.com/repos/example/typewhisper-mac/releases",
        platform: "mac",
        fallbackUrl: "https://example.com/typewhisper-mac/releases",
        pickAsset: (assets) => assets.find((asset) => asset.name.endsWith(".dmg")),
      },
    ],
    fetchFn,
    headers: { Accept: "application/json" },
    logger: silentLogger,
  });

  assert.deepEqual(downloads.mac, {
    url: "https://example.com/typewhisper-mac/releases",
    version: null,
    filename: null,
  });
});

test("preservePreviousReleaseData keeps cached platform data after a failed fetch", () => {
  const current = {
    releases: [],
    downloads: {
      mac: {
        url: "https://example.com/typewhisper-mac/releases",
        version: null,
        filename: null,
      },
    },
  };
  const previous = {
    releases: [
      {
        id: 500,
        tag_name: "v1.2.2",
        name: "v1.2.2",
        body: null,
        published_at: "2026-04-14T23:51:26Z",
        html_url: "https://example.com/releases/tag/v1.2.2",
        platform: "mac",
      },
    ],
    downloads: {
      mac: {
        url: "https://example.com/TypeWhisper-v1.2.2.dmg",
        version: "v1.2.2",
        filename: "TypeWhisper-v1.2.2.dmg",
      },
    },
  };

  const { releases, downloads } = preservePreviousReleaseData(
    current,
    previous,
    {
      repos: [
        {
          platform: "mac",
        },
      ],
      logger: silentLogger,
    },
  );

  assert.equal(downloads.mac.url, "https://example.com/TypeWhisper-v1.2.2.dmg");
  assert.equal(downloads.mac.version, "v1.2.2");
  assert.equal(releases.length, 1);
  assert.equal(releases[0].tag_name, "v1.2.2");
});

test("preservePreviousReleaseData does not hide a successful fetch with no matching stable asset", () => {
  const current = {
    releases: [
      {
        id: 600,
        tag_name: "v1.3.0-rc5",
        name: "v1.3.0-rc5",
        body: null,
        published_at: "2026-04-24T12:34:27Z",
        html_url: "https://example.com/releases/tag/v1.3.0-rc5",
        platform: "mac",
      },
    ],
    downloads: {
      mac: {
        url: "https://example.com/typewhisper-mac/releases",
        version: null,
        filename: null,
      },
    },
  };
  const previous = {
    releases: [],
    downloads: {
      mac: {
        url: "https://example.com/TypeWhisper-v1.2.2.dmg",
        version: "v1.2.2",
        filename: "TypeWhisper-v1.2.2.dmg",
      },
    },
  };

  const { releases, downloads } = preservePreviousReleaseData(
    current,
    previous,
    {
      repos: [
        {
          platform: "mac",
        },
      ],
      logger: silentLogger,
    },
  );

  assert.equal(downloads.mac.url, "https://example.com/typewhisper-mac/releases");
  assert.equal(downloads.mac.version, null);
  assert.equal(releases.length, 1);
  assert.equal(releases[0].tag_name, "v1.3.0-rc5");
});

test("findPlatformsWithoutVersion names every platform without a stable version", () => {
  assert.deepEqual(
    findPlatformsWithoutVersion({
      mac: { url: "https://example.com/mac.dmg", version: "v1.6.1" },
      windows: { url: "https://example.com/win.exe", version: "v1.0.9" },
    }),
    [],
  );
  assert.deepEqual(
    findPlatformsWithoutVersion({
      mac: { url: "https://example.com/mac.dmg", version: "v1.6.1" },
      windows: { url: "https://example.com/releases", version: null },
    }),
    ["windows"],
  );
  assert.deepEqual(findPlatformsWithoutVersion({}), ["mac", "windows"]);
  assert.deepEqual(findPlatformsWithoutVersion(undefined), ["mac", "windows"]);
});

function lookupFetch(body, { ok = true, status = 200 } = {}) {
  const seen = [];
  const fetchFn = async (input) => {
    seen.push(String(input));
    return { ok, status, json: async () => body };
  };
  return { fetchFn, seen };
}

const quietLogger = { warn() {} };

test("fetchIosAppStoreVersion reads the live App Store version of the iOS app", async () => {
  const { fetchFn, seen } = lookupFetch({
    resultCount: 1,
    results: [
      {
        bundleId: IOS_BUNDLE_ID,
        version: "1.2.0",
        currentVersionReleaseDate: "2026-10-25T09:35:22Z",
      },
    ],
  });

  assert.deepEqual(await fetchIosAppStoreVersion({ fetchFn, logger: quietLogger }), {
    version: "1.2.0",
    releasedAt: "2026-10-25T09:35:22Z",
  });
  assert.equal(seen.length, 1);
  assert.ok(seen[0].startsWith(`${IOS_LOOKUP_URL}&t=`), seen[0]);
});

test("fetchIosAppStoreVersion asks for a new URL on every lookup", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_000 });
  const { fetchFn, seen } = lookupFetch({
    results: [{ bundleId: IOS_BUNDLE_ID, version: "1.2.0" }],
  });

  await fetchIosAppStoreVersion({ fetchFn, logger: quietLogger });
  t.mock.timers.tick(1);
  await fetchIosAppStoreVersion({ fetchFn, logger: quietLogger });

  assert.deepEqual(seen, [`${IOS_LOOKUP_URL}&t=1000`, `${IOS_LOOKUP_URL}&t=1001`]);
});

test("fetchIosAppStoreVersion returns null for failed or unexpected lookups", async () => {
  const cases = [
    lookupFetch({}, { ok: false, status: 503 }),
    lookupFetch({ resultCount: 0, results: [] }),
    lookupFetch({ results: [{ bundleId: "com.example.other", version: "9.9" }] }),
    lookupFetch({ results: [{ bundleId: IOS_BUNDLE_ID, version: "latest" }] }),
  ];
  for (const { fetchFn } of cases) {
    assert.equal(await fetchIosAppStoreVersion({ fetchFn, logger: quietLogger }), null);
  }

  const throwing = async () => {
    throw new Error("offline");
  };
  assert.equal(await fetchIosAppStoreVersion({ fetchFn: throwing, logger: quietLogger }), null);
});

test("fetchIosAppStoreVersion gives up on a stalled lookup", async () => {
  const stalled = (_input, { signal }) =>
    new Promise((_resolve, reject) => {
      signal.addEventListener("abort", () => reject(signal.reason));
    });
  assert.equal(
    await fetchIosAppStoreVersion({ fetchFn: stalled, logger: quietLogger, timeoutMs: 20 }),
    null,
  );
});
