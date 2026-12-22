import type { Locale } from "@/i18n/index";

/**
 * SwipeCoach is not in the App Store yet: the pages then show "Coming soon"
 * instead of a link. Going live is a one-line change here.
 */
export const swipeCoach = {
  appStoreId: "6850639294",
  appStoreAvailable: false,
};

/** App Store page of SwipeCoach, or `null` while the app is not live. */
export function getSwipeCoachAppStoreUrl(locale: Locale): string | null {
  if (!swipeCoach.appStoreAvailable) return null;
  const storefront = locale === "de" ? "de" : "us";
  return `https://apps.apple.com/${storefront}/app/id${swipeCoach.appStoreId}`;
}
