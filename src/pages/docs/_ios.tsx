import { ArrowRight } from "lucide-react";
import {
  DocsCallout,
  DocsFigure,
  DocsSection,
  DocsSubheading,
} from "@/components/docs/prose";
import { StudioVideo } from "@/components/ui/studio-video";
import { getIosDocPage, iosDocSlugs } from "@/data/ios-docs";
import { resolveVersions } from "@/data/versions";
import { localePath, screenshotPath, type Locale } from "@/i18n/index";
import { getIosAppStoreUrl, iosVersion } from "@/lib/platform-download";

const phoneScreenshots = [
  {
    filename: "01-recording.png",
    alt: {
      en: "TypeWhisper recording with live transcription on iPhone",
      de: "TypeWhisper-Aufnahme mit Live-Transkription auf dem iPhone",
    },
  },
  {
    filename: "03-keyboard.png",
    alt: {
      en: "Dictating with the TypeWhisper keyboard in an iPhone text field",
      de: "Diktat mit der TypeWhisper-Tastatur in einem iPhone-Textfeld",
    },
    caption: {
      en: "The keyboard during a dictation with Type as You Speak, which is part of Premium. Without Premium, the text appears when you stop.",
      de: "Die Tastatur während eines Diktats mit „Beim Sprechen schreiben“, das zu Premium gehört. Ohne Premium erscheint der Text, wenn du stoppst.",
    },
  },
  {
    filename: "04-history.png",
    alt: {
      en: "TypeWhisper History on iPhone",
      de: "TypeWhisper-Verlauf auf dem iPhone",
    },
  },
  {
    filename: "05-profiles.png",
    alt: {
      en: "The formats under Smart Formatting on iPhone",
      de: "Die Formate unter „Intelligente Formatierung“ auf dem iPhone",
    },
  },
] as const;

const watchScreenshots = [
  {
    filename: "01-ready.png",
    alt: {
      en: "TypeWhisper ready to record on Apple Watch",
      de: "TypeWhisper aufnahmebereit auf der Apple Watch",
    },
  },
  {
    filename: "02-recording.png",
    alt: {
      en: "TypeWhisper recording in progress on Apple Watch",
      de: "Laufende TypeWhisper-Aufnahme auf der Apple Watch",
    },
  },
  {
    filename: "03-recent.png",
    alt: {
      en: "Recent TypeWhisper recordings on Apple Watch",
      de: "Letzte TypeWhisper-Aufnahmen auf der Apple Watch",
    },
  },
] as const;

// What the App Store release notes of 1.4 name, with the guide that explains it.
const newIn14 = [
  {
    en: "The keyboard records your dictation by itself, now also without Premium. TypeWhisper stays closed, and Transcribe 2 Nano gets its own copy for the keyboard automatically",
    de: "Die Tastatur nimmt dein Diktat selbst auf, jetzt auch ohne Premium. TypeWhisper bleibt geschlossen, und Transcribe 2 Nano bekommt automatisch eine eigene Kopie für die Tastatur",
    path: "/docs/ios/dictation-and-keyboard#section-4",
  },
  {
    en: "Type as You Speak has a new view: the waveform shows every syllable, and a tap on it stops. Delete takes back marks, line breaks, and emoji without ending the dictation (Premium)",
    de: "„Beim Sprechen schreiben“ hat eine neue Ansicht: Die Wellenform zeigt jede Silbe, ein Tipp darauf stoppt. Die Löschtaste nimmt Satzzeichen, Zeilenumbrüche und Emoji zurück, ohne das Diktat zu beenden (Premium)",
    path: "/docs/ios/dictation-and-keyboard#section-4",
  },
  {
    en: "The faster Metal engine for Transcribe 2 Nano in the keyboard (Premium)",
    de: "Die schnellere Metal-Engine für Transcribe 2 Nano in der Tastatur (Premium)",
    path: "/docs/ios/dictation-and-keyboard#section-4",
  },
  {
    en: "Hold a format in the keyboard and choose Always Use to apply it to every dictation",
    de: "Halte ein Format in der Tastatur gedrückt und wähle „Immer verwenden“, damit es für jedes Diktat gilt",
    path: "/docs/ios/dictation-and-keyboard#section-6",
  },
  {
    en: "Search for emoji, slide up or down on the space bar to move the cursor by lines, and double-tap a misspelled word for corrections",
    de: "Emoji suchen, auf der Leertaste nach oben oder unten wischen, um den Cursor zeilenweise zu bewegen, und doppelt auf ein falsch geschriebenes Wort tippen, um Korrekturen zu sehen",
    path: "/docs/ios/dictation-and-keyboard#section-8",
  },
  {
    en: "Bottom Row under Settings > Keyboard > Appearance moves the lowest keys on iPhone closer to the edge",
    de: "„Untere Reihe“ unter Einstellungen > Tastatur > Darstellung rückt die untersten Tasten auf dem iPhone näher an den Rand",
    path: "/docs/ios/dictation-and-keyboard#section-8",
  },
  {
    en: "A new Record page with labeled buttons. Format, speech recognition, and your latest recording are below them",
    de: "Eine neue Aufnahme-Seite mit beschrifteten Tasten. Darunter stehen Format, Spracherkennung und deine letzte Aufnahme",
    path: "/docs/ios/dictation-and-keyboard#section-1",
  },
  {
    en: "Recordings in the app are saved while they run. If the app ends or storage runs out, what was saved is kept",
    de: "Aufnahmen in der App werden gesichert, während sie laufen. Wird die App beendet oder ist der Speicher voll, bleibt das Gesicherte erhalten",
    path: "/docs/ios/dictation-and-keyboard#section-1",
  },
  {
    en: "Long recordings without a fixed time limit for models on your device, hints about storage and battery, and a notice when a call interrupts",
    de: "Lange Aufnahmen ohne feste Zeitgrenze für Modelle auf deinem Gerät, Hinweise zu Speicher und Akku und eine Anzeige, wenn ein Anruf unterbricht",
    path: "/docs/ios/dictation-and-keyboard#section-1",
  },
  {
    en: "Your words on the Record page while you speak, now also with Parakeet, Transcribe 2, and WhisperKit (Premium)",
    de: "Deine Wörter auf der Aufnahme-Seite schon beim Sprechen, jetzt auch mit Parakeet, Transcribe 2 und WhisperKit (Premium)",
    path: "/docs/ios/profiles-and-processing#section-1",
  },
  {
    en: "Sync checks once for older entries that are missing on your other devices, asks before it uploads with a different Apple Account, and shows its progress when it takes longer (Premium)",
    de: "Der Sync prüft einmal, ob ältere Einträge auf deinen anderen Geräten fehlen, fragt bei einem anderen Apple Account vor dem Hochladen und zeigt den Fortschritt, wenn er länger dauert (Premium)",
    path: "/docs/ios/privacy-and-premium#section-4",
  },
  {
    en: "Settings grouped by topic, with a card at the top that tells you whether everything is ready",
    de: "Einstellungen nach Themen geordnet, mit einer Karte oben, die zeigt, ob alles bereit ist",
    path: "/docs/ios/installation#section-4",
  },
  {
    en: "Setup in four steps",
    de: "Einrichtung in vier Schritten",
    path: "/docs/ios/installation#section-2",
  },
  {
    en: "A model on your iPhone or iPad takes over when your paired Mac is not reachable",
    de: "Ein Modell auf deinem iPhone oder iPad springt ein, wenn dein gekoppelter Mac nicht erreichbar ist",
    path: "/docs/ios/profiles-and-processing#section-6",
  },
  {
    en: "Speechify Homer 1 as a cloud service for English, and live transcription with your own servers over /v1/realtime",
    de: "Speechify Homer 1 als Cloud-Dienst für Englisch und Live-Transkription mit eigenen Servern über /v1/realtime",
    path: "/docs/ios/profiles-and-processing#section-1",
  },
  {
    en: "Whisper Large v3 Turbo needs less memory and downloads once more. Distil Large v3 is no longer offered, and you keep it if you already have it",
    de: "Whisper Large v3 Turbo braucht weniger Speicher und wird einmal neu geladen. Distil Large v3 wird nicht mehr angeboten. Hast du es schon, behältst du es",
    path: "/docs/ios/profiles-and-processing#section-1",
  },
] as const;

