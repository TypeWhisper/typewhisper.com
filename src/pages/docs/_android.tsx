import { ArrowRight } from "lucide-react";
import {
  DocsFigure,
  DocsSection,
  DocsSubheading,
} from "@/components/docs/prose";
import { androidDocSlugs, getAndroidDocPage } from "@/data/android-docs";
import { resolveVersions } from "@/data/versions";
import { localePath, screenshotPath, type Locale } from "@/i18n/index";
import { androidBetaProgram } from "@/lib/android";
import {
  androidVersion,
  getAndroidPlayStoreUrl,
} from "@/lib/platform-download";

const phoneScreenshots = [
  {
    filename: "01-record.png",
    alt: {
      en: "Recording screen of TypeWhisper on Android",
      de: "Aufnahmebildschirm von TypeWhisper auf Android",
    },
  },
  {
    filename: "08-keyboard.png",
    alt: {
      en: "TypeWhisper keyboard in an Android text field",
      de: "TypeWhisper-Tastatur in einem Android-Textfeld",
    },
  },
  {
    filename: "05-email.png",
    alt: {
      en: "Email draft written from a dictation on Android",
      de: "E-Mail-Entwurf aus einem Diktat auf Android",
    },
  },
  {
    filename: "02-inbox.png",
    alt: {
      en: "Inbox with quick dictations in TypeWhisper on Android",
      de: "Inbox mit Schnelldiktaten in TypeWhisper auf Android",
    },
  },
] as const;

// What the Google Play release notes of 1.2 and 1.2.1 name, with the guide
// that explains it.
const newIn12 = [
  {
    en: "Cohere Transcribe 2 on your phone for 14 languages: Transcribe 2 Nano or the more accurate Transcribe 2, offline and with automatic language detection",
    de: "Cohere Transcribe 2 auf dem Handy für 14 Sprachen: Transcribe 2 Nano oder das genauere Transcribe 2, offline und mit automatischer Spracherkennung",
    path: "/docs/android/engines-and-models#section-2",
  },
  {
    en: "Cohere as a cloud provider with Transcribe 2, 2 Nano and 03-2026, with your own API key",
    de: "Cohere als Cloud-Anbieter mit Transcribe 2, 2 Nano und 03-2026, mit deinem eigenen API-Schlüssel",
    path: "/docs/android/engines-and-models#section-7",
  },
  {
    en: "The keyboard corrects typos in English and German and learns where you tap",
    de: "Die Tastatur korrigiert Tippfehler auf Deutsch und Englisch und lernt, wo du tippst",
    path: "/docs/android/dictation-and-keyboard#section-5",
  },
  {
    en: "Emoji key with categories, recent emoji and skin tones",
    de: "Emoji-Taste mit Kategorien, zuletzt benutzten Emojis und Hauttönen",
    path: "/docs/android/dictation-and-keyboard#section-6",
  },
  {
    en: "Keyboard settings: number row, symbols on letter keys, microphone next to the space bar, key sounds and haptics",
    de: "Tastatureinstellungen: Zahlenreihe, Symbole auf Buchstabentasten, Mikrofon neben der Leertaste, Tastentöne und Haptik",
    path: "/docs/android/dictation-and-keyboard#section-7",
  },
  {
    en: "Hold the space bar to move the cursor, or to start a dictation",
    de: "Leertaste halten, um den Cursor zu bewegen oder ein Diktat zu starten",
    path: "/docs/android/dictation-and-keyboard#section-7",
  },
  {
    en: "A quick dictation from the lock screen asks you to unlock first",
    de: "Ein Schnelldiktat vom Sperrbildschirm bittet dich zuerst, das Handy zu entsperren",
    path: "/docs/android/quick-dictation-and-inbox#section-1",
  },
] as const;

