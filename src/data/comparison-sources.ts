/**
 * Every source of the comparison pages, with the day it was last read.
 *
 * Upkeep: open the URL, compare it with the claims and prices that use the
 * source in `comparisons.ts`, correct them, then set `checked` to today. The
 * date a page shows is the oldest date among the sources it uses.
 * `npm run check:sources` lists sources older than 60 days and dead links.
 *
 * Claims about another product rest on pages of its own vendor only.
 */
export type ProductId = "wispr-flow" | "superwhisper" | "macwhisper" | "typewhisper";

export interface ComparisonSource {
  product: ProductId;
  /** Title of the vendor's page in its own language; our pages have one per locale. */
  title: string | { en: string; de: string };
  /** Absolute URL, or a path of this site for TypeWhisper (localized). */
  url: string;
  /** ISO date of the last check. */
  checked: string;
}

const firstCheck = "2026-12-31";

function source(product: ProductId, title: ComparisonSource["title"], url: string, checked = firstCheck): ComparisonSource {
  return { product, title, url, checked };
}

export const comparisonSources = {
  // Wispr Flow
  wisprPricing: source("wispr-flow", "Pricing", "https://wisprflow.ai/pricing"),
  wisprPlans: source("wispr-flow", "Flow plans and what's included", "https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included"),
  wisprFreeLimit: source("wispr-flow", "Free tier weekly dictation limit", "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment"),
  wisprDataControls: source("wispr-flow", "Data Controls", "https://wisprflow.ai/data-controls"),
  wisprEnterprisePrivacy: source("wispr-flow", "Enterprise Privacy", "https://wisprflow.ai/enterprise-privacy"),
  wisprSecurity: source("wispr-flow", "Security and privacy overview", "https://docs.wisprflow.ai/articles/3467817258-security-and-compliance-faq"),
  wisprStorage: source("wispr-flow", "Manage data sharing, cloud storage and local history", "https://docs.wisprflow.ai/articles/9609615338-private-cloud-sync-and-data-sharing-preferences-in-wispr-flow"),
  wisprDevices: source("wispr-flow", "Supported devices and system requirements", "https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements"),
  wisprUpload: source("wispr-flow", "Can I upload audio files to Wispr Flow for transcription?", "https://docs.wisprflow.ai/articles/7689167034-can-i-upload-audio-files-to-wispr-flow-for-transcription"),
  wisprNotetaker: source("wispr-flow", "Notetaker: privacy and security overview", "https://docs.wisprflow.ai/articles/4497184932-notetaker-privacy-and-security-overview"),
  wisprHome: source("wispr-flow", "Wispr Flow", "https://wisprflow.ai/"),

  // Superwhisper
  superSafe: source("superwhisper", "Is Superwhisper safe?", "https://superwhisper.com/is-superwhisper-safe"),
  superPrivacy: source("superwhisper", "Privacy Policy", "https://superwhisper.com/privacy"),
  superPlans: source("superwhisper", "Plans & Pricing", "https://superwhisper.com/docs/billing/plans"),
  superSensitive: source("superwhisper", "Sensitive Data Best Practices", "https://superwhisper.com/docs/security/sensitive-data"),
  superModels: source("superwhisper", "AI models in Superwhisper", "https://superwhisper.com/models"),
  superLinux: source("superwhisper", "Superwhisper for Linux", "https://superwhisper.com/linux"),
  superIos: source("superwhisper", "Superwhisper on iOS", "https://superwhisper.com/docs/get-started/ios"),
  superMeetings: source("superwhisper", "Private and offline meetings", "https://superwhisper.com/docs/meetings/offline"),
  superEnterprise: source("superwhisper", "Superwhisper for Enterprise", "https://superwhisper.com/for-enterprise"),
  superConfiguration: source("superwhisper", "Configuration & Models", "https://superwhisper.com/docs/enterprise/configuration"),

  // MacWhisper
  macwHome: source("macwhisper", "MacWhisper", "https://www.macwhisper.com/"),
  macwGumroad: source("macwhisper", "MacWhisper on Gumroad", "https://goodsnooze.gumroad.com/l/macwhisper"),
  macwVersions: source("macwhisper", "MacWhisper & Whisper Transcription Difference", "https://docs.macwhisper.com/article/40-macwhisper-whisper-transcription-difference"),
  macwDictation: source("macwhisper", "How to use the Dictation feature", "https://docs.macwhisper.com/article/14-how-to-use-the-dictation-feature"),
  macwIos: source("macwhisper", "MacWhisper for iOS", "https://docs.macwhisper.com/article/33-macwhisper-for-ios"),
  macwMeetings: source("macwhisper", "Automatic Meetings Recordings with MacWhisper", "https://docs.macwhisper.com/article/30-record-meetings"),
  macwMdm: source("macwhisper", "Deploying MacWhisper with MDM", "https://docs.macwhisper.com/article/27-deploying-macwhisper-with-mdm"),
  macwLicense: source("macwhisper", "\"Your license is disabled\" error when activating", "https://docs.macwhisper.com/article/39-licensing"),

  // TypeWhisper
  twPrivacy: source("typewhisper", { en: "Privacy", de: "Datenschutz" }, "/privacy"),
  twPricing: source("typewhisper", { en: "Pricing", de: "Preise" }, "/pricing"),
  twBusiness: source("typewhisper", { en: "Business", de: "Business" }, "/business"),
  twHome: source("typewhisper", { en: "Start page, questions and answers", de: "Startseite, Fragen und Antworten" }, "/"),
  twMacFeatures: source("typewhisper", { en: "Mac documentation: features", de: "Mac-Dokumentation: Funktionen" }, "/docs/mac/features"),
  twMacFiles: source("typewhisper", { en: "Mac documentation: file transcription", de: "Mac-Dokumentation: Datei-Transkription" }, "/docs/mac/file-transcription"),
  twWinFeatures: source("typewhisper", { en: "Windows documentation: features", de: "Windows-Dokumentation: Funktionen" }, "/docs/windows/features"),
  twWinFiles: source("typewhisper", { en: "Windows documentation: file transcription", de: "Windows-Dokumentation: Datei-Transkription" }, "/docs/windows/file-transcription"),
  twIosFiles: source("typewhisper", { en: "iPhone and iPad documentation: files", de: "Dokumentation für iPhone und iPad: Dateien" }, "/docs/ios/files-history-and-inbox"),
  twIosPrivacy: source("typewhisper", { en: "iPhone and iPad documentation: privacy", de: "Dokumentation für iPhone und iPad: Datenschutz" }, "/docs/ios/privacy-and-premium"),
  twAndroidEngines: source("typewhisper", { en: "Android documentation: engines", de: "Android-Dokumentation: Engines" }, "/docs/android/engines-and-models"),
  twAndroidFiles: source("typewhisper", { en: "Android documentation: files", de: "Android-Dokumentation: Dateien" }, "/docs/android/files-and-history"),
  twGithub: source("typewhisper", { en: "TypeWhisper on GitHub", de: "TypeWhisper auf GitHub" }, "https://github.com/TypeWhisper"),
} satisfies Record<string, ComparisonSource>;

export type SourceId = keyof typeof comparisonSources;
