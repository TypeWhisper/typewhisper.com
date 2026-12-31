/**
 * Facts and wording of the comparison pages (/compare/).
 *
 * - Prices of other products live in `vendorPrices` and nowhere else. Texts
 *   use them as `{wisprPro}`; TypeWhisper prices come from `src/lib/pricing.ts`.
 * - Every claim names its sources from `comparison-sources.ts`. A claim without
 *   a source of the vendor does not go on the page.
 * - Name what the other product does better. No superlatives, no judgement of
 *   the vendor, no legal conclusions.
 */
import { commercialTiers } from "../lib/pricing.ts";
import {
  comparisonSources,
  type ProductId,
  type SourceId,
} from "./comparison-sources.ts";

type Locale = "en" | "de";
export type Localized = Record<Locale, string>;

export interface Claim {
  text: Localized;
  sources: SourceId[];
}

interface Price {
  amount: number;
  currency: "USD" | "EUR";
  source: SourceId;
}

/** List prices of the vendors, without tax where the vendor says so. */
export const vendorPrices = {
  wisprPro: { amount: 15, currency: "USD", source: "wisprPricing" },
  wisprProYearly: { amount: 12, currency: "USD", source: "wisprPricing" },
  wisprGrowth: { amount: 23, currency: "USD", source: "wisprPricing" },
  wisprGrowthFull: { amount: 33, currency: "USD", source: "wisprPricing" },
  superMonthly: { amount: 8.49, currency: "USD", source: "superPlans" },
  superYearly: { amount: 84.99, currency: "USD", source: "superPlans" },
  superLifetime: { amount: 249.99, currency: "USD", source: "superPlans" },
  // The website and the checkout name different prices for the same license.
  macwProWebsite: { amount: 64, currency: "EUR", source: "macwHome" },
  macwPro: { amount: 69, currency: "EUR", source: "macwGumroad" },
  macwPack5: { amount: 295, currency: "EUR", source: "macwGumroad" },
  macwPack50: { amount: 2350, currency: "EUR", source: "macwGumroad" },
} satisfies Record<string, Price>;

function ownPrice(tier: string, period: "monthly" | "yearly" | "lifetime"): number {
  const amount = commercialTiers.find((item) => item.id === tier)?.price[period];
  if (amount === undefined) throw new Error(`No ${period} price for ${tier}`);
  return amount;
}

function ownDevices(tier: string): number {
  const devices = commercialTiers.find((item) => item.id === tier)?.devices;
  if (devices === undefined) throw new Error(`No device count for ${tier}`);
  return devices;
}