// What the App Store release notes of 1.3.2 name, with the guide that explains it.
// Keep Ready for up to 12 hours, dictation after Send, the Delete key, the two
// greeting options and Claude are in 1.3.2 without a line in the release notes.
const newIn132 = [
  {
    en: "Cohere Transcribe 2 Nano is the recommended speech recognition for new installations. It also runs inside the keyboard, so these dictations no longer open the app (with Premium in 1.3.2, free since 1.4)",
    de: "Cohere Transcribe 2 Nano ist die empfohlene Spracherkennung für neue Installationen. Es läuft auch in der Tastatur, sodass diese Diktate die App nicht mehr öffnen (in 1.3.2 mit Premium, seit 1.4 kostenlos)",
    path: "/docs/ios/dictation-and-keyboard#section-4",
  },
  {
    en: "Transcribe 2 Nano writes your Dictionary terms as you saved them, including rare names it hears differently and your email address",
    de: "Transcribe 2 Nano schreibt die Begriffe aus deinem Wörterbuch so, wie du sie gespeichert hast, auch seltene Namen, die es anders hört, und deine E-Mail-Adresse",
    path: "/docs/ios/dictionary-and-snippets#section-1",
  },
  {
    en: "The bottom row has 123, emoji, the space bar, period, and return, and the microphone sits at the top right. Hold the period key for marks such as ? or @",
    de: "In der unteren Reihe liegen 123, Emoji, Leertaste, Punkt und Zeilenumbruch, das Mikrofon sitzt oben rechts. Halte die Punkttaste für Zeichen wie ? oder @",
    path: "/docs/ios/dictation-and-keyboard#section-8",
  },
  {
    en: "Hold the space bar to dictate and lift your finger to insert the text",
    de: "Halte die Leertaste zum Diktieren und heb den Finger, um den Text einzufügen",
    path: "/docs/ios/dictation-and-keyboard#section-3",
  },
  {
    en: "Tools, the button with four squares, opens Quick Fix, Snippets, all formats, and Reply to copied mail. Formats Only in Tools keeps the bar short",
    de: "„Werkzeuge“, die Taste mit den vier Quadraten, öffnet Schnellkorrektur, Textbausteine, alle Formate und „Auf kopierte Mail antworten“. „Formate nur unter Werkzeuge“ hält die Leiste kurz",
    path: "/docs/ios/dictation-and-keyboard#section-6",
  },
  {
    en: "Dictation follows the keyboard language: with two layouts, it uses the language on the space bar",
    de: "Das Diktat folgt der Tastatursprache: Mit zwei Layouts nutzt es die Sprache, die auf der Leertaste steht",
    path: "/docs/ios/dictation-and-keyboard#section-3",
  },
  {
    en: "Keep Ready for Next Dictation lasts up to 12 hours or until you turn it off",
    de: "„Für nächstes Diktat bereit halten“ gilt bis zu 12 Stunden oder bis zum Ausschalten",
    path: "/docs/ios/dictation-and-keyboard#section-5",
  },
  {
    en: "Dictation continues after you tap Send in a messenger, and your next words start a new message (Premium)",
    de: "Das Diktat läuft weiter, wenn du in einem Messenger auf Senden tippst, und deine nächsten Wörter beginnen eine neue Nachricht (Premium)",
    path: "/docs/ios/dictation-and-keyboard#section-4",
  },
  {
    en: "An emoji key with Recently Used and skin tones, and text replacements from iOS Settings that expand while you type",
    de: "Eine Emoji-Taste mit „Zuletzt verwendet“ und Hautfarben, und Textersetzungen aus den iOS-Einstellungen, die beim Tippen eingesetzt werden",
    path: "/docs/ios/dictation-and-keyboard#section-8",
  },
  {
    en: "Swipe and Auto-Correction in Dutch. In Spanish, French, and Italian, missing accents are added and words typed together are split",
    de: "Wischen und Autokorrektur auf Niederländisch. Auf Spanisch, Französisch und Italienisch ergänzt die Tastatur fehlende Akzente und trennt zusammengetippte Wörter",
    path: "/docs/ios/dictation-and-keyboard#section-8",
  },
  {
    en: "Capitals while another finger holds Shift, and a Delete key that acts as soon as your finger lands and removes whole words when you hold it",
    de: "Großbuchstaben, während ein anderer Finger die Umschalttaste hält, und eine Löschtaste, die sofort beim Berühren löscht und beim Halten ganze Wörter entfernt",
    path: "/docs/ios/dictation-and-keyboard#section-8",
  },
  {
    en: "Settings > Keyboard shows whether the keyboard is on and has Full Access, without opening it",
    de: "Einstellungen > Tastatur zeigt, ob die Tastatur eingeschaltet ist und vollen Zugriff hat, ohne sie zu öffnen",
    path: "/docs/ios/dictation-and-keyboard#section-2",
  },
  {
    en: "Remove Comma Between Greeting and Name writes “Hi, Anna” as “Hi Anna”, and Put Greeting and Sign-Off on Their Own Lines lays out a dictation like an email",
    de: "„Komma zwischen Gruß und Namen entfernen“ schreibt „Hallo, Anna“ als „Hallo Anna“, und „Anrede und Grußformel in eigene Zeilen“ gestaltet ein Diktat wie eine E-Mail",
    path: "/docs/ios/profiles-and-processing#section-7",
  },
  {
    en: "Claude as a writing service with your own API key",
    de: "Claude als Schreibdienst mit deinem eigenen API-Schlüssel",
    path: "/docs/ios/profiles-and-processing#section-4",
  },
] as const;