// What the Google Play release notes of 1.1, 1.1.3 and 1.1.4 name. Local Only,
// Meeting Notes, Correct last dictation, the Transcribe again page, the
// microphone choice and the accessibility shortcut shipped in 1.1 without a
// line in the release notes.
const newIn11 = [
  {
    en: "Live text while you speak with Soniox, AssemblyAI, Deepgram, ElevenLabs and Mistral",
    de: "Live-Text beim Sprechen mit Soniox, AssemblyAI, Deepgram, ElevenLabs und Mistral",
    path: "/docs/android/engines-and-models#section-7",
  },
  {
    en: "Keyboard: swipe typing, word suggestions, snippets, Quick Fix and three key sizes",
    de: "Tastatur: Wischen zum Tippen, Wortvorschläge, Textbausteine, Schnellkorrektur und drei Tastengrößen",
    path: "/docs/android/dictation-and-keyboard#section-5",
  },
  {
    en: "Ask History and Ask about transcript: questions about all your dictations or a single recording (Premium)",
    de: "Fragen zum Verlauf und Fragen zum Transkript: Fragen zu allen Diktaten oder zu einer einzelnen Aufnahme (Premium)",
    path: "/docs/android/files-and-history#section-7",
  },
  {
    en: "Use your Mac: dictate with its speech models and write with its language models and workflows (Premium)",
    de: "Deinen Mac nutzen: mit seinen Spracherkennungsmodellen diktieren und mit seinen Sprachmodellen und Workflows schreiben (Premium)",
    path: "/docs/android/engines-and-models#section-8",
  },
  {
    en: "Mistral Voxtral as a cloud speech engine",
    de: "Mistral Voxtral als Cloud-Engine",
    path: "/docs/android/engines-and-models#section-7",
  },
  {
    en: "Stop after silence ends a dictation by itself",
    de: "Nach Stille beenden stoppt ein Diktat von selbst",
    path: "/docs/android/engines-and-models#section-5",
  },
  {
    en: "Emoji by name: say “thumbs up emoji”",
    de: "Emoji per Namen: Sag „Daumen hoch Emoji“",
    path: "/docs/android/dictionary-and-snippets#section-7",
  },
  {
    en: "Parakeet Ultra is the default model; phones with the original Parakeet switch on Wi-Fi",
    de: "Parakeet Ultra ist das Standardmodell; Handys mit dem ursprünglichen Parakeet wechseln im WLAN",
    path: "/docs/android/engines-and-models#section-3",
  },
  {
    en: "Local Only keeps audio and text on your phone and your local network",
    de: "Nur lokal lässt Audio und Text auf deinem Handy und in deinem lokalen Netzwerk",
    path: "/docs/android/engines-and-models#section-9",
  },
  {
    en: "Meeting Notes format, and 52 target languages for Translation",
    de: "Format Besprechungsnotizen und 52 Zielsprachen für die Übersetzung",
    path: "/docs/android/profiles-and-writing#section-2",
  },
  {
    en: "Correct last dictation: fix a misheard word and TypeWhisper learns it",
    de: "Letztes Diktat korrigieren: Ein falsch verstandenes Wort ändern, und TypeWhisper lernt es",
    path: "/docs/android/dictation-and-keyboard#section-3",
  },
  {
    en: "Transcribe again with another engine, language or format and compare the versions",
    de: "Neu transkribieren mit anderer Engine, Sprache oder anderem Format und die Versionen vergleichen",
    path: "/docs/android/files-and-history#section-5",
  },
  {
    en: "Choose the microphone: a Bluetooth headset records only when you pick it",
    de: "Mikrofon wählen: Ein Bluetooth-Headset nimmt nur auf, wenn du es auswählst",
    path: "/docs/android/dictation-and-keyboard#section-1",
  },
  {
    en: "Dictate from Android's accessibility shortcut",
    de: "Über den Kurzbefehl für Bedienungshilfen von Android diktieren",
    path: "/docs/android/quick-dictation-and-inbox#section-5",
  },
  {
    en: "Premium stays active when the sign-in to your TypeWhisper account has run out; only signing out ends it",
    de: "Premium bleibt aktiv, wenn die Anmeldung bei deinem TypeWhisper-Konto abgelaufen ist; erst das Abmelden beendet es",
    path: "/docs/android/privacy-and-premium#section-6",
  },
  {
    en: "The app is also available in Spanish, French and Italian",
    de: "Die App gibt es jetzt auch auf Spanisch, Französisch und Italienisch",
    path: "/docs/android/installation#section-1",
  },
] as const;