function money(locale: Locale, amount: number, currency: "USD" | "EUR"): string {
  return new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

const ownPlaceholders = (locale: Locale): Record<string, string> => ({
  twIndividual: money(locale, ownPrice("individual", "monthly"), "EUR"),
  twIndividualLifetime: money(locale, ownPrice("individual", "lifetime"), "EUR"),
  twTeam: money(locale, ownPrice("team", "monthly"), "EUR"),
  twEnterprise: money(locale, ownPrice("enterprise", "monthly"), "EUR"),
  twIndividualDevices: String(ownDevices("individual")),
  twTeamDevices: String(ownDevices("team")),
  twEnterpriseDevices: String(ownDevices("enterprise")),
});

/** Text of a claim with its prices filled in. */
export function comparisonText(text: Localized, locale: Locale): string {
  const own = ownPlaceholders(locale);
  return text[locale].replace(/\{(\w+)\}/g, (_, key: string) => {
    if (key in vendorPrices) {
      const price = vendorPrices[key as keyof typeof vendorPrices];
      return money(locale, price.amount, price.currency);
    }
    if (key in own) return own[key];
    throw new Error(`Unknown placeholder {${key}} in a comparison`);
  });
}

/* ---------- The path of a dictation ---------- */

export const pathSteps = ["record", "recognize", "edit", "keep"] as const;
export type PathStep = (typeof pathSteps)[number];

/**
 * `default`: happens there out of the box. `option`: only if you choose it.
 * `model`: depends on the chosen model, and the vendor names no single default.
 */
export type PathPlace = "default" | "option" | "model" | null;

export interface DictationPath {
  steps: Record<PathStep, { device: PathPlace; server: PathPlace }>;
  note: Claim;
}

const onDevice = { device: "default", server: null } as const;

export const dictationPaths: Record<ProductId, DictationPath> = {
  "wispr-flow": {
    steps: {
      record: onDevice,
      recognize: { device: null, server: "default" },
      edit: { device: null, server: "default" },
      keep: { device: "default", server: "default" },
    },
    note: {
      text: {
        en: "Speech is always recognized in the cloud. According to Wispr, that happens in the US, Europe, or the Asia-Pacific region, depending on where you are, and customer data is stored in the US. On desktop and iPhone, you can turn off dictation cloud storage and “Improve the model for everyone” separately. On Android, the second setting covers both.",
        de: "Die Spracherkennung läuft immer in der Cloud. Laut Wispr geschieht das je nach Standort in den USA, in Europa oder im asiatisch-pazifischen Raum, und Kundendaten werden in den USA gespeichert. Den Cloud-Speicher für Diktate und „Improve the model for everyone“ kannst du auf Desktop und iPhone getrennt ausschalten. Auf Android gilt die zweite Einstellung für beides.",
      },
      sources: ["wisprDataControls", "wisprEnterprisePrivacy", "wisprStorage"],
    },
  },
  superwhisper: {
    steps: {
      record: onDevice,
      recognize: { device: "model", server: "model" },
      edit: { device: "model", server: "model" },
      keep: onDevice,
    },
    note: {
      text: {
        en: "Superwhisper has local models and cloud models. On the default, the vendor's security page says: “By default the app uses our cloud models”. Its models page says: “On-device by default, cloud by choice”. You can switch models at any time. With local models for speech and text, neither leaves the device.",
        de: "Superwhisper hat lokale Modelle und Cloud-Modelle. Zur Voreinstellung steht auf der Sicherheitsseite des Anbieters: „By default the app uses our cloud models“. Auf seiner Modellseite steht: „On-device by default, cloud by choice“. Das Modell kannst du jederzeit wechseln. Mit lokalen Modellen für Sprache und Text verlässt beides das Gerät nicht.",
      },
      sources: ["superSafe", "superModels", "superSensitive"],
    },
  },
  macwhisper: {
    steps: {
      record: onDevice,
      recognize: { device: "default", server: "option" },
      edit: { device: "option", server: "option" },
      keep: onDevice,
    },
    note: {
      text: {
        en: "MacWhisper transcribes with local models. In the Pro version you can connect cloud services such as OpenAI, ElevenLabs, or Deepgram instead. For AI editing you choose a service with your own key or a local model through Ollama or LM Studio.",
        de: "MacWhisper transkribiert mit lokalen Modellen. In der Pro-Version kannst du stattdessen Cloud-Dienste wie OpenAI, ElevenLabs oder Deepgram anbinden. Für die KI-Bearbeitung wählst du einen Dienst mit eigenem Schlüssel oder ein lokales Modell über Ollama oder LM Studio.",
      },
      sources: ["macwGumroad", "macwHome"],
    },
  },
  typewhisper: {
    steps: {
      record: onDevice,
      recognize: { device: "default", server: "option" },
      edit: { device: "option", server: "option" },
      keep: onDevice,
    },
    note: {
      text: {
        en: "With a local engine, your audio stays on the device. Audio goes to a cloud provider only after you set one up and select it. Editing by a language model is optional and runs locally or with a provider of your choice. We do not receive your audio.",
        de: "Mit einer lokalen Engine bleibt dein Audio auf dem Gerät. An einen Cloud-Anbieter geht es erst, wenn du einen einrichtest und auswählst. Die Bearbeitung durch ein Sprachmodell ist freiwillig und läuft lokal oder bei einem Anbieter deiner Wahl. Wir bekommen dein Audio nicht.",
      },
      sources: ["twPrivacy"],
    },
  },
};

/* ---------- Point by point ---------- */

export const comparisonTopics = [
  "recognition",
  "storage",
  "editing",
  "platforms",
  "price",
  "languages",
  "files",
  "companies",
  "agreement",
  "code",
] as const;
export type ComparisonTopic = (typeof comparisonTopics)[number];

const typewhisper: Record<ComparisonTopic, Claim> = {
  recognition: {
    text: {
      en: "On your device with a local engine, on Mac, Windows, iPhone, iPad, and Android. Cloud engines are optional and use your own API key.",
      de: "Mit einer lokalen Engine auf deinem Gerät, auf Mac, Windows, iPhone, iPad und Android. Cloud-Engines sind freiwillig und laufen über deinen eigenen API-Schlüssel.",
    },
    sources: ["twPrivacy", "twWinFeatures", "twIosPrivacy", "twAndroidEngines"],
  },
  storage: {
    text: {
      en: "History, dictionary, and settings are stored on your device. The apps send no telemetry by default.",
      de: "Verlauf, Wörterbuch und Einstellungen liegen auf deinem Gerät. Telemetrie erfassen die Apps standardmäßig nicht.",
    },
    sources: ["twPrivacy", "twBusiness"],
  },
  editing: {
    text: {
      en: "You build workflows that clean up, format, or translate text, for example per app or website. You connect the language model yourself, local or in the cloud.",
      de: "Du legst Workflows an, die Text bereinigen, formatieren oder übersetzen, zum Beispiel je App oder Website. Das Sprachmodell dafür verbindest du selbst, lokal oder in der Cloud.",
    },
    sources: ["twMacFeatures", "twWinFeatures", "twPrivacy"],
  },
  platforms: {
    text: {
      en: "Mac, Windows, iPhone, iPad, and Android. There is no finished app for Linux yet.",
      de: "Mac, Windows, iPhone, iPad und Android. Für Linux gibt es noch keine fertige App.",
    },
    sources: ["twHome", "twGithub"],
  },
  price: {
    text: {
      en: "Dictation, local engines, and file transcription are free, also at work. Premium with sync, speaker detection, and Ask History costs {twIndividual} a month or {twIndividualLifetime} once, for up to {twIndividualDevices} devices.",
      de: "Diktieren, lokale Engines und Datei-Transkription sind kostenlos, auch bei der Arbeit. Premium mit Sync, Sprechererkennung und „Fragen zum Verlauf“ kostet {twIndividual} im Monat oder einmalig {twIndividualLifetime}, für bis zu {twIndividualDevices} Geräte.",
    },
    sources: ["twPricing", "twHome"],
  },
  languages: {
    text: {
      en: "It depends on the engine: about 100 languages with Whisper, 25 European languages with Parakeet.",
      de: "Je nach Engine: rund 100 Sprachen mit Whisper, 25 europäische Sprachen mit Parakeet.",
    },
    sources: ["twHome"],
  },
  files: {
    text: {
      en: "All apps transcribe audio and video files. On Mac and Windows, the recorder also captures system audio, for example a call. Detecting speakers needs Premium.",
      de: "Alle Apps transkribieren Audio- und Videodateien. Auf Mac und Windows nimmt der Recorder auch Systemaudio auf, etwa einen Anruf. Die Sprechererkennung braucht Premium.",
    },
    sources: ["twMacFiles", "twMacFeatures", "twWinFeatures", "twWinFiles", "twIosFiles", "twAndroidFiles"],
  },
  companies: {
    text: {
      en: "Admins can block cloud speech recognition and cloud text processing on every platform. History cannot be managed centrally yet. SSO, SCIM, a SOC 2 report, and an ISO 27001 certificate are not part of our plans. Team costs {twTeam} a month for up to {twTeamDevices} devices, Enterprise {twEnterprise} for up to {twEnterpriseDevices}.",
      de: "Admins können Cloud-Spracherkennung und Cloud-Textverarbeitung auf allen Plattformen sperren. Der Verlauf lässt sich noch nicht zentral verwalten. SSO, SCIM, ein SOC-2-Bericht und ein ISO-27001-Zertifikat gehören nicht zu unseren Tarifen. Team kostet {twTeam} im Monat für bis zu {twTeamDevices} Geräte, Enterprise {twEnterprise} für bis zu {twEnterpriseDevices}.",
    },
    sources: ["twBusiness", "twPricing"],
  },
  // Checked in the code of all four published apps on 2026-12-31: our servers
  // receive account and license requests, never audio or dictated text. The
  // only exception is the add-on named here.
  agreement: {
    text: {
      en: "We currently do not offer one. The audio and text of your dictations do not reach us, with local or with cloud recognition. The exception is text corrections that you send yourself with the optional Mac add-on Improve TypeWhisper. If you use a cloud provider with your own key, your contract with that provider applies. For licenses and Premium accounts, we and our payment provider Polar process account and license data and device identifiers, and for the Mac and Windows apps also the device name.",
      de: "Derzeit bieten wir keinen an. Audio und Text deiner Diktate kommen nicht zu uns, weder mit lokaler noch mit Cloud-Erkennung. Ausgenommen sind Textkorrekturen, die du mit dem freiwilligen Mac-Add-on „Improve TypeWhisper“ selbst abschickst. Nutzt du einen Cloud-Anbieter mit eigenem Schlüssel, gilt dein Vertrag mit diesem Anbieter. Für Lizenzen und Premium-Konten verarbeiten wir und unser Zahlungsdienst Polar Konto- und Lizenzdaten sowie Gerätekennungen, bei der Mac- und der Windows-App auch den Gerätenamen.",
    },
    sources: ["twPrivacy"],
  },
  code: {
    text: {
      en: "The code of the Mac and Windows apps is on GitHub under GPLv3. The code of the iPhone, iPad, and Android apps is not public yet.",
      de: "Der Code der Mac- und der Windows-App steht unter GPLv3 auf GitHub. Der Code der Apps für iPhone, iPad und Android ist noch nicht öffentlich.",
    },
    sources: ["twPrivacy", "twGithub"],
  },
};

/** What the overview says about an app. */
export interface OverviewEntry {
  summary: Claim;
  platforms: Claim;
  price: Claim;
}

export const typewhisperOverview: OverviewEntry = {
  summary: {
    text: {
      en: "Recognizes speech locally by default. You choose the engine and the language model yourself.",
      de: "Erkennt Sprache ab Werk lokal. Engine und Sprachmodell wählst du selbst.",
    },
    sources: ["twPrivacy"],
  },
  platforms: {
    text: {
      en: "Mac, Windows, iPhone, iPad, Android",
      de: "Mac, Windows, iPhone, iPad, Android",
    },
    sources: ["twHome"],
  },
  price: {
    text: {
      en: "Free, Premium {twIndividual} a month or {twIndividualLifetime} once",
      de: "Kostenlos, Premium {twIndividual} im Monat oder einmalig {twIndividualLifetime}",
    },
    sources: ["twPricing"],
  },
};

export type ComparedProductId = Exclude<ProductId, "typewhisper">;

export interface Comparison {
  id: ComparedProductId;
  name: string;
  meta: { title: Localized; description: Localized };
  title: Localized;
  /** The main difference in two or three sentences. */
  lede: Localized;
  overview: OverviewEntry;
  /** When the other product is the better choice, then when TypeWhisper is. */
  choose: { them: Claim[]; us: Claim[] };
  /** A topic is left out where the pages we checked say nothing about it. */
  topics: Partial<Record<ComparisonTopic, Claim>>;
}

export const comparisons: Comparison[] = [
  {
    id: "wispr-flow",
    name: "Wispr Flow",
    meta: {
      title: {
        en: "TypeWhisper and Wispr Flow compared",
        de: "TypeWhisper und Wispr Flow im Vergleich",
      },
      description: {
        en: "Wispr Flow recognizes speech in the cloud, TypeWhisper on your device if you want. Data flow, prices, platforms, and company features, with sources and date.",
        de: "Wispr Flow erkennt Sprache in der Cloud, TypeWhisper auf Wunsch auf deinem Gerät. Datenfluss, Preise, Plattformen und Firmenfunktionen mit Quellen und Datum.",
      },
    },
    title: {
      en: "TypeWhisper and Wispr Flow.",
      de: "TypeWhisper und Wispr Flow.",
    },
    lede: {
      en: "Wispr Flow always recognizes speech in the cloud and edits the text automatically. TypeWhisper can recognize speech on your device, and you choose the engine and the language model yourself.",
      de: "Wispr Flow erkennt Sprache immer in der Cloud und bearbeitet den Text automatisch. TypeWhisper kann Sprache auf deinem Gerät erkennen, und du wählst Engine und Sprachmodell selbst.",
    },
    overview: {
      summary: {
        text: {
          en: "Recognizes speech in the cloud. Removes filler words and formats the text automatically, and takes notes in meetings.",
          de: "Erkennt Sprache in der Cloud. Entfernt Füllwörter und formatiert den Text automatisch, schreibt außerdem Besprechungsnotizen.",
        },
        sources: ["wisprDataControls", "wisprHome"],
      },
      platforms: {
        text: { en: "Mac, Windows, Linux, iPhone, iPad, Android", de: "Mac, Windows, Linux, iPhone, iPad, Android" },
        sources: ["wisprPricing", "wisprDevices"],
      },
      price: {
        text: {
          en: "Free with a weekly word limit, Pro {wisprPro} a month",
          de: "Kostenlos mit Wochenlimit, Pro {wisprPro} im Monat",
        },
        sources: ["wisprPricing"],
      },
    },
    choose: {
      them: [
        {
          text: {
            en: "You want filler words, punctuation, and formatting taken care of without connecting a language model. Flow does that automatically.",
            de: "Füllwörter, Satzzeichen und Formatierung sollen erledigt sein, ohne dass du ein Sprachmodell verbindest. Flow macht das automatisch.",
          },
          sources: ["wisprHome"],
        },
        {
          text: {
            en: "You want meeting notes with a summary and speaker names. The Notetaker is part of the free plan, with 30 days of history.",
            de: "Du willst Besprechungsnotizen mit Zusammenfassung und Sprechernamen. Der Notetaker gehört schon zum kostenlosen Tarif, dort mit 30 Tagen Verlauf.",
          },
          sources: ["wisprPricing", "wisprHome"],
        },
        {
          text: {
            en: "Your company requires SSO, SCIM, or audit reports. Wispr offers SAML from the Growth plan, SCIM with Enterprise, SOC 2 Type II, and ISO 27001.",
            de: "Deine Firma verlangt SSO, SCIM oder Prüfberichte. Wispr bietet SAML ab dem Growth-Tarif, SCIM mit Enterprise, SOC 2 Type II und ISO 27001.",
          },
          sources: ["wisprPricing", "wisprEnterprisePrivacy"],
        },
        {
          text: { en: "You work on Linux.", de: "Du arbeitest unter Linux." },
          sources: ["wisprDevices"],
        },
      ],
      us: [
        {
          text: {
            en: "Your audio should not leave the device. With a local engine, it stays there.",
            de: "Dein Audio soll das Gerät nicht verlassen. Mit einer lokalen Engine bleibt es dort.",
          },
          sources: ["twPrivacy"],
        },
        {
          text: {
            en: "You want to dictate for free without a word limit.",
            de: "Du willst kostenlos und ohne Wortlimit diktieren.",
          },
          sources: ["twPricing"],
        },
        {
          text: {
            en: "You have audio or video files to transcribe.",
            de: "Du hast Audio- oder Videodateien, die du verschriftlichen willst.",
          },
          sources: ["twMacFiles", "twWinFiles"],
        },
        {
          text: {
            en: "Your IT wants to read the source code of the desktop app.",
            de: "Deine IT will den Quellcode der Desktop-App lesen können.",
          },
          sources: ["twGithub"],
        },
      ],
    },
    topics: {
      recognition: {
        text: {
          en: "Always in the cloud. Wispr offers no installation on your own servers and no offline deployment.",
          de: "Immer in der Cloud. Eine Installation auf eigenen Servern oder einen reinen Offline-Betrieb bietet Wispr nicht an.",
        },
        sources: ["wisprDataControls", "wisprEnterprisePrivacy"],
      },
      storage: {
        text: {
          en: "With dictation cloud storage on, transcripts and audio are stored on Wispr servers. With it off, audio is discarded after transcription. “Improve the model for everyone” is on by default in Free and Pro and can be turned off. In Growth and Enterprise it is always off.",
          de: "Ist der Cloud-Speicher für Diktate an, liegen Transkripte und Audio auf Servern von Wispr. Ist er aus, wird das Audio nach der Transkription verworfen. „Improve the model for everyone“ ist in Free und Pro ab Werk an und abschaltbar, in Growth und Enterprise immer aus.",
        },
        sources: ["wisprEnterprisePrivacy", "wisprStorage", "wisprSecurity"],
      },
      editing: {
        text: {
          en: "Included. Flow removes filler words, sets punctuation, and adapts the format to the app. With context awareness on, it reads limited text from the app you dictate into.",
          de: "Inklusive. Flow entfernt Füllwörter, setzt Satzzeichen und passt das Format an die App an. Mit eingeschalteter Kontexterkennung liest es begrenzt Text aus der App, in die du diktierst.",
        },
        sources: ["wisprHome", "wisprDataControls", "wisprEnterprisePrivacy"],
      },
      platforms: {
        text: {
          en: "Mac, Windows, Linux, iPhone, iPad, and Android.",
          de: "Mac, Windows, Linux, iPhone, iPad und Android.",
        },
        sources: ["wisprPricing", "wisprDevices"],
      },
      price: {
        text: {
          en: "Free with a weekly limit. On Mac and Windows, Flow shows a notice after 2,000 words by default, and new dictations are blocked after 5,000 until the limit resets. Pro costs {wisprPro} per person and month, or {wisprProYearly} when billed yearly. These are US list prices without tax, and other currencies differ.",
          de: "Kostenlos mit Wochenlimit. Auf Mac und Windows kommt standardmäßig nach 2.000 Wörtern ein Hinweis, nach 5.000 sind neue Diktate gesperrt, bis das Limit zurückgesetzt wird. Pro kostet {wisprPro} pro Person und Monat, bei jährlicher Zahlung {wisprProYearly}. Das sind US-Listenpreise ohne Steuer, andere Währungen weichen ab.",
        },
        sources: ["wisprPricing", "wisprPlans", "wisprFreeLimit"],
      },
      languages: {
        text: { en: "More than 100 languages.", de: "Mehr als 100 Sprachen." },
        sources: ["wisprPricing"],
      },
      files: {
        text: {
          en: "The Notetaker records meetings and writes a transcript and a summary, processed in the cloud. Existing audio or video files cannot be uploaded.",
          de: "Der Notetaker nimmt Besprechungen auf und schreibt Transkript und Zusammenfassung, verarbeitet in der Cloud. Vorhandene Audio- oder Videodateien lassen sich nicht hochladen.",
        },
        sources: ["wisprUpload", "wisprNotetaker"],
      },
      companies: {
        text: {
          en: "Central policies for storage, model training, and context awareness. SAML from Growth ({wisprGrowth} or {wisprGrowthFull} per person and month), SCIM and audit logs with Enterprise. SOC 2 Type II and ISO 27001.",
          de: "Zentrale Vorgaben für Speicherung, Modelltraining und Kontexterkennung. SAML ab Growth ({wisprGrowth} oder {wisprGrowthFull} pro Person und Monat), SCIM und Audit-Logs mit Enterprise. SOC 2 Type II und ISO 27001.",
        },
        sources: ["wisprPricing", "wisprEnterprisePrivacy"],
      },
      agreement: {
        text: {
          en: "Yes. Wispr names a data processing agreement for customers in the EU and the UK.",
          de: "Ja. Wispr nennt einen Auftragsverarbeitungsvertrag für Kunden in der EU und in Großbritannien.",
        },
        sources: ["wisprEnterprisePrivacy"],
      },
    },
  },
  {
    id: "superwhisper",
    name: "Superwhisper",
    meta: {
      title: {
        en: "TypeWhisper and Superwhisper compared",
        de: "TypeWhisper und Superwhisper im Vergleich",
      },
      description: {
        en: "Both can recognize speech on the device. The differences: Android, price, source code, and company features, with sources and date.",
        de: "Beide können Sprache auf dem Gerät erkennen. Die Unterschiede: Android, Preis, Quellcode und Firmenfunktionen, mit Quellen und Datum.",
      },
    },
    title: {
      en: "TypeWhisper and Superwhisper.",
      de: "TypeWhisper und Superwhisper.",
    },
    lede: {
      en: "Both apps can recognize speech on your device or in the cloud. With Superwhisper, Pro includes the cloud models. With TypeWhisper, you use cloud engines with your own key. It also recognizes speech locally on Android, and the code of its desktop apps is public.",
      de: "Beide Apps können Sprache auf deinem Gerät oder in der Cloud erkennen. Bei Superwhisper sind die Cloud-Modelle in Pro enthalten. Bei TypeWhisper nutzt du Cloud-Engines mit eigenem Schlüssel. Es erkennt Sprache auch auf Android lokal, und der Code der Desktop-Apps ist öffentlich.",
    },
    overview: {
      summary: {
        text: {
          en: "Recognizes speech locally or in the cloud, depending on the model. Pro includes the cloud models.",
          de: "Erkennt Sprache lokal oder in der Cloud, je nach Modell. Die Cloud-Modelle sind in Pro enthalten.",
        },
        sources: ["superSafe", "superModels", "superPlans"],
      },
      platforms: {
        text: { en: "Mac, Windows, Linux, iPhone, iPad, Android", de: "Mac, Windows, Linux, iPhone, iPad, Android" },
        sources: ["superPlans", "superLinux", "superIos"],
      },
      price: {
        text: {
          en: "Free with local Whisper models, Pro {superMonthly} a month or {superLifetime} once",
          de: "Kostenlos mit lokalen Whisper-Modellen, Pro {superMonthly} im Monat oder einmalig {superLifetime}",
        },
        sources: ["superPlans"],
      },
    },
    choose: {
      them: [
        {
          text: {
            en: "You want cloud models without your own API keys. Pro includes them, and one license covers all your devices.",
            de: "Du willst Cloud-Modelle ohne eigene API-Schlüssel nutzen. In Pro sind sie enthalten, und eine Lizenz gilt für alle deine Geräte.",
          },
          sources: ["superPlans"],
        },
        {
          text: {
            en: "You want finished meeting summaries on the Mac, on request completely offline.",
            de: "Du willst auf dem Mac fertige Zusammenfassungen von Besprechungen, auf Wunsch komplett offline.",
          },
          sources: ["superMeetings"],
        },
        {
          text: {
            en: "Your company requires SSO, SCIM, a SOC 2 report, or a central retention period for recordings.",
            de: "Deine Firma verlangt SSO, SCIM, einen SOC-2-Bericht oder eine zentrale Löschfrist für Aufnahmen.",
          },
          sources: ["superEnterprise", "superConfiguration"],
        },
        {
          text: { en: "You work on Linux.", de: "Du arbeitest unter Linux." },
          sources: ["superLinux"],
        },
      ],
      us: [
        {
          text: {
            en: "You want recognition on the device on your Android phone too.",
            de: "Du willst auch auf dem Android-Handy auf dem Gerät erkennen lassen.",
          },
          sources: ["twAndroidEngines"],
        },
        {
          text: {
            en: "You want to use Parakeet or transcribe files without paying for a license.",
            de: "Du willst Parakeet nutzen oder Dateien transkribieren, ohne eine Lizenz zu kaufen.",
          },
          sources: ["twPricing", "twMacFiles", "twWinFiles"],
        },
        {
          text: {
            en: "Your IT wants to read the source code of the desktop app.",
            de: "Deine IT will den Quellcode der Desktop-App lesen können.",
          },
          sources: ["twGithub"],
        },
      ],
    },
    topics: {
      recognition: {
        text: {
          en: "Depends on the model: on the device on Mac, Windows, Linux, and iPhone, or in the cloud. On Android, in the cloud only.",
          de: "Je nach Modell auf dem Gerät, und zwar auf Mac, Windows, Linux und iPhone, oder in der Cloud. Auf Android nur in der Cloud.",
        },
        sources: ["superSafe", "superLinux"],
      },
      storage: {
        text: {
          en: "Recordings are stored on your device, by default until you delete them. You can set a period from one day to one year. According to the vendor, audio and transcripts from cloud models are not stored on its servers and not used for training.",
          de: "Aufnahmen liegen auf deinem Gerät, ab Werk ohne Ablauf. Du kannst eine Frist von einem Tag bis zu einem Jahr einstellen. Audio und Transkripte aus Cloud-Modellen werden laut Anbieter nicht auf dessen Servern gespeichert und nicht zum Training genutzt.",
        },
        sources: ["superSafe", "superPrivacy"],
      },
      editing: {
        text: {
          en: "Modes format text for messages, emails, or your own instructions. AI modes are part of Pro and run in the cloud or, on Mac and Windows, with a local language model.",
          de: "Modi formatieren den Text für Nachrichten, E-Mails oder nach eigener Anweisung. KI-Modi gehören zu Pro und laufen in der Cloud oder, auf Mac und Windows, mit einem lokalen Sprachmodell.",
        },
        sources: ["superPlans", "superSensitive"],
      },
      platforms: {
        text: {
          en: "Mac, Windows, Linux, iPhone, iPad, and Android.",
          de: "Mac, Windows, Linux, iPhone, iPad und Android.",
        },
        sources: ["superPlans", "superLinux", "superIos"],
      },
      price: {
        text: {
          en: "Dictation with local Whisper models is free. Pro costs {superMonthly} a month, {superYearly} a year, or {superLifetime} once, for all your own devices.",
          de: "Diktieren mit lokalen Whisper-Modellen ist kostenlos. Pro kostet {superMonthly} im Monat, {superYearly} im Jahr oder einmalig {superLifetime}, für alle eigenen Geräte.",
        },
        sources: ["superPlans"],
      },
      languages: {
        text: {
          en: "It depends on the model: more than 100 languages with Whisper, fewer with Parakeet.",
          de: "Je nach Modell: mehr als 100 Sprachen mit Whisper, weniger mit Parakeet.",
        },
        sources: ["superModels"],
      },
      files: {
        text: {
          en: "Pro transcribes audio and video files. On the Mac it also records meetings, separates speakers, and writes a summary, on request with local models only.",
          de: "Pro transkribiert Audio- und Videodateien. Auf dem Mac nimmt es auch Besprechungen auf, trennt Sprecher und schreibt eine Zusammenfassung, auf Wunsch nur mit lokalen Modellen.",
        },
        sources: ["superPlans", "superMeetings"],
      },
      companies: {
        text: {
          en: "Admins can block cloud models and set a retention period for recordings. SAML, SCIM, and a SOC 2 Type II report are available. Prices on request.",
          de: "Admins können Cloud-Modelle sperren und eine Löschfrist für Aufnahmen setzen. Es gibt SAML, SCIM und einen SOC-2-Type-II-Bericht. Preise auf Anfrage.",
        },
        sources: ["superEnterprise", "superConfiguration"],
      },
      agreement: {
        text: {
          en: "Yes. According to the vendor, a data processing agreement is available.",
          de: "Ja. Laut Anbieter ist ein Auftragsverarbeitungsvertrag verfügbar.",
        },
        sources: ["superSafe"],
      },
    },
  },
  {
    id: "macwhisper",
    name: "MacWhisper",
    meta: {
      title: {
        en: "TypeWhisper and MacWhisper compared",
        de: "TypeWhisper und MacWhisper im Vergleich",
      },
      description: {
        en: "MacWhisper focuses on recordings and files on the Mac, TypeWhisper on dictation on four systems. Data flow, prices, and features, with sources and date.",
        de: "MacWhisper ist auf Aufnahmen und Dateien am Mac ausgelegt, TypeWhisper auf Diktat auf vier Systemen. Datenfluss, Preise und Funktionen mit Quellen und Datum.",
      },
    },
    title: {
      en: "TypeWhisper and MacWhisper.",
      de: "TypeWhisper und MacWhisper.",
    },
    lede: {
      en: "Both apps transcribe locally by default, so their data flow differs little. MacWhisper is built around recordings and files on the Mac. TypeWhisper is built around dictation, on Mac, Windows, iPhone, iPad, and Android.",
      de: "Beide Apps transkribieren ab Werk lokal, im Datenfluss unterscheiden sie sich also wenig. MacWhisper dreht sich um Aufnahmen und Dateien auf dem Mac. TypeWhisper dreht sich ums Diktieren, auf Mac, Windows, iPhone, iPad und Android.",
    },
    overview: {
      summary: {
        text: {
          en: "Transcribes locally by default. Built for recordings, files, and subtitles on the Mac.",
          de: "Transkribiert ab Werk lokal. Ausgelegt auf Aufnahmen, Dateien und Untertitel am Mac.",
        },
        sources: ["macwGumroad", "macwHome"],
      },
      platforms: {
        text: { en: "Mac, iPhone, iPad", de: "Mac, iPhone, iPad" },
        sources: ["macwVersions"],
      },
      price: {
        text: {
          en: "Free, Pro {macwProWebsite} on the website and {macwPro} at the Gumroad checkout, once",
          de: "Kostenlos, Pro einmalig {macwProWebsite} laut Website und {macwPro} im Gumroad-Checkout",
        },
        sources: ["macwHome", "macwGumroad"],
      },
    },
    choose: {
      them: [
        {
          text: {
            en: "You mainly transcribe recordings, videos, and podcasts and want to edit the transcript in the same app, with playback and subtitles.",
            de: "Du verschriftlichst vor allem Aufnahmen, Videos und Podcasts und willst das Transkript in derselben App bearbeiten, mit Wiedergabe und Untertiteln.",
          },
          sources: ["macwHome", "macwGumroad"],
        },
        {
          text: {
            en: "You want to transcribe YouTube videos by their address. Pro does that.",
            de: "Du willst YouTube-Videos über ihre Adresse transkribieren. Das kann Pro.",
          },
          sources: ["macwHome"],
        },
        {
          text: {
            en: "You work only on the Mac and want to pay once, with later updates included.",
            de: "Du arbeitest nur am Mac und willst einmal zahlen, spätere Updates inbegriffen.",
          },
          sources: ["macwGumroad", "macwHome"],
        },
      ],
      us: [
        {
          text: {
            en: "You also dictate on Windows or Android.",
            de: "Du diktierst auch unter Windows oder auf Android.",
          },
          sources: ["twHome"],
        },
        {
          text: {
            en: "You want to transcribe many files at once or watch a folder without buying a license.",
            de: "Du willst viele Dateien auf einmal transkribieren oder einen Ordner überwachen, ohne eine Lizenz zu kaufen.",
          },
          sources: ["twMacFiles", "twWinFiles", "twPricing"],
        },
        {
          text: {
            en: "Your IT wants to read the source code of the desktop app.",
            de: "Deine IT will den Quellcode der Desktop-App lesen können.",
          },
          sources: ["twGithub"],
        },
      ],
    },
    topics: {
      recognition: {
        text: {
          en: "With local models on the Mac. In Pro you can choose cloud services instead. On iPhone, local models need an iPhone 15 or later.",
          de: "Mit lokalen Modellen auf dem Mac. In Pro kannst du stattdessen Cloud-Dienste wählen. Auf dem iPhone brauchen lokale Modelle ein iPhone 15 oder neuer.",
        },
        sources: ["macwGumroad", "macwIos"],
      },
      storage: {
        text: {
          en: "Transcripts and recordings are stored in the app. Anonymous usage analytics can be turned off in the settings.",
          de: "Transkripte und Aufnahmen liegen in der App. Die anonyme Nutzungsstatistik lässt sich in den Einstellungen ausschalten.",
        },
        sources: ["macwMeetings", "macwMdm"],
      },
      editing: {
        text: {
          en: "Pro summarizes transcripts, answers questions about them, and corrects dictation with AI prompts, also per app. You connect the AI service yourself, in the cloud or local.",
          de: "Pro fasst Transkripte zusammen, beantwortet Fragen dazu und korrigiert Diktate mit KI-Prompts, auch je App. Den KI-Dienst verbindest du selbst, in der Cloud oder lokal.",
        },
        sources: ["macwHome", "macwDictation"],
      },
      platforms: {
        text: {
          en: "Mac, iPhone, and iPad. In the App Store the app is called Whisper Transcription. On the Mac, only the version from the website dictates into other apps.",
          de: "Mac, iPhone und iPad. Im App Store heißt die App Whisper Transcription. Auf dem Mac diktiert nur die Version von der Website in andere Apps.",
        },
        sources: ["macwVersions", "macwDictation"],
      },
      price: {
        text: {
          en: "The basic version is free. Pro is a one-time purchase for your own devices. The website names {macwProWebsite}, the Gumroad checkout {macwPro}. The App Store version has its own subscriptions.",
          de: "Die Grundversion ist kostenlos. Pro kaufst du einmalig für deine eigenen Geräte. Die Website nennt {macwProWebsite}, der Gumroad-Checkout {macwPro}. Für die App-Store-Version gibt es eigene Abos.",
        },
        sources: ["macwHome", "macwGumroad", "macwLicense", "macwVersions"],
      },
      languages: {
        text: { en: "100 languages.", de: "100 Sprachen." },
        sources: ["macwHome"],
      },
      files: {
        text: {
          en: "This is what the app is made for: an editor, playback, subtitles, and many export formats. Pro adds batches, watched folders, YouTube, and speaker recognition. MacWhisper also detects and records meetings.",
          de: "Dafür ist die App gemacht: Editor, Wiedergabe, Untertitel und viele Exportformate. Mit Pro kommen Stapel, überwachte Ordner, YouTube und Sprechererkennung dazu. MacWhisper erkennt außerdem Besprechungen und nimmt sie auf.",
        },
        sources: ["macwHome", "macwGumroad", "macwMeetings"],
      },
      companies: {
        text: {
          en: "Admins can block cloud transcription, external AI services, and integrations with a configuration profile. License packs run from 5 for {macwPack5} to 50 for {macwPack50}.",
          de: "Admins können Cloud-Transkription, externe KI-Dienste und Integrationen per Konfigurationsprofil sperren. Lizenzpakete gibt es von 5 Stück für {macwPack5} bis 50 Stück für {macwPack50}.",
        },
        sources: ["macwMdm", "macwGumroad"],
      },
    },
  },
];

export function getComparison(id: string): Comparison {
  const comparison = comparisons.find((item) => item.id === id);
  if (!comparison) throw new Error(`Unknown comparison: ${id}`);
  return comparison;
}

export interface ComparisonRow {
  topic: ComparisonTopic;
  them?: Claim;
  us: Claim;
}

/** Point by point, in a fixed order. */
export function comparisonRows(comparison: Comparison): ComparisonRow[] {
  return comparisonTopics.map((topic) => ({
    topic,
    them: comparison.topics[topic],
    us: typewhisper[topic],
  }));
}

function sourcesOf(claims: Claim[]): SourceId[] {
  return [...new Set(claims.flatMap((claim) => claim.sources))];
}

/** Sources of a page in the order they are first cited; the index is the number. */
export function citedSources(comparison: Comparison): SourceId[] {
  return sourcesOf([
    dictationPaths[comparison.id].note,
    dictationPaths.typewhisper.note,
    ...comparison.choose.them,
    ...comparison.choose.us,
    ...comparisonRows(comparison).flatMap((row) => (row.them ? [row.them, row.us] : [row.us])),
  ]);
}

/** Everything the overview says, in the order it is shown. */
export const overviewClaims: Claim[] = [
  ...comparisons.map(({ id, overview }) => ({ id: id as ProductId, overview })),
  { id: "typewhisper" as const, overview: typewhisperOverview },
].flatMap(({ id, overview }) => [
  overview.summary,
  dictationPaths[id].note,
  overview.platforms,
  overview.price,
]);

/** Sources of the overview, numbered like those of a comparison. */
export const overviewSources = sourcesOf(overviewClaims);

/** The oldest check among the sources, as an ISO date. */
export function checkedOn(ids: SourceId[]): string {
  return ids.map((id) => comparisonSources[id].checked).sort()[0];
}

export function formatCheckedOn(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