// What the App Store release notes of 1.3.1 name, with the guide that explains it.
// Live Local in the keyboard, the keyboard setup check, the format chips,
// Spoken Punctuation, spoken email addresses, Premium
// without sign-in, Recording Time and full-quality AirPods recording are in
// 1.3.1 without a line in the release notes.
const newIn131 = [
  {
    en: "Type as You Speak: when the keyboard records by itself, your words appear in the text field while you speak (Premium)",
    de: "Beim Sprechen schreiben: Nimmt die Tastatur selbst auf, erscheinen deine Wörter schon beim Sprechen im Textfeld (Premium)",
    path: "/docs/ios/dictation-and-keyboard#section-4",
  },
  {
    en: "Live Local runs inside the keyboard, so these dictations no longer open the app (Premium)",
    de: "„Live lokal“ läuft in der Tastatur, sodass diese Diktate die App nicht mehr öffnen (Premium)",
    path: "/docs/ios/dictation-and-keyboard#section-4",
  },
  {
    en: "A keyboard dictation is kept when the keyboard hides or the screen locks: it continues, or waits in History for you to insert it",
    de: "Ein Diktat in der Tastatur bleibt erhalten, wenn die Tastatur ausgeblendet oder der Bildschirm gesperrt wird: Es läuft weiter oder wartet im Verlauf, bis du es einfügst",
    path: "/docs/ios/dictation-and-keyboard#section-4",
  },
  {
    en: "The keyboard matches the iOS keyboard, with Classic for the earlier grey look, a number row, symbols on the letter keys, and Dutch and Russian layouts",
    de: "Die Tastatur passt zur iOS-Tastatur, mit „Klassisch“ für das bisherige graue Aussehen, einer Zahlenreihe, Symbolen auf den Buchstabentasten und Layouts für Niederländisch und Russisch",
    path: "/docs/ios/dictation-and-keyboard#section-8",
  },
  {
    en: "Typing: Auto-Correction for clear typos, a keyboard that learns where you tap, and Delete that brings back what you typed right after a correction",
    de: "Tippen: Autokorrektur für eindeutige Tippfehler, eine Tastatur, die lernt, wo du tippst, und Löschen, das direkt nach einer Korrektur zurückbringt, was du getippt hast",
    path: "/docs/ios/dictation-and-keyboard#section-8",
  },
  {
    en: "Formats in the keyboard turn on with a tap and off with a second tap, and apply to one dictation",
    de: "Formate in der Tastatur schaltest du mit einem Tippen ein und mit einem zweiten wieder aus, und sie gelten für ein Diktat",
    path: "/docs/ios/dictation-and-keyboard#section-6",
  },
  {
    en: "The keyboard confirms its own setup: Settings > Keyboard shows whether it is waiting, Full Access is off, or the keyboard is ready",
    de: "Die Tastatur bestätigt ihre Einrichtung selbst: Einstellungen > Tastatur zeigt, ob sie noch wartet, der Vollzugriff deaktiviert oder die Tastatur bereit ist",
    path: "/docs/ios/dictation-and-keyboard#section-2",
  },
  {
    en: "Cohere Transcribe 2 and Transcribe 2 Nano on the device: more accurate than the earlier Cohere models, with detection of the spoken language, and Nano also dictates from the keyboard",
    de: "Cohere Transcribe 2 und Transcribe 2 Nano auf dem Gerät: genauer als die früheren Cohere-Modelle, mit Erkennung der gesprochenen Sprache, und mit Nano diktierst du auch über die Tastatur",
    path: "/docs/ios/profiles-and-processing#section-1",
  },
  {
    en: "AssemblyAI, Deepgram, and Cohere in cloud speech recognition, and the Europe region for OpenAI projects with European data residency",
    de: "AssemblyAI, Deepgram und Cohere in der Spracherkennung in der Cloud und die Region „Europa“ für OpenAI-Projekte mit europäischer Datenresidenz",
    path: "/docs/ios/profiles-and-processing#section-1",
  },
  {
    en: "New paragraphs where you pause for two seconds or more, and Share with Timecodes for subtitles as .srt or .vtt",
    de: "Neue Absätze, wo du zwei Sekunden oder länger pausierst, und „Mit Zeitmarken teilen“ für Untertitel als .srt oder .vtt",
    path: "/docs/ios/files-history-and-inbox#section-3",
  },
  {
    en: "Spoken Punctuation as an option, and formats that keep the language you dictate in",
    de: "„Gesprochene Satzzeichen“ als Option und Formate, die bei der Sprache bleiben, in der du diktierst",
    path: "/docs/ios/profiles-and-processing#section-7",
  },
  {
    en: "Names from Contacts in the Dictionary, spoken email addresses written as addresses, and a Dictionary that no longer learns ordinary words or typos",
    de: "„Namen aus Kontakten“ im Wörterbuch, gesprochene E-Mail-Adressen als Adressen geschrieben und ein Wörterbuch, das keine gewöhnlichen Wörter oder Tippfehler mehr lernt",
    path: "/docs/ios/dictionary-and-snippets#section-1",
  },
  {
    en: "Sync with iCloud Keychain brings the API keys of the built-in providers to your other devices",
    de: "„Mit iCloud-Schlüsselbund synchronisieren“ bringt die API-Schlüssel der integrierten Anbieter auf deine anderen Geräte",
    path: "/docs/ios/privacy-and-premium#section-2",
  },
  {
    en: "Buy Premium without signing in. Sign in with Apple is now an optional step to connect your devices",
    de: "Premium ohne Anmeldung kaufen. Die Anmeldung mit Apple ist jetzt ein optionaler Schritt, um deine Geräte zu verbinden",
    path: "/docs/ios/privacy-and-premium#section-5",
  },
  {
    en: "A new setup step explains Dictation, Note, Email, Translation, and Quick Fix and lets you choose which appear above the keys",
    de: "Ein neuer Schritt in der Einrichtung erklärt Diktat, Notiz, E-Mail, Übersetzung und Schnellkorrektur und lässt dich wählen, was über den Tasten erscheint",
    path: "/docs/ios/installation#section-2",
  },
  {
    en: "Recording Time in Statistics, and the time from stop to transcript in History",
    de: "Aufnahmezeit in den Statistiken und die Zeit vom Stoppen bis zum Transkript im Verlauf",
    path: "/docs/ios/installation#section-4",
  },
  {
    en: "Apple Speech transcribes long files in full, keyboard dictation works again after a call or Siri without opening TypeWhisper, Transcribe Again shows the new result first, speaker detection shows its progress on the recording's page, and supported AirPods record in full quality on iOS 26 and later",
    de: "Apple Speech transkribiert lange Dateien vollständig, das Diktieren über die Tastatur funktioniert nach einem Anruf oder Siri wieder, ohne TypeWhisper zu öffnen, „Erneut transkribieren“ zeigt das neue Ergebnis zuerst, die Sprechererkennung zeigt ihren Fortschritt auf der Seite der Aufnahme, und unterstützte AirPods nehmen ab iOS 26 in voller Qualität auf",
  },
] as const;