/** The product video (studio render with voice-over), as on the homepage. */
interface PreviewVideo {
  src: string;
  poster: string;
  captions: string;
}

const previewVideos: Record<Locale, PreviewVideo> = {
  en: {
    src: "/android-overview-en.mp4",
    poster: "/landing/android-overview-poster-en.jpg",
    captions: "/android-overview-en.vtt",
  },
  de: {
    src: "/android-overview-de.mp4",
    poster: "/landing/android-overview-poster-de.jpg",
    captions: "/android-overview-de.vtt",
  },
};

export function androidOverviewHead(locale: Locale) {
  const isDe = locale === "de";
  return {
    heading: "Android",
    badge: resolveVersions(
      isDe
        ? "Version {androidSeries} stabil"
        : "Version {androidSeries} stable",
    ),
    lede: isDe
      ? "Private Spracherkennung für Android mit lokalen Engines, eigener Tastatur, Diktier-Bubble für andere Apps, Profilen, Schnelldiktat, Dateien, Wörterbuch und Textbausteinen."
      : "Private speech-to-text for Android with on-device engines, its own keyboard, a dictation bubble for other apps, profiles, quick dictation, files, dictionary, and snippets.",
    download: isDe ? "Bei Google Play laden" : "Get it on Google Play",
  };
}

