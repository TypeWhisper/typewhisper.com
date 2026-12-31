/** Days after which a source of the comparison pages should be read again. */
export const maxAgeDays = 60;

/** The address to open; paths of this website are checked in English. */
export function sourceUrl(url, site = "https://www.typewhisper.com") {
  if (!url.startsWith("/")) return url;
  return `${site}/en${url === "/" ? "/" : `${url.replace(/\/$/, "")}/`}`;
}

export function ageInDays(checked, today = new Date()) {
  return Math.floor((today.getTime() - Date.parse(`${checked}T00:00:00Z`)) / 86_400_000);
}

/** Ids of the sources that were last read more than `limit` days ago. */
export function outdatedSources(sources, today = new Date(), limit = maxAgeDays) {
  return Object.entries(sources)
    .filter(([, source]) => ageInDays(source.checked, today) > limit)
    .map(([id]) => id);
}

/**
 * `dead`: the page is gone. `unclear`: the site refused the request or did not
 * answer, which says nothing about the page itself.
 */
export function linkState(status) {
  if (status >= 200 && status < 300) return "ok";
  return status === 404 || status === 410 ? "dead" : "unclear";
}

/** Where a request ended up, if that is another page than the one we cite. */
export function movedTo(requested, final) {
  const page = (url) => {
    const { hostname, pathname } = new URL(url);
    return hostname.replace(/^www\./, "") + pathname.replace(/\/$/, "");
  };
  return page(requested) === page(final) ? null : final;
}