// What the App Store release notes of 1.3 name, with the guide that explains it.
// Local Only, Siri on a locked iPhone and QR pairing shipped in 1.3 without a
// line in the release notes.
const newIn13 = [
  {
    en: "Ask History: ask about all your recordings, typed or spoken, and get answers with their sources (Premium)",
    de: "Fragen zum Verlauf: Fragen zu all deinen Aufnahmen stellen, getippt oder gesprochen, und Antworten mit ihren Quellen bekommen (Premium)",
    path: "/docs/ios/files-history-and-inbox#section-5",
  },
  {
    en: "Record in the Keyboard: dictate with the TypeWhisper keyboard without switching to the app (with Premium in 1.3, free since 1.4)",
    de: "In der Tastatur aufnehmen: mit der TypeWhisper-Tastatur diktieren, ohne zur App zu wechseln (in 1.3 mit Premium, seit 1.4 kostenlos)",
    path: "/docs/ios/dictation-and-keyboard#section-4",
  },
  {
    en: "Siri answers questions about your recordings and saves them in Ask History (Premium)",
    de: "Siri beantwortet Fragen zu deinen Aufnahmen und speichert sie in „Fragen zum Verlauf“ (Premium)",
    path: "/docs/ios/watch-and-shortcuts#section-5",
  },
  {
    en: "Ask About Transcript with the same layout and questions by voice",
    de: "„Fragen zum Transkript“ mit demselben Layout und Fragen per Sprache",
    path: "/docs/ios/files-history-and-inbox#section-6",
  },
  {
    en: "Transcribe Again: run a saved recording with other speech recognition, another language, or another format, compare, and keep the result you prefer",
    de: "Erneut transkribieren: eine gespeicherte Aufnahme mit einer anderen Spracherkennung, Sprache oder einem anderen Format verarbeiten, vergleichen und das bessere Ergebnis übernehmen",
    path: "/docs/ios/files-history-and-inbox#section-4",
  },
  {
    en: "Fluid Speech Pro by FluidVoice: more accurate English than Fast Local Ultra and faster on long recordings",
    de: "Fluid Speech Pro von FluidVoice: genaueres Englisch als „Schnell und lokal Ultra“ und schneller bei langen Aufnahmen",
    path: "/docs/ios/profiles-and-processing#section-1",
  },
  {
    en: "Emoji by name: say “thumbs up emoji” while dictating, in English and German",
    de: "Emoji per Namen: beim Diktieren „Daumen hoch Emoji“ sagen, auf Deutsch und Englisch",
    path: "/docs/ios/dictionary-and-snippets#section-5",
  },
  {
    en: "Recording starts right away while speech recognition is still loading, and loading shows its current step",
    de: "Die Aufnahme startet sofort, auch wenn die Spracherkennung noch lädt, und das Laden zeigt den aktuellen Schritt",
    path: "/docs/ios/dictation-and-keyboard#section-1",
  },
  {
    en: "The keyboard records as soon as you tap the microphone, even while speech recognition is still loading",
    de: "Die Tastatur nimmt auf, sobald du auf das Mikrofon tippst, auch wenn die Spracherkennung noch lädt",
    path: "/docs/ios/dictation-and-keyboard#section-3",
  },
  {
    en: "Between keyboard dictations, TypeWhisper mutes the microphone and records nothing",
    de: "Zwischen zwei Diktaten mit der Tastatur schaltet TypeWhisper das Mikrofon stumm und nimmt nichts auf",
    path: "/docs/ios/dictation-and-keyboard#section-5",
  },
  {
    en: "Apple Watch: the status symbol pulses while your iPhone receives or transcribes a recording",
    de: "Apple Watch: Das Statussymbol pulsiert, während dein iPhone eine Aufnahme empfängt oder transkribiert",
    path: "/docs/ios/watch-and-shortcuts#section-1",
  },
  {
    en: "Local Only: one switch turns off cloud speech recognition and writing services that send text to a server",
    de: "Nur lokal: Ein Schalter schaltet die Spracherkennung in der Cloud und Schreibdienste aus, die Text an einen Server senden",
    path: "/docs/ios/privacy-and-premium#section-1",
  },
  {
    en: "While your iPhone is locked, Siri and Shortcuts no longer read, copy, or answer questions about your recordings, unless you turn on Allow Siri While Locked",
    de: "Solange dein iPhone gesperrt ist, lesen Siri und Kurzbefehle deine Aufnahmen nicht mehr vor, kopieren sie nicht und beantworten keine Fragen dazu, außer du schaltest „Siri im Sperrzustand erlauben“ ein",
    path: "/docs/ios/watch-and-shortcuts#section-5",
  },
  {
    en: "Pair with your Mac by scanning a QR code (TypeWhisper for Mac 1.9 or later)",
    de: "Mit deinem Mac per QR-Code koppeln (TypeWhisper für Mac ab 1.9)",
    path: "/docs/ios/profiles-and-processing#section-6",
  },
  {
    en: "Faster keyboard dictation with Apple Speech and Parakeet models on iOS 27, no more timeouts with Whisper models, long Apple Watch recordings transcribed in full with Apple Speech, and no more “unk” markers from Parakeet models",
    de: "Schnelleres Diktieren über die Tastatur mit Apple Speech und Parakeet-Modellen unter iOS 27, keine Zeitüberschreitung mehr mit Whisper-Modellen, vollständig transkribierte lange Apple-Watch-Aufnahmen mit Apple Speech und keine „unk“-Platzhalter mehr von Parakeet-Modellen",
  },
] as const;