export default function DocsAndroid({ locale = "en" }: { locale?: Locale }) {
  const isDe = locale === "de";
  const playStoreUrl = getAndroidPlayStoreUrl(locale);
  const preview = previewVideos[locale];
  const previewLabel = isDe ? "Die App im Video" : "The app in a video";

  return (
    <>
      <DocsSection
        id="preview"
        label={previewLabel}
        title={
          isDe
            ? "Sprechen statt tippen, in jeder App."
            : "Speak instead of typing, in any app."
        }
      >
        <div>
          <div>
            <p>
              {isDe
                ? "TypeWhisper nimmt in der App, über die eigene Tastatur, über die Diktier-Bubble neben deiner gewohnten Tastatur oder per Schnelldiktat auf. Mit einer lokalen Engine bleibt die Aufnahme auf dem Gerät."
                : "TypeWhisper records in the app, through its own keyboard, through the dictation bubble next to the keyboard you already use, or as a quick dictation. With an on-device engine the recording stays on the device."}
            </p>
            <dl className="docs-facts">
              <div>
                <dt>{isDe ? "Handy / Tablet" : "Phone / tablet"}</dt>
                <dd>Android 10+</dd>
              </div>
              <div>
                <dt>{isDe ? "Lokaler Core" : "Local core"}</dt>
                <dd>{isDe ? "Ohne Konto" : "No account"}</dd>
              </div>
              <div>
                <dt>{isDe ? "Bezugsquelle" : "Available on"}</dt>
                <dd>Google Play</dd>
              </div>
            </dl>
          </div>
          {/* Landscape video: full width under the facts, not beside them. */}
          <figure className="docs-figure docs-figure--video docs-figure--video-wide">
            <video
              playsInline
              controls
              preload="metadata"
              poster={preview.poster}
              aria-label={previewLabel}
            >
              <source src={preview.src} type="video/mp4" />
              <track
                kind="captions"
                src={preview.captions}
                srcLang={locale}
                label={isDe ? "Deutsch" : "English"}
              />
              {isDe
                ? "Dein Browser unterstützt das Video-Tag nicht."
                : "Your browser does not support the video tag."}
            </video>
          </figure>
        </div>
      </DocsSection>

      <DocsSection
        headingId="android-guide-title"
        label={
          isDe ? "Nicht nur eine Featureliste" : "More than a feature list"
        }
        title={
          isDe
            ? "Die vollständige Android-Anleitung."
            : "The complete Android guide."
        }
      >
        <p>
          {isDe
            ? "Beginne bei Installation und Einrichtung oder springe direkt zu dem Ablauf, den du einrichten oder reparieren möchtest."
            : "Start with installation and setup, or jump straight to the workflow you want to set up or fix."}
        </p>
        <ul className="docs-index">
          {androidDocSlugs.map((slug) => {
            const page = getAndroidDocPage(locale, slug);
            return (
              <li key={slug}>
                <a
                  href={localePath(locale, `/docs/android/${slug}`)}
                  className="docs-index__link"
                >
                  <span className="docs-index__name">{page.title}</span>
                  <span className="docs-index__text">
                    {resolveVersions(page.description)}
                  </span>
                  <ArrowRight aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </DocsSection>

      <DocsSection
        headingId="android-screens-title"
        title={isDe ? "So sieht die App aus." : "What the app looks like."}
      >
        <p>
          {isDe
            ? "Die Bilder stammen aus dem aktuellen Google-Play-Eintrag und zeigen Aufnahme, Tastatur, einen E-Mail-Entwurf und die Inbox."
            : "These images come from the current Google Play listing and show recording, the keyboard, an email draft, and the Inbox."}
        </p>
        <div className="docs-figures">
          {phoneScreenshots.map((screenshot) => (
            <DocsFigure
              key={screenshot.filename}
              kind="phone"
              src={screenshotPath(
                locale,
                `/screenshots/android/${screenshot.filename}`,
              )}
              alt={screenshot.alt[locale]}
            />
          ))}
        </div>
      </DocsSection>

      <DocsSection
        id="release-status"
        title={
          isDe ? "Aktueller Veröffentlichungsstatus" : "Current release status"
        }
      >
        <p>
          {resolveVersions(
            isDe
              ? "Version {androidVersion} ist als stabiles Release für Handys und Tablets mit Android 10 oder neuer bei Google Play verfügbar."
              : "Version {androidVersion} is available as a stable release for phones and tablets with Android 10 or later on Google Play.",
          )}
        </p>
        <a
          href={playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-download-social-trigger
          data-download-platform="android"
          data-download-target="android_play_store"
          data-download-version={androidVersion}
          data-tracking-placement="docs"
          className="site-link"
        >
          {isDe ? "Google Play öffnen" : "Open Google Play"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
        <p>
          {isDe
            ? "Neue Versionen gibt es vorab im Betaprogramm. Melde dich auf der Testseite von Google Play als Tester an; Updates kommen dann wie gewohnt über Google Play."
            : "New versions arrive early in the beta program. Join on the Google Play testing page; updates then arrive through Google Play as usual."}{" "}
          <a
            href={androidBetaProgram.optInUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {isDe ? "Am Betaprogramm teilnehmen" : "Join the beta program"}
          </a>
          .
        </p>

        <DocsSubheading id="new-in-1-2">
          {isDe ? "Neu in 1.2" : "What's new in 1.2"}
        </DocsSubheading>
        <ul>
          {newIn12.map((entry) => (
            <li key={entry.en}>
              <a href={localePath(locale, entry.path)}>{entry[locale]}</a>
            </li>
          ))}
        </ul>

        <DocsSubheading id="new-in-1-1">
          {isDe ? "Neu in 1.1" : "What's new in 1.1"}
        </DocsSubheading>
        <ul>
          {newIn11.map((entry) => (
            <li key={entry.en}>
              <a href={localePath(locale, entry.path)}>{entry[locale]}</a>
            </li>
          ))}
        </ul>
      </DocsSection>

      <DocsSection
        id="support"
        title={isDe ? "Direkter Support" : "Direct support"}
      >
        <p>
          {isDe
            ? "In der App findest du unter Einstellungen → Feedback senden einen direkten Weg zu uns. Für Fragen zur Android-Version schreib an "
            : "In the app, Settings → Send feedback reaches us directly. For questions about the Android edition, email "}
          <a href="mailto:hello@typewhisper.com">hello@typewhisper.com</a>.
        </p>
      </DocsSection>
    </>
  );
}