// What the App Store release notes of 1.2.1 to 1.2.4 name, with the guide that explains it.
const newIn12Updates = [
  {
    en: "Format Text: format pasted or typed text without a recording",
    de: "Text formatieren: eingefügten oder getippten Text ohne Aufnahme formatieren",
    path: "/docs/ios/profiles-and-processing#section-5",
  },
  {
    en: "Tools Only keyboard mode, also next to a hardware keyboard, and a hide-keyboard key on iPad",
    de: "Tastaturmodus „Nur Werkzeuge“, auch neben einer Hardware-Tastatur, und eine Taste zum Ausblenden der Tastatur auf dem iPad",
    path: "/docs/ios/dictation-and-keyboard#section-7",
  },
  {
    en: "Result and original side by side on iPad, with highlighted word changes",
    de: "Ergebnis und Originalfassung nebeneinander auf dem iPad, mit markierten Wortänderungen",
    path: "/docs/ios/profiles-and-processing#section-3",
  },
  {
    en: "Quick Fix and snippets in the keyboard's top bar",
    de: "Schnellkorrektur und Textbausteine in der oberen Leiste der Tastatur",
    path: "/docs/ios/dictation-and-keyboard#section-6",
  },
  {
    en: "Chinese Pinyin in the keyboard, with all keyboard options under Settings > Keyboard",
    de: "Chinesisches Pinyin in der Tastatur, dazu alle Tastatur-Optionen unter Einstellungen > Tastatur",
    path: "/docs/ios/dictation-and-keyboard#section-8",
  },
  {
    en: "Apple Speech with SpeechAnalyzer on iOS and iPadOS 26 and later",
    de: "Apple Speech mit SpeechAnalyzer ab iOS und iPadOS 26",
    path: "/docs/ios/profiles-and-processing#section-1",
  },
  {
    en: "Apple Watch: status for each recording, read aloud, profile switch with the Digital Crown, and double tap",
    de: "Apple Watch: Status für jede Aufnahme, Vorlesen, Profilwechsel mit der Digital Crown und Doppeltippen",
    path: "/docs/ios/watch-and-shortcuts#section-1",
  },
  {
    en: "Apple Watch: Record complication, Latest Transcription in the Smart Stack, and Start Recording in Control Center",
    de: "Apple Watch: Komplikation „Aufnehmen“, „Letzte Transkription“ im Smart-Stapel und „Aufnahme starten“ im Kontrollzentrum",
    path: "/docs/ios/watch-and-shortcuts#section-3",
  },
  {
    en: "Siri reads your latest note aloud and answers questions about your last recording (Premium), and CarPlay shows pause and stop",
    de: "Siri liest deine neueste Notiz vor und beantwortet Fragen zu deiner letzten Aufnahme (Premium), und CarPlay zeigt Pausieren und Stoppen",
    path: "/docs/ios/watch-and-shortcuts#section-5",
  },
  {
    en: "Transcribe Again for finished files, to compare models on the same recording",
    de: "„Erneut transkribieren“ für fertige Dateien, um Modelle an derselben Aufnahme zu vergleichen",
    path: "/docs/ios/files-history-and-inbox#section-1",
  },
  {
    en: "Live Local on iPhones with 6 GB of memory (Premium)",
    de: "„Live lokal“ auf iPhones mit 6 GB Arbeitsspeicher (Premium)",
  },
] as const;

// What the App Store release notes of 1.2 name.
const newIn12 = [
  {
    en: "Use your Mac: transcribe with its speech models and write with its language models and workflows (Premium, TypeWhisper for Mac 1.8 or later)",
    de: "Deinen Mac nutzen: mit seinen Spracherkennungsmodellen transkribieren und mit seinen Sprachmodellen und Workflows schreiben (Premium, TypeWhisper für Mac ab 1.8)",
    anchor: "mac",
  },
  {
    en: "On-device speaker detection with names, corrected turns, and optional local voice profiles (Premium)",
    de: "Sprechererkennung auf dem Gerät mit Namen, korrigierbaren Wortbeiträgen und optionalen lokalen Sprecherprofilen (Premium)",
  },
  {
    en: "Read transcripts and results aloud with the voices installed on your device",
    de: "Transkripte und Ergebnisse mit den installierten Stimmen deines Geräts vorlesen lassen",
  },
  {
    en: "Ask questions about a transcript with your selected writing service (Premium)",
    de: "Fragen zu einem Transkript über deinen gewählten Schreibdienst stellen (Premium)",
  },
  {
    en: "Create a dictionary correction from misrecognized text in a transcript (Premium)",
    de: "Aus falsch erkanntem Text im Transkript eine Wörterbuchkorrektur anlegen (Premium)",
  },
  {
    en: "Gemini transcription with a live mode, Soniox live transcription, and Parakeet Ultra on supported devices",
    de: "Gemini-Transkription mit Live-Modus, Soniox-Live-Transkription und Parakeet Ultra auf unterstützten Geräten",
  },
  {
    en: "Ogg Opus voice notes, including WhatsApp, and a persistent queue for shared audio and video files",
    de: "Ogg-Opus-Sprachnachrichten, etwa aus WhatsApp, und eine dauerhafte Warteschlange für geteilte Audio- und Videodateien",
  },
] as const;

// What the App Store release notes of 1.1 name, with the guide that explains it.
const newIn11 = [
  {
    en: "On-device writing models that process text on the device",
    de: "Lokale Schreibmodelle, die Text auf dem Gerät verarbeiten",
    path: "/docs/ios/profiles-and-processing#section-4",
  },
  {
    en: "Dictionary imports with a preview",
    de: "Wörterbuchimporte mit Vorschau",
    path: "/docs/ios/dictionary-and-snippets#section-4",
  },
  {
    en: "Recording controls for Control Center and the Action Button",
    de: "Aufnahmesteuerungen für das Kontrollzentrum und die Aktionstaste",
    path: "/docs/ios/watch-and-shortcuts#section-4",
  },
  {
    en: "Optional Meta speech and writing services",
    de: "Optionale Meta-Dienste für Spracherkennung und Textbearbeitung",
    path: "/docs/ios/profiles-and-processing#section-1",
  },
  {
    en: "Better VoiceOver support",
    de: "Bessere VoiceOver-Unterstützung",
  },
  {
    en: "Faster and more reliable history search, transcript playback, keyboard suggestions, and audio handling",
    de: "Schnellere und zuverlässigere Verlaufssuche, Transkriptwiedergabe, Tastaturvorschläge und Audioverarbeitung",
  },
] as const;

export function iosOverviewHead(locale: Locale) {
  const isDe = locale === "de";
  return {
    heading: "iOS",
    badge: resolveVersions(
      isDe ? "Version {iosSeries} stabil" : "Version {iosSeries} stable",
    ),
    lede: isDe
      ? "Private Sprache-zu-Text für iPhone, iPad und Apple Watch mit lokalen Engines, Diktier-Tastatur, Live-Text, Capture Inbox, Fragen zum Verlauf, Formaten, Dateien, Wörterbuch, Snippets, Kurzbefehlen und optionalem Premium-Sync."
      : "Private speech-to-text for iPhone, iPad, and Apple Watch with on-device engines, a voice keyboard, live text, Capture Inbox, Ask History, formats, files, dictionary, snippets, Shortcuts, and optional Premium sync.",
    download: isDe ? "Im App Store laden" : "Download on the App Store",
  };
}

export default function DocsIOS({ locale = "en" }: { locale?: Locale }) {
  const isDe = locale === "de";
  const iosAppStoreUrl = getIosAppStoreUrl(locale);
  const previewSrc = isDe
    ? "/ios-app-preview-de.mp4"
    : "/ios-app-preview-en.mp4";
  const previewPoster = screenshotPath(
    locale,
    "/screenshots/ios/03-keyboard.webp",
  );
  const previewLabel = isDe ? "Aktuelle App-Vorschau" : "Current App Preview";

  return (
    <>
      <DocsSection
        id="preview"
        label={previewLabel}
        title={
          isDe
            ? "Mit der Tastatur diktieren, in 30 Sekunden."
            : "Dictating with the keyboard in 30 seconds."
        }
      >
        <div className="docs-beside">
          <div>
            <p>
              {isDe
                ? "Das Video zeigt Diktate direkt in der TypeWhisper-Tastatur, das Diktieren mit gehaltener Leertaste und das Tippen per Wischen. Die Wörter, die schon beim Sprechen erscheinen, gehören zu Premium."
                : "The video shows dictating right in the TypeWhisper keyboard, holding the space bar to dictate, and typing by swiping. The words that appear while you speak are part of Premium."}
            </p>
            <dl className="docs-facts">
              <div>
                <dt>iPhone / iPad</dt>
                <dd>iOS 18+</dd>
              </div>
              <div>
                <dt>Apple Watch</dt>
                <dd>watchOS 11+</dd>
              </div>
              <div>
                <dt>{isDe ? "Lokaler Core" : "Local core"}</dt>
                <dd>{isDe ? "Ohne Account" : "No account"}</dd>
              </div>
            </dl>
          </div>
          <figure className="docs-figure docs-figure--video">
            <video
              playsInline
              controls
              preload="metadata"
              poster={previewPoster}
              aria-label={previewLabel}
            >
              <source src={previewSrc} type="video/mp4" />
              {isDe
                ? "Dein Browser unterstützt das Video-Tag nicht."
                : "Your browser does not support the video tag."}
            </video>
          </figure>
        </div>
      </DocsSection>

      <DocsSection id="mac" title={isDe ? "Mit deinem Mac" : "Use your Mac"}>
        <p>
          {isDe
            ? "Ab Version 1.2 koppelst du dein iPhone oder iPad über das lokale Netzwerk mit TypeWhisper für Mac. Du transkribierst dann mit einem Spracherkennungsmodell auf dem Mac, nutzt seine Sprachmodelle für deine Formate oder führst seine Text-Workflows beim Diktieren in der App oder Tastatur aus."
            : "From version 1.2, you pair your iPhone or iPad with TypeWhisper for Mac over the local network. You then transcribe with a speech model on the Mac, use its language models for your formats, or run its text-processing workflows when dictating in the app or keyboard."}
        </p>
        <StudioVideo
          slug="mac-ios-release"
          locale={locale}
          label={
            isDe
              ? "TypeWhisper 1.8 für den Mac und 1.2 fürs iPhone"
              : "TypeWhisper 1.8 for Mac and 1.2 for iPhone"
          }
          caption={
            isDe
              ? "Kopplung mit Code, Diktat auf dem iPhone, Transkription auf dem Mac und ein Mac-Workflow. 67 Sekunden, mit Untertiteln."
              : "Pairing with a code, dictating on iPhone, transcribing on the Mac, and a Mac workflow. 67 seconds, with captions."
          }
        />
        <ol>
          <li>
            {isDe
              ? "Öffne auf dem Mac TypeWhisper-Einstellungen > Premium > iPhone, iPad und Android, erlaube gekoppelte Geräte und klicke auf „Gerät koppeln …“."
              : "On your Mac, open TypeWhisper Settings > Premium > iPhone, iPad and Android, allow paired devices, and click Pair Device…"}
          </li>
          <li>
            {isDe
              ? "Gehe in TypeWhisper auf dem iPhone zu Einstellungen > Premium > Mac. Zeigt dein Mac einen QR-Code, tippe auf „QR-Code scannen“ und richte die Kamera darauf. Die Kopplung ist damit abgeschlossen. Den QR-Code zeigt TypeWhisper für Mac ab Version 1.9."
              : "In TypeWhisper on the iPhone, go to Settings > Premium > Mac. If your Mac shows a QR code, tap Scan QR Code and point the camera at it. That completes the pairing. TypeWhisper for Mac 1.9 or later shows the QR code."}
          </li>
          <li>
            {isDe
              ? "Ohne QR-Code wählst du deinen Mac unter „Macs in diesem Netzwerk“. Mit TypeWhisper für Mac ab Version 1.9 gibst du den sechsstelligen Code, den das iPhone zeigt, auf dem Mac ein, klickst auf „Koppeln“ und tippst danach auf dem iPhone auf „Mein Mac hat den Code angenommen“. Bei früheren Versionen prüfst du, ob beide Geräte denselben Code zeigen, bestätigst auf dem Mac und tippst auf dem iPhone auf „Kopplung bestätigen“."
              : "Without a QR code, choose your Mac under Macs on This Network. With TypeWhisper for Mac 1.9 or later, type the six-digit code the iPhone shows on the Mac, click Pair, and then tap My Mac Accepted the Code on the iPhone. With earlier versions, check that both devices show the same code, approve on the Mac, and tap Confirm Pairing on the iPhone."}
          </li>
          <li>
            {isDe
              ? "Tippe auf „Für Spracherkennung verwenden“ und wähle unter „Modell auf dem Mac“ ein Modell oder „Wie auf dem Mac ausgewählt“."
              : "Tap Use for Speech Recognition and choose a model under Model on the Mac, or As Selected on the Mac."}
          </li>
        </ol>
        <p>
          {isDe
            ? "Sprachmodelle und Workflows des Macs stehen bereit, wenn auf dem Mac „Schreiben mit diesem Mac erlauben“ eingeschaltet ist. Jeder Workflow erscheint als Format am Ende deiner Formatliste."
            : "The Mac's language models and workflows are available when Allow Writing with This Mac is on. Each workflow appears as a format at the end of your format list."}
        </p>
        <DocsCallout label={isDe ? "Voraussetzungen" : "Requirements"}>
          <p>
            {isDe
              ? "TypeWhisper für Mac ab Version 1.8 im selben lokalen Netzwerk und Zugang zu den Premium-Funktionen auf beiden Geräten. Die Verbindung ist verschlüsselt. Die auf dem Mac ausgewählten Modelle können dort eingerichtete Cloud-Anbieter nutzen."
              : "TypeWhisper for Mac 1.8 or later on the same local network and access to Premium features on both devices. The connection is encrypted. Models selected on the Mac may use the cloud providers configured there."}
          </p>
        </DocsCallout>
        <a
          href={localePath(locale, "/docs/mac/installation#iphone")}
          className="site-link"
        >
          {isDe
            ? "Die Kopplung auf dem Mac einrichten"
            : "Set up pairing on the Mac"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </DocsSection>

      <DocsSection
        headingId="ios-guide-title"
        label={isDe ? "Nicht nur eine Featureliste" : "More than a feature list"}
        title={
          isDe ? "Die vollständige iOS-Anleitung." : "The complete iOS guide."
        }
      >
        <p>
          {isDe
            ? "Beginne bei Installation und Berechtigungen oder springe direkt zu dem Ablauf, den du einrichten oder reparieren möchtest."
            : "Start with installation and permissions, or jump straight to the workflow you want to set up or fix."}
        </p>
        <ul className="docs-index">
          {iosDocSlugs.map((slug) => {
            const page = getIosDocPage(locale, slug);
            return (
              <li key={slug}>
                <a
                  href={localePath(locale, `/docs/ios/${slug}`)}
                  className="docs-index__link"
                >
                  <span className="docs-index__name">{page.title}</span>
                  <span className="docs-index__text">{page.description}</span>
                  <ArrowRight aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </DocsSection>

      <DocsSection
        headingId="ios-screens-title"
        title={
          isDe
            ? "iPhone und iPad im Bild."
            : "iPhone and iPad in pictures."
        }
      >
        <p>
          {isDe
            ? "Die Bilder zeigen Version 1.4: Aufnahme, Tastatur, Verlauf und Formate auf dem iPhone und einen Eintrag aus der Capture Inbox auf dem iPad."
            : "These images show version 1.4: recording, the keyboard, History, and formats on iPhone, and an entry from Capture Inbox on iPad."}
        </p>
        <div className="docs-figures">
          {phoneScreenshots.map((screenshot) => (
            <DocsFigure
              key={screenshot.filename}
              kind="phone"
              src={screenshotPath(
                locale,
                `/screenshots/ios/${screenshot.filename}`,
              )}
              alt={screenshot.alt[locale]}
              caption={
                "caption" in screenshot ? screenshot.caption[locale] : undefined
              }
            />
          ))}
        </div>
        <DocsFigure
          kind="tablet"
          src={screenshotPath(locale, "/screenshots/ios/ipad/03-inbox.png")}
          alt={
            isDe
              ? "Ein Eintrag aus der Capture Inbox auf dem iPad"
              : "An entry from Capture Inbox on iPad"
          }
        />
      </DocsSection>

      <DocsSection
        headingId="ios-watch-title"
        title={isDe ? "Aufnehmen am Handgelenk." : "Capture from your wrist."}
      >
        <p>
          {isDe
            ? "Starte eine fokussierte Aufnahme auf der Apple Watch, übertrage sie ans iPhone und prüfe das Ergebnis in der Capture Inbox."
            : "Start a focused recording on Apple Watch, transfer it to iPhone, and review the result in Capture Inbox."}
        </p>
        <div className="docs-figures docs-figures--3">
          {watchScreenshots.map((screenshot) => (
            <DocsFigure
              key={screenshot.filename}
              kind="watch"
              src={screenshotPath(
                locale,
                `/screenshots/ios/watch/${screenshot.filename}`,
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
              ? "Version {iosVersion} ist als stabiles Release für iPhone und iPad im App Store verfügbar. Die Apple-Watch-App ist enthalten."
              : "Version {iosVersion} is available as a stable release for iPhone and iPad on the App Store. The Apple Watch app is included.",
          )}
        </p>
        <a
          href={iosAppStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-download-social-trigger
          data-download-platform="ios"
          data-download-target="ios_app_store"
          data-download-version={iosVersion ?? undefined}
          data-tracking-placement="docs"
          className="site-link"
        >
          {isDe ? "App Store öffnen" : "Open the App Store"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>

        <DocsSubheading id="new-in-1-4">
          {isDe ? "Neu in 1.4" : "What's new in 1.4"}
        </DocsSubheading>
        <ul>
          {newIn14.map((entry) => (
            <li key={entry.en}>
              <a href={localePath(locale, entry.path)}>{entry[locale]}</a>
            </li>
          ))}
        </ul>

        <DocsSubheading id="new-in-1-3-2">
          {isDe ? "Neu in 1.3.2" : "What's new in 1.3.2"}
        </DocsSubheading>
        <ul>
          {newIn132.map((entry) => (
            <li key={entry.en}>
              <a href={localePath(locale, entry.path)}>{entry[locale]}</a>
            </li>
          ))}
        </ul>

        <DocsSubheading id="new-in-1-3-1">
          {isDe ? "Neu in 1.3.1" : "What's new in 1.3.1"}
        </DocsSubheading>
        <ul>
          {newIn131.map((entry) => (
            <li key={entry.en}>
              {"path" in entry ? (
                <a href={localePath(locale, entry.path)}>{entry[locale]}</a>
              ) : (
                entry[locale]
              )}
            </li>
          ))}
        </ul>

        <DocsSubheading id="new-in-1-3">
          {isDe ? "Neu in 1.3" : "What's new in 1.3"}
        </DocsSubheading>
        <ul>
          {newIn13.map((entry) => (
            <li key={entry.en}>
              {"path" in entry ? (
                <a href={localePath(locale, entry.path)}>{entry[locale]}</a>
              ) : (
                entry[locale]
              )}
            </li>
          ))}
        </ul>

        <DocsSubheading id="new-in-1-2-updates">
          {isDe ? "Ergänzt in 1.2.1 bis 1.2.4" : "Added in 1.2.1 to 1.2.4"}
        </DocsSubheading>
        <ul>
          {newIn12Updates.map((entry) => (
            <li key={entry.en}>
              {"path" in entry ? (
                <a href={localePath(locale, entry.path)}>{entry[locale]}</a>
              ) : (
                entry[locale]
              )}
            </li>
          ))}
        </ul>

        <DocsSubheading id="new-in-1-2">
          {isDe ? "Neu in 1.2" : "What's new in 1.2"}
        </DocsSubheading>
        <ul>
          {newIn12.map((entry) => (
            <li key={entry.en}>
              {"anchor" in entry ? (
                <a href={`#${entry.anchor}`}>{entry[locale]}</a>
              ) : (
                entry[locale]
              )}
            </li>
          ))}
        </ul>

        <DocsSubheading id="new-in-1-1">
          {isDe ? "Neu in 1.1" : "What's new in 1.1"}
        </DocsSubheading>
        <ul>
          {newIn11.map((entry) => (
            <li key={entry.en}>
              {"path" in entry ? (
                <a href={localePath(locale, entry.path)}>{entry[locale]}</a>
              ) : (
                entry[locale]
              )}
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
            ? "Für konkrete Fragen zur iOS-Version: "
            : "For specific questions about the iOS edition, email "}
          <a href="mailto:hello@typewhisper.com">hello@typewhisper.com</a>.
        </p>
      </DocsSection>
    </>
  );
}
