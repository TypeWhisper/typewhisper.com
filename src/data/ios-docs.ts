import type { Locale } from "@/i18n/index";

export const iosDocSlugs = [
  "installation",
  "dictation-and-keyboard",
  "profiles-and-processing",
  "files-history-and-inbox",
  "dictionary-and-snippets",
  "watch-and-shortcuts",
  "privacy-and-premium",
  "troubleshooting",
] as const;

export type IosDocSlug = (typeof iosDocSlugs)[number];

export interface IosDocStep {
  title: string;
  description: string;
}

export interface IosDocImage {
  path: string;
  alt: string;
  /** Defaults to the alternative text. */
  caption?: string;
  layout?: "phone" | "tablet" | "wide";
}

export interface IosDocCallout {
  title: string;
  description: string;
}

/** A tutorial video shown in the section, with a link to its page. */
export interface IosDocTutorial {
  /** Slug in `src/data/tutorials.ts`. */
  slug: string;
  /** Link text to the tutorial page. */
  link: string;
}

export interface IosDocSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: IosDocStep[];
  code?: string[];
  callout?: IosDocCallout;
  image?: IosDocImage;
  tutorial?: IosDocTutorial;
}

export interface IosDocPage {
  eyebrow: string;
  title: string;
  description: string;
  /** May carry version placeholders; the page resolves them. */
  intro: string;
  sections: IosDocSection[];
  next?: IosDocSlug;
}

const en: Record<IosDocSlug, IosDocPage> = {
  installation: {
    eyebrow: "iOS setup",
    title: "Installation and first setup",
    description:
      "Requirements, guided setup, permissions, speech recognition, the first model preparation, and what to set up next for TypeWhisper on iPhone and iPad.",
    intro:
      "TypeWhisper {iosVersion} is available from the App Store for iPhone and iPad. This guide takes you from installation through guided setup, permissions, and speech recognition to your first recording.",
    sections: [
      {
        title: "Before you install",
        bullets: [
          "iOS 18 or iPadOS 18 or later",
          "watchOS 11 or later for the optional Apple Watch app",
          "Free storage for any local model you choose to download",
          "Internet access for the initial download, model downloads, and optional cloud providers",
        ],
        callout: {
          title: "Current availability",
          description:
            "Download TypeWhisper only from the official App Store page linked in this documentation. Do not install builds or profiles offered by an unofficial source.",
        },
      },
      {
        title: "Complete guided setup",
        steps: [
          {
            title: "Open TypeWhisper",
            description:
              "Guided setup starts on the first launch. You can go through it again later with Run Setup Assistant Again under Settings > General.",
          },
          {
            title: "Allow the microphone",
            description:
              "The first of the four steps explains what TypeWhisper does and asks for microphone access. Every recording needs it.",
          },
          {
            title: "Choose speech recognition",
            description:
              "Under Spoken Language, pick the language you dictate in. Accurate & Offline downloads Cohere Transcribe 2 Nano once, which then runs on your device. For languages Nano does not cover, the option reads Fast & Offline. Apple Speech Recognition is built into iOS and iPadOS, needs no download, and asks for speech recognition access. You can go on with the setup while a model downloads.",
          },
          {
            title: "Choose your formats",
            description:
              "Dictation is always on. Turn Note, Email, and Translation on or off, and decide whether Quick Fix also gets a button above the keys. Each one comes with a short example. Email is part of Premium. The formats you turn on appear on the Record tab and above the keys of the TypeWhisper keyboard. Formats that rewrite text need a writing service, which you choose under Settings > Writing Services. You can change the formats later under Settings > Smart Formatting and Settings > Keyboard > Top Bar.",
          },
          {
            title: "Run the test recording",
            description:
              "Read the sentence on the screen aloud and check the text. The test recording is temporary and is not saved to History.",
          },
        ],
        callout: {
          title: "The first preparation can take a few minutes",
          description:
            "A downloaded speech model is prepared for your device before its first use, and once more after an update of TypeWhisper or iOS. During that time the app shows Preparing speech recognition… or the current loading step. This can take a few minutes, longer on iPad. Keep TypeWhisper open until it finishes. Later starts are much faster.",
        },
        image: {
          path: "/screenshots/ios/01-recording.png",
          alt: "TypeWhisper recording with live transcription on iPhone",
          layout: "phone",
        },
      },
      {
        title: "Optional setup after the first recording",
        bullets: [
          "Add the TypeWhisper keyboard if you want to dictate into other apps. Set Up Keyboard under Settings > Keyboard takes you through it.",
          "Install the Watch app if you want to start recordings from your wrist.",
          "Add the Start Recording control to Control Center, or assign it to the Action Button on supported iPhone models.",
          "Add TypeWhisper actions in Shortcuts or assign Quick Dictation to the Action Button.",
          "Turn on Know When Recordings Are Ready under Settings > General if you want a private notification when a Quick Dictation or Apple Watch recording finishes processing.",
          "Add the Quick Capture widget to capture a thought and work through your Inbox from the Home Screen.",
        ],
      },
      {
        title: "Find your way around the app",
        bullets: [
          "The four tabs are History, Dictionary, Record, and Settings.",
          "The card at the top of Settings tells you whether everything is ready. Ready to dictate also says whether the keyboard works. Otherwise the card names what is missing, and Complete Setup takes you there.",
          "Below it, the settings are grouped by topic: Dictation with Speech Recognition, Keyboard, and Control Center & Action Button, Writing with Smart Formatting, Writing Services, and Snippets, Recordings with File Transcription, Ask History, and Statistics, and App with General, Appearance, and Send Feedback. Apple Watch appears under Dictation once a Watch is paired, Voice Profiles under Recordings with Premium.",
          "Settings > General holds Input Languages, Read Aloud, Whisper Mode, New Paragraph After Pauses, Recording Storage, Siri and Shortcuts, Privacy with Local Only, and API Keys with Sync with iCloud Keychain.",
          "An info symbol next to a setting opens its explanation.",
          "Settings > Appearance changes the Waveform and the Color of the Record tab. The keyboard has its own Keyboard Style under Settings > Keyboard > Appearance.",
          "Settings > Statistics shows active days, streaks, transcriptions, words, recording time, average words per minute, and time saved for a time period. Under Activity, switch between Words and Recording Time. Statistics stay on the device.",
          "What’s New in TypeWhisper under Settings > General shows the highlights of the latest update again.",
          "Send Feedback prepares an email that you can still edit in your mail app.",
        ],
      },
    ],
    next: "dictation-and-keyboard",
  },
  "dictation-and-keyboard": {
    eyebrow: "Daily dictation",
    title: "Dictation and the voice keyboard",
    description:
      "Record in TypeWhisper, add the keyboard, dictate into other apps, record right in the keyboard, keep the keyboard ready, and use it next to a hardware keyboard on iPad.",
    intro:
      "You can dictate in TypeWhisper itself or use the TypeWhisper keyboard in another app. The keyboard records and transcribes by itself, so you stay in your app. This is free. With Premium, your words also appear in the text field while you speak.",
    sections: [
      {
        title: "Record in the app",
        steps: [
          {
            title: "Choose a format",
            description:
              "On the Record tab, the Format row decides what happens to the text after transcription. Dictation keeps the transcript as it is. All Formats shows the full list.",
          },
          {
            title: "Start recording",
            description:
              "Tap Start Recording. The bars of the logo follow your voice. Speech recognition with a live preview also shows the text while you speak.",
          },
          {
            title: "Pause or stop",
            description:
              "Tap Pause and Resume as often as you need. One tap on Stop Recording ends the recording. Start Over discards what you recorded so far and begins again, after asking you first.",
          },
          {
            title: "Review the result",
            description:
              "Copy or share the text, have it read aloud, apply another format, or find it later in History.",
          },
        ],
        bullets: [
          "The Speech Recognition row below the format switches the model for the next recording and starts loading it right away. Under Latest you find your most recent recording.",
          "Recording starts right away, even while speech recognition is still loading. If you stop before it is ready, the entry waits in History and gets its text there, and you can record again at once.",
          "While a speech model loads, the Record tab and Settings > Speech Recognition show the current step. The first load after an install or update can take a few minutes.",
          "At the bottom of the Record tab, Format Text formats pasted or typed text without a recording, and Transcribe File takes you to audio and video files.",
          "TypeWhisper saves a recording in the app while it runs. If the app ends during a recording, what was saved is in the Inbox the next time you open TypeWhisper, and Try Again transcribes it. If storage runs out, the recording stops and keeps everything recorded until then.",
          "Before you start, a hint below the rows tells you when your storage lasts for less than 3 hours of recording, when the battery is below 20% and not charging, or when Low Power Mode is on. During a recording, TypeWhisper warns you 10 minutes before storage runs out.",
          "When a call interrupts a recording, the Record tab and the Lock Screen show it. The recording continues by itself afterwards. If it cannot, the notice reads Tap to restart. With Recording Notifications turned on, you also get a notification.",
          "Models on your device transcribe long recordings in pieces. There is no fixed time limit.",
          "TypeWhisper copies a finished result to the clipboard by itself. That copy stays on this device and does not reach your other devices through Universal Clipboard. Text you copy with Copy does.",
          "With AirPods that support it, TypeWhisper records in full audio quality on iOS 26 and later instead of call quality.",
        ],
      },
      {
        title: "Add the TypeWhisper keyboard",
        steps: [
          {
            title: "Open the keyboard settings",
            description:
              "In TypeWhisper, open Settings > Keyboard. Until the keyboard is ready, the Setup section shows the status: Keyboard is off, Full Access is off, or Waiting for the keyboard. Tap Set Up Keyboard for a guide through the next steps.",
          },
          {
            title: "Add the keyboard",
            description:
              "Tap Open Settings. iOS Settings opens on the TypeWhisper page. If it opens on the main page, go to Apps > TypeWhisper. Tap Keyboards there and turn on TypeWhisper. You can also add it under Settings > General > Keyboard > Keyboards > Add New Keyboard.",
          },
          {
            title: "Enable Allow Full Access",
            description:
              "Turn on Allow Full Access for the TypeWhisper keyboard. Normal typing works without it, but voice dictation requires it.",
          },
          {
            title: "Select it in a text field",
            description:
              "Back in TypeWhisper, tap the field Try the keyboard here, or open Notes or another standard text field. Hold the globe key and choose TypeWhisper. If the status reads Waiting for the keyboard, opening the keyboard once confirms the setup.",
          },
        ],
        callout: {
          title: "When the app opens",
          description:
            "Usually it does not: the keyboard records by itself, as described under Record in the keyboard. The app opens for a dictation when Record in the Keyboard is off, when your speech recognition does not run in the keyboard, or when the keyboard cannot start the recording.",
        },
        image: {
          path: "/screenshots/ios/03-keyboard.png",
          alt: "Dictating with the TypeWhisper keyboard in an iPhone text field",
          caption: "The keyboard during a dictation with Type as You Speak, which is part of Premium. Without Premium, the text appears when you stop.",
          layout: "phone",
        },
        tutorial: {
          slug: "dictate-with-the-ios-keyboard",
          link: "Set up the keyboard and dictate, step by step",
        },
      },
      {
        title: "Dictate through the TypeWhisper app",
        paragraphs: [
          "A dictation goes through the TypeWhisper app when Record in the Keyboard is off or when you use speech recognition the keyboard cannot run itself. The bullets below the steps apply to every keyboard dictation.",
        ],
        steps: [
          {
            title: "Tap the keyboard microphone",
            description:
              "The first dictation opens TypeWhisper, which starts the keyboard recording.",
          },
          {
            title: "Return to your text field",
            description:
              "TypeWhisper shows the hint Swipe up, then left at the bottom of the screen. Follow it, or tap the previous-app link at the top left.",
          },
          {
            title: "Speak and stop",
            description:
              "Speak while the TypeWhisper keyboard is in front, then tap its microphone again to stop.",
          },
          {
            title: "Wait for insertion",
            description:
              "TypeWhisper finishes the transcription and the keyboard inserts the text at the cursor.",
          },
        ],
        bullets: [
          "Hold the space bar still until it vibrates, speak, and lift your finger to insert the text. If you lift right after the vibration, the dictation goes on until you tap the space bar. Holding the microphone works the same way: speak, then release it to insert the text.",
          "The keyboard records as soon as you tap the microphone, even while speech recognition is still loading. If you stop before it is ready, the keyboard shows Speech recognition is still loading… and inserts the text once it is done.",
          "Dictation Follows Keyboard Language under Settings > Keyboard > Keyboard Dictation is on by default. A dictation then uses the language shown on the space bar, unless the format sets one. If the speech model does not support that language, your Input Languages apply. Turn it off if you dictate in another language than you type. Your Input Languages under Settings > General then apply: with Detect Language Automatically on, the speech model detects the language. Models without detection, such as Cohere Transcribe 03-2026, use the first language in the list that they support. Put the language you dictate in at the top for them.",
          "The undo button in the top bar removes the dictation you just inserted.",
          "The screen stays on while you dictate.",
          "If nothing was understood, the keyboard shows No Speech Recognized. You can close the message, or it goes away by itself.",
          "iOS does not allow third-party keyboards in password fields and in some apps. Apple's keyboard appears there instead.",
        ],
      },
      {
        title: "Record in the keyboard",
        paragraphs: [
          "The TypeWhisper keyboard records and transcribes by itself, also without Premium. When TypeWhisper is not ready in the background, for example after you closed it, a dictation does not open the app. You stay in your text field and do not need to swipe back.",
        ],
        bullets: [
          "Record in the Keyboard under Settings > Keyboard > Keyboard Dictation is free and on by default. Turn it off there if every dictation should go through the app.",
          "Tap the keyboard microphone, speak, and tap it again to stop. The text appears at the cursor.",
          "Type as You Speak in the same section is part of Premium and on by default there. Your words appear in the text field while you speak. When you stop, the finished text replaces them, with your Dictionary and the chosen format. A cloud service without live transcription inserts the text when you stop.",
          "While your words appear, the keyboard shows a wide waveform in place of the letters. It moves with every syllable, and a tap on it stops the dictation. Cancel is at the top left, the time at the top right.",
          "Below the waveform are the marks . , ? ! : ; and Return. What you type there stays in the text, and the dictation keeps running. Delete takes back a mark, a line break, or an emoji you typed without ending the dictation. ABC brings the letters back. If you tap Send in a messenger, the dictation continues and your next words start a new message.",
          "Record in the Keyboard works with Apple Speech, Fast Local, Fast Local Ultra, Fluid Speech Pro, Cohere Transcribe 2 Nano, and cloud services with your own API key, and with Premium also with Live Local. WhisperKit and your paired Mac still open TypeWhisper. So do the other Cohere Transcribe models, whose keyboard dictations are transcribed with Fast Local.",
          "For Transcribe 2 Nano, the keyboard uses its own copy of the model. TypeWhisper downloads it by itself when Nano is your default, also without Premium. Nano in the Keyboard, in the settings of the Cohere Transcribe models under Settings > Speech Recognition, shows the copy and its Engine. Without Premium, it runs on Core ML. The faster Metal engine is part of Premium and needs iOS 26 and a newer chip.",
          "If the keyboard has too little memory for a local model, for example on iPad and on iPhones with 4 GB of memory, it uses Apple Speech instead.",
          "While a local model is still being prepared for the keyboard, for example after an update, Apple Speech writes that dictation. Later dictations use your model again.",
          "Music and other audio pause while you dictate.",
          "The keyboard needs Full Access and the microphone access you gave TypeWhisper. The orange microphone indicator shows while it records.",
          "The dictation appears in History the next time you open TypeWhisper.",
          "If the keyboard hides or the screen locks during a dictation, the dictation is kept. When the keyboard is back within 60 seconds, the recording continues. Otherwise the dictation is transcribed and saved to History, and the keyboard shows Dictation Saved with Insert when it is back.",
          "While TypeWhisper is still ready from an earlier dictation, the app records the dictation, also without a switch. With Premium, Type as You Speak then works with speech recognition that has a live preview.",
          "If the keyboard cannot start recording, TypeWhisper opens and records instead.",
        ],
        callout: {
          title: "With and without Premium",
          description:
            "Dictating right in the keyboard is free. Your text appears when you stop. Premium adds Type as You Speak, which shows your words while you speak, and the Metal engine for Transcribe 2 Nano.",
        },
        tutorial: {
          slug: "record-in-the-keyboard",
          link: "Record in the Keyboard, shown in a chat",
        },
      },
      {
        title: "Stay ready for the next dictation",
        paragraphs: [
          "After a dictation that went through the app, TypeWhisper stays ready in the background. Later dictations start directly from the keyboard, without opening the app again.",
        ],
        bullets: [
          "Keep Ready for Next Dictation under Settings > Keyboard > Keyboard Dictation is on by default, with a Ready Time of 5 minutes.",
          "Set the Ready Time to 5, 15, or 30 minutes, 1, 4, or 12 hours, or Until Turned Off. Turning the option off ends the ready time right away.",
          "Between dictations, TypeWhisper mutes the microphone and records nothing. While TypeWhisper is ready, iOS shows the microphone indicator, and longer ready times use more battery. iOS can still close TypeWhisper when it needs memory.",
          "Music and other audio keep their volume while TypeWhisper stays ready.",
          "Once the time has run out, the keyboard records the next dictation by itself. If Record in the Keyboard is off or your speech recognition does not run in the keyboard, the dictation opens TypeWhisper again.",
        ],
      },
      {
        title: "Formats and tools in the top bar",
        bullets: [
          "With no format on, the keyboard types what you say. Tap a format in the top bar to turn it on for the next dictation, and tap it again to turn it off. After that dictation, the keyboard is back to plain dictation. To use a format for every dictation, hold it in the keyboard and choose Always Use, or pick it as Default Format under Settings > Keyboard > Keyboard Dictation. Another format you tap then counts for the next dictation only. Stop Always Using in the same menu ends it. Formats that do not fit in the bar are under Tools.",
          "The button with four squares opens Tools in place of the letters: Quick Fix, Snippets, More Formats, and Reply to copied mail. Each one appears when you can use it. ABC brings the letters back.",
          "Right after a dictation, the format that shaped it is still on. Tap it again to put the text back as spoken, or tap another format to apply that one to the text you just inserted.",
          "Select up to 4,000 characters and tap a format to rewrite the selection.",
          "Quick Fix corrects spelling and grammar in the selected text or in the paragraph before the cursor. You can undo it for 30 seconds.",
          "Type a snippet's trigger and a space to insert the snippet, or pick one with Snippets under Tools. Delete right after to get the trigger back.",
          "With the Email format on, Reply to copied mail under Tools uses an email you copied beforehand as context for your reply.",
          "Formats that write with a downloaded local model work in the TypeWhisper app, but not in the keyboard. With your Mac as the writing service, dictation works, but rewriting text inside the keyboard needs another writing service.",
          "The keyboard uses the speech recognition of the format, or else the one you chose in the app. You change it on the Record tab or under Settings > Speech Recognition, no longer in the keyboard.",
          "The microphone sits at the top right. A tap starts a dictation and a second tap at the same place stops it. With Type as You Speak, tap the waveform instead. iOS shows no dictation key of its own below the TypeWhisper keyboard.",
          "Change the order of the formats under Settings > Smart Formatting. Under Settings > Keyboard > Top Bar, you can show Quick Fix and Snippets as buttons next to the formats as well. Formats Only in Tools does the opposite for the formats and keeps them out of the bar.",
        ],
      },
      {
        title: "Keyboard modes, iPad, and hardware keyboards",
        bullets: [
          "On iPad, the key at the bottom right of the layout hides the TypeWhisper keyboard.",
          "Settings > Keyboard > Keyboard Mode offers Full Keyboard and Tools Only. Tools Only keeps the top bar and one row with the microphone, the space bar, delete, and return, without letter keys, for when you type with another keyboard. The globe key shows there only where iOS does not show its own.",
          "Tools Only with Hardware Keyboard is on by default. While a hardware keyboard such as the Magic Keyboard is connected, the TypeWhisper keyboard then shows only its tools, and the letter keys return when you detach it.",
          "In Tools Only, hold the space bar for punctuation marks, and slide on the space bar or the microphone to move the cursor. Top Bar in Tools Only under Keyboard Mode hides the bar above the keys. Undo, the formats, and Tools are then not available in the keyboard.",
        ],
        callout: {
          title: "Next to a hardware keyboard",
          description:
            "iPadOS hides third-party keyboards while a hardware keyboard is attached. The TypeWhisper keyboard appears next to a hardware keyboard only if the onscreen keyboard is turned on under Settings > Accessibility > Touch > AssistiveTouch.",
        },
      },
      {
        title: "Typing and keyboard options",
        paragraphs: [
          "All keyboard options are under Settings > Keyboard in TypeWhisper, on the pages Keyboard Layouts, Appearance, Top Bar, Keyboard Mode, Typing, Keyboard Dictation, and Sounds & Haptics.",
        ],
        bullets: [
          "Keyboard Style: System matches the iOS keyboard. Classic shows the keys on a grey panel, as in earlier versions. The preview on the Appearance page shows every change right away.",
          "Keyboard Layouts: check the layouts you type with among English, Deutsch, Español, Français, Italiano, Nederlands, Русский, and 简体中文（拼音）. With more than one, the space bar shows the current layout. Swipe quickly left or right across it to switch.",
          "Chinese with Pinyin: type Pinyin and choose Simplified Chinese characters above the keys. Space inserts the first candidate, Return the typed letters. Words you choose come first next time and stay on the device.",
          "Key Size in Compact, Standard, or Large, and Character Preview, which enlarges each letter above your finger.",
          "Bottom Row on iPhone: Lower and At the Edge move the keys closer to the bottom of the screen in portrait. Standard keeps them where they were.",
          "The bottom row has 123, emoji, the space bar, period, and return. Hold the period key and slide to another mark, such as ? or @. Comma Key adds a comma left of the space bar, and Number Row the digits above the letters. Symbols on Letter Keys shows a symbol on each letter key. Hold the key and let go to type it, or slide to an accented letter.",
          "Auto-Capitalization, the “.” Shortcut for a period after a double tap on the space bar, Word Suggestions, Swipe to Type with Show Swipe Trail, and Expand Snippets While Typing. Swipe to Type is not available for the Russian layout yet.",
          "The emoji key shows emoji in place of the letters, with Recently Used first. Search Emoji finds an emoji by name. Hold an emoji that comes in skin tones to pick one. ABC brings the letters back.",
          "Slide along the space bar to move the cursor through the text. Slide up or down to move it by lines. Held still, the space bar starts a dictation. Without Full Access, holding it only moves the cursor.",
          "Auto-Correction replaces a clear typo with the word you meant when you type a space, a punctuation mark, or return after it. Delete right after a correction brings back what you typed. If you bring back the same word a second time within a month, it is kept and not corrected again. Reset Kept Words clears those words. Auto-Correction is available for the English, German, Spanish, French, Italian, and Dutch layouts. In Spanish, French, and Italian it also adds missing accents.",
          "Double-tap or select a misspelled word, and the bar suggests corrections. For a word you swiped, it also offers other words that match the swipe.",
          "With Auto-Correction on, your text replacements from iOS Settings > General > Keyboard > Text Replacement work in the TypeWhisper keyboard too. Type the shortcut and a space or return. Delete right after brings the shortcut back. A snippet with the same trigger comes first.",
          "Learn Where You Tap lets the keyboard learn where your taps land. Near the border between two letters, it then types the one you usually aim at. Touch Areas shows what it learned and offers Reset Touch Areas. This stays on the device.",
          "Delete removes a character as soon as your finger lands. Hold it to delete letters first and then whole words. Slide from 123 or Shift to a key to type it, or hold Shift with one finger and type capitals with another. An empty text field starts with a capital letter.",
          "Key Sounds and Haptics under Sounds & Haptics.",
          "With Premium, Learn Typed Words adds an unfamiliar word to your Dictionary once you have typed it three times within a month with the TypeWhisper keyboard. Words that look like typos are skipped. The keyboard learns nothing in fields for email addresses, web addresses, searches, user names, passwords, and one-time codes, or in fields that turn off autocorrection.",
          "Reset Keyboard Settings returns every keyboard option to its default.",
        ],
      },
    ],
    next: "profiles-and-processing",
  },
  "profiles-and-processing": {
    eyebrow: "Recognition and output",
    title: "Formats, speech recognition, and writing services",
    description:
      "Choose local or optional cloud speech recognition, create formats for recurring tasks, format typed text, translate on device, and compare the result with the original.",
    intro:
      "Speech recognition turns your voice into a transcript. A format decides what happens next: keep the transcript, clean it up, translate it, or write an email, a note, or a summary from it. The Apple Watch app lists your formats as Profiles.",
    sections: [
      {
        title: "Choose speech recognition",
        paragraphs: [
          "Choose the default under Settings > Speech Recognition. The card at the top shows the active model and says where your recordings go. Tap a model under Ready to Use to switch. Recommended and More Models with the pages On This Device, In the Cloud, and On Your Mac lead to everything else. The Speech Recognition row on the Record tab switches it for the next recording.",
        ],
        bullets: [
          "Apple Speech is built in and needs no download. On iOS and iPadOS 26 and later it uses SpeechAnalyzer, Apple's newer speech recognition. iOS downloads the model for each dictation language once in the background. Until it is ready, and for languages SpeechAnalyzer does not support yet, Apple Speech uses the previous on-device recognition.",
          "Fast Local (Parakeet) recognizes 25 European languages on the device and needs at least 4 GB of memory. Fast Local Ultra is more accurate.",
          "Fluid Speech Pro by FluidVoice is a Parakeet model for the same 25 languages as Fast Local. It recognizes English more accurately than Fast Local Ultra and transcribes long recordings faster. Download it under On This Device. It needs a device with at least 4 GB of memory.",
          "Cohere Transcribe 2 Nano under On This Device recognizes 14 languages on the device and detects the spoken language. The download is about 504 MB. It is the recommended speech recognition for new installations, and guided setup offers it as Accurate & Offline on devices with at least 4 GB of memory.",
          "Live Local shows the text while you speak and runs on the device. It is part of Premium and needs at least 6 GB of memory.",
          "Model Families under On This Device offers WhisperKit in four model sizes from about 76 to 626 MB with 99 languages and automatic detection, and Cohere Transcribe with 14 languages and downloads from about 0.5 to 2.4 GB. There, Transcribe 2 is the most accurate and detects the spoken language like Nano. The earlier 03-2026 models need a set input language.",
          "Whisper Large v3 Turbo needs less memory since 1.4. If you used it before, TypeWhisper downloads it once more. Distil Large v3 understands only English and is no longer offered. If you already have it, you keep it.",
          "On Your Mac transcribes on your paired Mac with Premium. If the Mac is not reachable, a model on your iPhone or iPad takes over.",
          "In the Cloud offers Groq, Soniox, Cohere, Reson8, ElevenLabs, OpenAI, Meta with Muse Voice Transcribe, Gemini, AssemblyAI, and Deepgram, each with your own API key. Get API Key below the key field opens the provider's page for it.",
          "Add Service or Server under In the Cloud adds Speechify Homer 1 or an OpenAI-compatible server. Homer 1 understands English only. Its Text Style is Formal, Casual, Very Casual, or Verbatim, and its text appears after you stop.",
          "For your own server, Transcription Transport decides when it transcribes. Batch uploads the recording when you stop. Realtime transcribes while you speak, if the server supports the WebSocket API /v1/realtime. Auto picks by model.",
          "TypeWhisper notices on your device when a dictation stays silent and then does not wait for the cloud service.",
          "For an OpenAI project with European data residency, set Region to Europe in the OpenAI settings. The choice applies to OpenAI speech recognition and to OpenAI as a writing service.",
          "Sync with iCloud Keychain under Settings > General syncs the API keys of the built-in providers with your other iPhone and iPad through iCloud Keychain. It is off by default. TypeWhisper for Mac 1.9 or later has the same setting. Keys for servers you add yourself stay on this device.",
          "A server you add yourself can use HTTPS, or HTTP on your local network or tailnet. Over HTTP, TypeWhisper sends the API key only after you turn on Send API Key Without Encryption for that server. If you change the server address, enter the API key again. The same applies to a writing service you add yourself.",
          "You see your words on the Record tab while you speak with Apple Speech and with Soniox, ElevenLabs, OpenAI, Meta, Gemini, AssemblyAI, and Deepgram when you use a model with live transcription. With Premium, this also works with the Parakeet models, Cohere Transcribe 2 and Transcribe 2 Nano, WhisperKit, and Live Local. When you stop, these models on your device transcribe the whole recording again. If the device gets too warm, the preview pauses. The 03-2026 models, your Mac, Groq, Cohere, and Reson8 show the text after you stop.",
        ],
        callout: {
          title: "Local is the default",
          description:
            "With an on-device engine, recording and transcription stay on the device. Choosing a cloud engine sends audio to that selected provider for transcription. API keys are stored in the iOS Keychain.",
        },
      },
      {
        title: "Create a format",
        steps: [
          {
            title: "Open Smart Formatting",
            description:
              "Go to Settings > Smart Formatting and tap Create New Format.",
          },
          {
            title: "Choose a template",
            description:
              "The templates are Dictation, Cleaned Text, Email, Message, Note, Calendar Event, Meeting Notes, Checklist, Summary, Translation, and Custom Instruction. Email and Calendar Event are part of Premium.",
          },
          {
            title: "Set the languages",
            description:
              "Use your global Input Languages or a list for this format only. Translation needs a language under Translate To. Other templates can set an Output Language.",
          },
          {
            title: "Set style and length",
            description:
              "Email, Message, and Note offer a Writing Style: Automatic, Casual, Friendly, or Professional. Meeting Notes, Summary, Note, Email, and Message offer the Length Short, Medium, or Detailed. Custom Instruction takes your own instruction.",
          },
          {
            title: "Open Advanced when needed",
            description:
              "Give the format its own name, Speech Recognition, Writing Service, and Writing Model. You can also turn on Detect Speakers with Premium and override Audio Retention and Whisper Mode.",
          },
          {
            title: "Save and sort",
            description:
              "Tap Save. Drag formats to change their order in the format lists and in the keyboard, or turn a format off with its switch.",
          },
        ],
        image: {
          path: "/screenshots/ios/ipad/05-profiles.png",
          alt: "Smart Formatting with three formats on iPad",
          layout: "tablet",
        },
      },
      {
        title: "Compare the result with the original",
        paragraphs: [
          "TypeWhisper keeps the original transcript next to the result. On iPhone, the Text Version switch shows Result or Original. On iPad, both appear side by side on the Record tab and in History, and the words the format added, changed, or removed are highlighted. In a narrow iPad window the switch is back.",
          "Apply Another Format runs a different format on the same recording. The Translation format translates on device with Apple Translate.",
          "With Premium, Improve Transcript corrects a fresh transcript before a format is applied and learns the corrections you confirm. The Email and Calendar Event formats create drafts that you review before anything is sent or saved.",
        ],
      },
      {
        title: "Choose a writing service",
        paragraphs: [
          "Formats that rewrite text run through a writing service. Choose the default under Settings > Writing Services. A format can use its own service under Advanced. Dictation and Translation need no writing service.",
        ],
        bullets: [
          "Apple Intelligence processes writing text on the device where it is available.",
          "Downloaded local models run entirely on the device and do not require Apple Intelligence. TypeWhisper offers LFM2.5 2.6B (about 1.7 GB) and Gemma 4 E2B (about 2.8 GB). You review the model license before the download starts.",
          "Your Mac writes with the language models and workflows on your paired Mac with Premium.",
          "Cloud services such as OpenAI, Claude, OpenRouter, and Meta with Muse Spark run under your own account with that provider. The Meta API key is shared with Meta speech recognition. Add Writing Service connects another OpenAI-compatible service, also one on your local network.",
          "Swipe the row of a local model to pause or remove its download.",
          "Use No Writing Service keeps dictation and translation available.",
        ],
        callout: {
          title: "What a writing service receives",
          description:
            "Local models and Apple Intelligence keep writing text on the device. A cloud service or a service on your local network receives only the text needed for the selected writing task, not audio, History, or the dictionary.",
        },
        tutorial: {
          slug: "compare-local-writing-models",
          link: "Compare the local writing models step by step",
        },
      },
      {
        title: "Format text without a recording",
        steps: [
          {
            title: "Tap Format Text",
            description:
              "The row is at the bottom of the Record tab while no recording is running.",
          },
          {
            title: "Choose the format",
            description:
              "The Format row shows the selected format. Your choice also applies to the next recording.",
          },
          {
            title: "Paste or type the text",
            description:
              "The line below the field counts the characters and tells you when a text is too long.",
          },
          {
            title: "Tap Format",
            description:
              "The result appears as it does after a recording. With Dictation selected, the button reads Save and the text stays unchanged.",
          },
        ],
        bullets: [
          "History lists the entry with the source Text Input and without audio.",
          "Apply Another Format works on the same text afterwards.",
          "Typed text needs no speech recognition. A format that rewrites text needs a writing service.",
        ],
      },
      {
        title: "Transcribe and write with your Mac",
        paragraphs: [
          "With Premium, a paired Mac can transcribe your recordings, write for your formats with its language models, and run its text-processing workflows. This requires TypeWhisper for Mac 1.8 or later on the same local network and access to Premium features on both devices. The iOS overview shows the pairing steps.",
        ],
        bullets: [
          "Pair under Settings > Premium > Mac or under Settings > Speech Recognition > On Your Mac.",
          "Scan QR Code pairs without comparing a code. TypeWhisper for Mac 1.9 or later shows the QR code when you start pairing there. TypeWhisper asks for camera access the first time you scan.",
          "With an earlier Mac version, or if you cannot scan, choose the Mac under Macs on This Network and confirm the six-digit code on both devices.",
          "If the section On Your Apple Account appears, tap a Mac there to pair without a code. It lists Macs signed in to the same Apple Account when iCloud Keychain is on and automatic pairing is allowed in TypeWhisper on the Mac. TypeWhisper for Mac does not offer automatic pairing up to version 1.9, so the section stays hidden for now and you pair with the QR code.",
          "Use for Speech Recognition sends recordings encrypted to the Mac over the local network. Under Model on the Mac, choose a model or As Selected on the Mac.",
          "When Not Reachable decides which model takes over while the Mac cannot be reached. Automatic picks one that is set up on your device. The result and the keyboard then name the model that transcribed instead of your Mac.",
          "Use for Writing sets up the Mac as a writing service. Each workflow on the Mac also appears as a format at the end of your formats.",
          "Files you share to TypeWhisper from another app are always transcribed on the device.",
        ],
      },
      {
        title: "Punctuation, paragraphs, and greetings",
        paragraphs: [
          "These options shape dictated text on the device before a format is applied. They need no writing service.",
        ],
        bullets: [
          "Spoken Punctuation under Settings > Smart Formatting inserts the mark or line break when you say “comma”, “period”, “question mark”, “new line”, or “new paragraph”. It works in English and German and is off by default, because phrases like “a new line of products” would change too.",
          "Remove Comma Between Greeting and Name in the same place writes “Hi, Anna” as “Hi Anna” when a dictated line starts with an English or German greeting and a name. It is on by default. Sentences such as “Hi, how are you” keep their comma.",
          "Put Greeting and Sign-Off on Their Own Lines in the same place lays out a dictated message like an email. “Hi Anna,” gets its own line with a blank line after it, and “Best regards, Paul” ends the message on two lines. It works in English, German, Spanish, French, and Italian and is off by default.",
          "New Paragraph After Pauses under Settings > General starts a new paragraph in recordings and imported files where you pause for two seconds or more after a sentence. It is on by default. Keyboard dictation stays as it is.",
          "A format keeps the language you dictate in unless its Output Language says otherwise. If a writing service changes the language anyway, TypeWhisper says so and keeps your text.",
          "The Email format greets and signs only with names you dictated.",
        ],
      },
    ],
    next: "files-history-and-inbox",
  },
  "files-history-and-inbox": {
    eyebrow: "Capture and review",
    title: "Files, History, and Capture Inbox",
    description:
      "Transcribe audio and video files, share files to TypeWhisper, search and filter History, transcribe a recording again, ask questions about all your recordings, detect speakers, and work through the Inbox.",
    intro:
      "History is the complete archive on the History tab. Capture Inbox, shown as Inbox in the app, is the focused queue for recordings that arrive from another entry point or still need your attention.",
    sections: [
      {
        title: "Transcribe an audio or video file",
        steps: [
          {
            title: "Open File Transcription",
            description:
              "Tap Transcribe File at the bottom of the Record tab, or go to Settings > File Transcription, and tap Add Audio or Video Files. The Transcribe Audio File action in Shortcuts works too.",
          },
          {
            title: "Choose the settings",
            description:
              "Set Language, Format, Speech Recognition, and Writing Service for these files. With Premium, Detect Speakers shows the transcript by speaker.",
          },
          {
            title: "Tap Transcribe All",
            description:
              "Files stay queued until they finish or you remove them. If processing is interrupted, open TypeWhisper and tap Resume.",
          },
          {
            title: "Open the result",
            description:
              "A finished file offers Open in History, Copy, and Share. Copy All Text collects every result.",
          },
        ],
        bullets: [
          "Transcribe Again runs a finished file once more with the current format and models and adds a second entry to History. That way you can compare two speech recognition or writing models on the same recording. For an entry that is already in History, Transcribe Again in the entry's menu keeps all versions in one entry.",
          "Ogg Opus voice notes, including those from WhatsApp, can be imported.",
          "Files you add here keep their audio until you remove them or tap Reset.",
        ],
      },
      {
        title: "Share files to TypeWhisper",
        bullets: [
          "Share an audio or video file from another app, for example a voice note, and choose TypeWhisper in the share sheet.",
          "The file is saved to a queue. Open TypeWhisper to transcribe it.",
          "Shared files are transcribed on the device. You can apply a format afterwards in History.",
          "The queue under Settings > File Transcription shows the progress and picks up again after an interruption.",
          "A shared file can be up to 2 GB.",
        ],
      },
      {
        title: "Use History as the source of truth",
        bullets: [
          "Search past transcription text.",
          "Filter by source and format, and browse entries by the device that created them.",
          "Open an entry to compare Result and Original, play the audio, or have the text read aloud.",
          "The menu of an entry offers Copy, Share, Read Aloud, Share with Timecodes, Ask About Transcript, Apply Another Format, Transcribe Again, Add Recording, Recording Info, and Delete.",
          "Share with Timecodes shares the transcript as subtitles with timecodes, as an .srt or .vtt file, with speaker names when speakers were detected. It appears for entries whose transcript has word times or speakers.",
          "Recordings and imported files start a new paragraph where you pause for two seconds or more after a sentence. New Paragraph After Pauses under Settings > General turns this off.",
          "For dictations in the app and in the keyboard, the header of an entry shows how long the transcript took after you stopped, for example Stop to transcript 1.2s.",
          "Edit the result or the original.",
          "Entries from Format Text have the source Text Input and no audio.",
          "Playback and Read Aloud can use AirPlay, Bluetooth, or the speaker through Apple's audio route picker.",
          "Read Aloud uses the voices installed on your device. Reading Speed and Voices are under Settings > General.",
          "Audio and Transcripts under Settings > General > Recording Storage decide how long new recordings are kept.",
        ],
        image: {
          path: "/screenshots/ios/04-history.png",
          alt: "TypeWhisper History with entries from iPhone, Mac, Apple Watch, and the keyboard",
          layout: "phone",
        },
      },
      {
        title: "Transcribe a recording again",
        paragraphs: [
          "Transcribe Again runs a saved recording once more with other settings. You compare the new result with the current text and keep the one you prefer. It does not need Premium.",
        ],
        steps: [
          {
            title: "Open the entry",
            description:
              "In History, open an entry with audio, tap … and choose Transcribe Again.",
          },
          {
            title: "Choose the settings",
            description:
              "Under Settings for the New Run, pick another Speech Recognition, Language, or Format.",
          },
          {
            title: "Allow cloud processing when needed",
            description:
              "If the run sends audio or text to a cloud service, the note below the switch says where. Turn on Allow for This Run to continue. Cloud providers may charge for usage.",
          },
          {
            title: "Run and compare",
            description:
              "Tap Transcribe Again. The new result appears right below the settings, with Use This Result, Copy Text, and Delete Version above its text. Text in Use follows below it. With several results, Compare With chooses the one you see.",
          },
          {
            title: "Keep the result you prefer",
            description:
              "Tap Use This Result. The current text stays as a version. To switch back, open Transcribe Again once more and use First Transcription or an earlier result the same way.",
          },
        ],
        bullets: [
          "Saved versions stay on this device until you delete them or the entry is deleted. Delete Version removes one.",
          "Only the text in use is searched, exported, and synced. With History sync, your other devices show the text you chose.",
          "Running again does not count as a new dictation.",
          "With a format, the new run translates only when the format's Output Language asks for it.",
          "For an entry without audio, Compare Versions in the same menu shows the versions it already has.",
        ],
      },
      {
        title: "Ask questions about your History with Premium",
        paragraphs: [
          "Ask History answers questions about all your recordings, for example “What did I agree with the print shop last week?” TypeWhisper finds the matching passages on your device, your selected writing service answers, and each answer lists its sources.",
        ],
        steps: [
          {
            title: "Open Ask History",
            description:
              "In History, tap Ask. The menu at the top chooses what to ask about: All History, Last 7 Days, Last 30 Days, or This Year.",
          },
          {
            title: "Ask typed or by voice",
            description:
              "Type your question, or tap the microphone in the empty field, ask aloud, and tap the arrow. A spoken question is asked right away and does not create a History entry.",
          },
          {
            title: "Check the sources",
            description:
              "Numbers like [1] in the answer and the sources below it open the recording they come from. Ask follow-up questions in the same conversation.",
          },
          {
            title: "Allow a cloud writing service once",
            description:
              "With a cloud writing service, Ask History asks once before it sends your question and the matching excerpts. Audio, the rest of your History, the dictionary, statistics, and device identifiers are not sent.",
          },
        ],
        bullets: [
          "Select entries in History and tap Ask to ask about only those, up to 50 at a time.",
          "While a filter is set in History, the menu at the top also offers Current Filters. While the Inbox holds open items, it also offers Inbox.",
          "When your search text in History reads like a question, History offers to ask it in Ask History.",
          "Conversations are saved. The clock button lists them, and New Conversation starts a fresh one. With History sync, they also appear on your other iPhone and iPad, and a conversation you delete is deleted there too.",
          "Delete All Conversations under Settings > Ask History removes the saved conversations and keeps your recordings. Deleting your whole History with Delete All History removes the conversations as well.",
          "For questions worded differently from what you said, download the optional search model under Settings > Ask History. Set Semantic Search to TypeWhisper Search Model and tap Download Search Model. It is a one-time download of about 334 MB. Until it is prepared, answers use full-text search.",
          "The search index and the search model stay on this device and are neither backed up nor synced.",
          "Without a writing service, Ask History shows the passages it finds. Choose one under Settings > Writing Services to get answers.",
          "Siri answers too: say “Ask TypeWhisper about my recordings” to hear a short answer. The question is saved in Ask History.",
        ],
      },
      {
        title: "Speakers, questions, and corrections with Premium",
        bullets: [
          "Detect Speakers separates speakers on the device after transcription. Turn it on for a format under Advanced, in File Transcription, or start it from the menu of a History entry. Meeting Notes detects speakers by default.",
          "Name Speakers gives the speakers names. In the transcript you can assign a turn to another speaker or split it.",
          "Recognize Voice in Future Recordings saves a voice profile that suggests the name in later recordings. Voice profiles stay on the device, are not synced, and contain no audio. You manage them under Settings > Voice Profiles.",
          "On iOS and iPadOS 26 and later, speaker detection keeps running after you leave the app, and a Live Activity shows Detecting Speakers… with the progress. The recording's page shows the same progress. If you stop it in the Live Activity, the audio stays for another try. On earlier versions, it continues when you open TypeWhisper again.",
          "Similar voices and overlapping speech can lead to wrong assignments, which you correct in the transcript.",
          "Ask About Transcript answers questions about a single recording with your selected writing service. It has the same layout as Ask History, and you can ask by voice there too. The chat shows where text is sent and is not saved.",
          "Select misrecognized text in a transcript and choose Create Correction to add a dictionary correction for future transcriptions. The saved transcript stays unchanged.",
        ],
      },
      {
        title: "Work through Capture Inbox",
        paragraphs: [
          "Quick Dictations, Apple Watch recordings, calendar drafts, failed captures, and recordings that were cut off because TypeWhisper ended appear in Inbox. A badge and optional private notification make new results visible without mixing them into an unfiltered list.",
          "On iPad, the sidebar separates Inbox, all History, and device sources. Select an item to review it or to fix a failed processing route. A finished Quick Dictation or Watch recording leaves the Inbox once you have opened it. A calendar draft stays until you add the event or discard the draft.",
        ],
        image: {
          path: "/screenshots/ios/ipad/03-inbox.png",
          alt: "An entry from Capture Inbox opened on iPad",
          layout: "tablet",
        },
      },
    ],
    next: "dictionary-and-snippets",
  },
  "dictionary-and-snippets": {
    eyebrow: "Reusable language",
    title: "Dictionary and snippets",
    description:
      "Teach TypeWhisper names and specialist terms, add trusted corrections, expand short triggers into reusable text with live placeholders, and insert emoji by name, after dictation and in the keyboard.",
    intro:
      "The dictionary improves recurring vocabulary. Snippets replace a short spoken or typed trigger with a longer block of text.",
    sections: [
      {
        title: "Build your personal dictionary",
        steps: [
          {
            title: "Add a term",
            description:
              "On the Dictionary tab, open Terms and add a name, product, abbreviation, or specialist term that speech recognition should know.",
          },
          {
            title: "Add a correction when needed",
            description:
              "Under Corrections, map a recurring wrong form to the exact text you want TypeWhisper to use.",
          },
          {
            title: "Test with the active engine",
            description:
              "Local engines differ in vocabulary support. Run a short test and adjust recognition strength or the correction when available.",
          },
        ],
        bullets: [
          "With Premium, select misrecognized text in a transcript and choose Create Correction.",
          "With Premium, Learn Typed Words under Settings > Keyboard > Typing adds an unfamiliar word once you have typed it three times within a month with the TypeWhisper keyboard. Words that look like typos are skipped.",
          "Names from Contacts on the Dictionary tab adds the first names, last names, nicknames, and company names of your contacts to Terms. iOS asks for access on the first import. TypeWhisper reads only these names, never phone numbers or email addresses. Include Company Names and Update When TypeWhisper Starts are options there, and Remove Imported Names deletes the imported names again.",
          "In Terms, Auto-learned and From Contacts mark where a term came from. Speech recognition takes a limited number of terms. Terms you added come first, then auto-learned terms, then names from Contacts, newest first. When not every term fits, the list says how many are used.",
          "With an email address as a term, TypeWhisper writes the spoken address as an address. With anna@examplelabs.com in Terms, “Anna at Example Labs dot com” becomes anna@examplelabs.com. You have to speak the whole address.",
          "Cohere Transcribe 2 and Transcribe 2 Nano write your terms the way you saved them, including rare names they hear differently.",
        ],
        image: {
          path: "/screenshots/ios/06-dictionary.png",
          alt: "Terms in the TypeWhisper dictionary with names from Contacts on iPhone",
          layout: "phone",
        },
      },
      {
        title: "Create a snippet",
        steps: [
          {
            title: "Choose a memorable trigger",
            description:
              "Open Settings > Snippets and tap Create Snippet. Use a short phrase that is unlikely to occur accidentally, such as meeting link or support signature.",
          },
          {
            title: "Write the replacement",
            description:
              "Enter the complete text and decide whether matching should be Case Sensitive.",
          },
          {
            title: "Insert dynamic values",
            description:
              "Add date, time, date and time, or clipboard placeholders from the editor chips.",
          },
          {
            title: "Use it after dictation",
            description:
              "Say the trigger. TypeWhisper expands it after transcription.",
          },
        ],
        bullets: [
          "In the TypeWhisper keyboard, type the trigger and a space or return to insert the snippet. Delete right after to get the trigger back.",
          "Snippets under Tools in the keyboard lists your snippets.",
          "Expand Snippets While Typing under Settings > Keyboard > Typing turns the replacement while typing on or off.",
          "A snippet with the clipboard placeholder that reached this device through sync inserts your clipboard only after you tap Allow Clipboard on it under Settings > Snippets. Until then, the placeholder stays in the text as written.",
        ],
        code: [
          "{{DATE}}",
          "{{TIME}}",
          "{{DATETIME}}",
          "{{CLIPBOARD}}",
          "{{DATE:yyyy-MM-dd}}",
        ],
      },
      {
        title: "Sync only when you want to",
        paragraphs: [
          "Dictionary and snippets work locally without an account or subscription. Premium can sync them between your TypeWhisper installations through Automatic iCloud or a cloud folder selected with Apple's Files picker. Sync does not need a TypeWhisper account.",
        ],
      },
      {
        title: "Import and export the dictionary",
        steps: [
          {
            title: "Open the menu in the Dictionary tab",
            description:
              "Tap the menu at the top right and choose Import from Another App.",
          },
          {
            title: "Choose the file",
            description:
              "TypeWhisper reads TypeWhisper JSON, compatible JSON, Wispr Flow-compatible CSV, and plain text lists.",
          },
          {
            title: "Check the preview",
            description:
              "The preview shows the detected format, the terms and corrections that are ready to import, duplicates, invalid rows, and the first entries.",
          },
          {
            title: "Import",
            description:
              "Existing entries and duplicates stay unchanged. The import runs entirely on the device.",
          },
        ],
        bullets: [
          "Export Dictionary in the same menu saves your entries as a JSON file.",
          "Delete Entire Dictionary removes all terms and corrections. With Premium sync turned on, the deletion syncs to your other devices.",
        ],
      },
      {
        title: "Insert emoji by name",
        paragraphs: [
          "While dictating, say an emoji name followed by “emoji”, for example “thumbs up emoji” for 👍 or “red heart emoji” for ❤️. TypeWhisper puts the emoji in place of the words.",
        ],
        bullets: [
          "Emoji names work in English and German, in the app and with the keyboard.",
          "Supported Emoji under Settings > Smart Formatting lists the names you can say.",
          "Turn off Emoji by Name there if the words should stay as you said them.",
        ],
      },
    ],
    next: "watch-and-shortcuts",
  },
  "watch-and-shortcuts": {
    eyebrow: "Capture without opening the app first",
    title: "Apple Watch, Shortcuts, widgets, and Action Button",
    description:
      "Record from your wrist and follow each recording, save Quick Dictations to Inbox, build automations from the TypeWhisper actions, and use Siri, CarPlay, and widgets.",
    intro:
      "TypeWhisper can start from the Apple Watch, Control Center, a Shortcut, Siri, a widget, or the Action Button. Background results are collected in Capture Inbox for later review.",
    sections: [
      {
        title: "Record from Apple Watch",
        steps: [
          {
            title: "Open TypeWhisper on the Watch",
            description:
              "Tap the profile or turn the Digital Crown to switch it. The Watch lists the formats from your iPhone as Profiles.",
          },
          {
            title: "Start and stop on your wrist",
            description:
              "The timer and waveform show the active capture. On supported models, double tap starts and stops the recording.",
          },
          {
            title: "Follow the transfer",
            description:
              "Each recording shows its status with haptics at every step: Waiting for iPhone, Transferring, Transcribing on iPhone, and Transcription ready. While your iPhone receives or transcribes a recording, the status symbol pulses.",
          },
          {
            title: "Review the result",
            description:
              "Open a transcription under Recent on the Watch to read it, have it read aloud, or share it. On the iPhone, open the notification or Capture Inbox to check the transcript or retry a failed route.",
          },
        ],
      },
      {
        title: "Available Shortcuts actions",
        bullets: [
          "Quick Dictation starts or stops a capture and saves the result to Inbox.",
          "Start Recording, Stop Recording, and Pause or Resume Recording control the active capture.",
          "Transcribe Audio File sends a selected file through TypeWhisper.",
          "Get Last Transcription returns the latest text to the next Shortcut action.",
          "Copy Last Transcription places the latest result on the clipboard.",
          "With Premium, Ask About Last Recording answers a question about your latest recording.",
          "With Premium, Ask About My Recordings answers a question about all your recordings. The answer is read aloud and saved in Ask History.",
          "Quick Dictation and Start Recording accept a language, a format, and a translation target.",
        ],
        callout: {
          title: "Action Button",
          description:
            "Create a Shortcut that runs Quick Dictation, then assign that Shortcut to the Action Button in iOS Settings. The same action can be placed in supported widgets.",
        },
      },
      {
        title: "Complications, Smart Stack, and Control Center on the Watch",
        image: {
          path: "/screenshots/ios/watch/02-recording.png",
          alt: "TypeWhisper recording in progress on Apple Watch",
          layout: "wide",
        },
        bullets: [
          "The Record complication starts a recording from the watch face.",
          "The Latest Transcription widget shows your newest transcription in the Smart Stack.",
          "On watchOS 26, you can add a Start Recording control to Control Center on the Watch.",
          "Private notifications can tell you when a Watch or Quick Dictation finishes processing.",
          "If a transfer is delayed, keep the devices connected and open TypeWhisper on the iPhone.",
        ],
      },
      {
        title: "Start from Control Center or the Action Button",
        paragraphs: [
          "The Start Recording control starts a new TypeWhisper recording, also when TypeWhisper is not open. TypeWhisper lists the same steps under Settings > Control Center & Action Button.",
        ],
        steps: [
          {
            title: "Add the control to Control Center",
            description:
              "Open Control Center and tap the add button. Tap Add a Control, search for TypeWhisper, then choose Start Recording.",
          },
          {
            title: "Assign it to the Action Button",
            description:
              "In iOS Settings, open Action Button and swipe to Controls. Choose Start Recording from TypeWhisper. This works on supported iPhone models.",
          },
        ],
      },
      {
        title: "Siri, CarPlay, and widgets",
        bullets: [
          "Siri reads your latest note aloud, for example with “Read my latest note from TypeWhisper”.",
          "With Premium, Siri answers questions about your last recording, for example with “Ask TypeWhisper about my last recording”. The answer is read aloud and nothing is saved.",
          "With Premium, Siri also answers questions about all your recordings, for example with “Ask TypeWhisper about my recordings”. You hear a short answer, and the question is saved in Ask History.",
          "While your iPhone is locked, Siri and Shortcuts do not read, copy, or answer questions about your recordings and do not stop a recording. Allow Siri While Locked under Settings > General > Siri and Shortcuts turns this on for hands-free use, for example in the car. Anyone near the locked device can then do the same.",
          "“Pause TypeWhisper” and “Resume TypeWhisper” pause or resume a running recording.",
          "In CarPlay, a running recording shows buttons to pause and stop it.",
          "The Quick Capture widget captures a thought on the Home Screen, shows your Inbox, and marks items as done.",
          "During a recording on iPhone, the Lock Screen and the Dynamic Island show the waveform. With Live Text Outside the App under Settings > General, the latest live transcript can appear there too. On the Lock Screen, iOS can hide it where it hides private content.",
        ],
      },
    ],
    next: "privacy-and-premium",
  },
  "privacy-and-premium": {
    eyebrow: "Control and ownership",
    title: "Privacy, cloud providers, and Premium",
    description:
      "Understand what stays on the device, what Local Only turns off, what a selected provider or your Mac receives, why keyboard Full Access is needed, which features require Premium, and how to buy, restore, or redeem it.",
    intro:
      "Core local dictation, dictionary, snippets, and the keyboard do not require an account or subscription. Cloud processing and Premium are optional layers with separate data paths.",
    sections: [
      {
        title: "What stays local",
        bullets: [
          "On-device engines process recording audio on the iPhone or iPad.",
          "Apple Intelligence and downloaded writing models process writing text entirely on the device.",
          "TypeWhisper does not include advertising or third-party tracking.",
          "Local History, dictionary, snippets, formats, and model files remain in the app's storage unless you enable an export or sync feature.",
          "Voice profiles and statistics stay on the device that created them.",
          "Ask History searches your History on the device. The search index and the optional search model stay on the device and are neither backed up nor synced.",
          "Normal keyboard typing works without Full Access.",
          "What the keyboard learns from your typing, such as where your taps land and which words you keep, stays on the device.",
          "Names from Contacts reads only the names, nicknames, and company names of the contacts you share with TypeWhisper. Phone numbers, email addresses, and other details are never read, and the keyboard never accesses Contacts. Imported names are Dictionary terms. Like your other terms, they sync with Premium sync, and a cloud speech service you select can receive them as vocabulary hints.",
          "Local Only under Settings > General > Privacy turns off cloud speech recognition and writing services that send text to a server. Audio and text then stay on the device, your paired Mac, and your local network. If your organization manages this setting, you cannot change it.",
          "An organization that manages your device can turn off cloud speech recognition, writing services, and Ask History. In the App Store for mainland China, writing services, Ask History, and cloud speech recognition are not available. Speech recognition on the device and on your paired Mac keeps working in both cases.",
          "A result that TypeWhisper copies to the clipboard by itself after a recording stays on the device and is not passed on through Universal Clipboard.",
        ],
      },
      {
        title: "When data leaves the device",
        bullets: [
          "A cloud speech engine receives audio only when you configure and select that provider.",
          "A cloud writing provider receives the text required for the writing action you run.",
          "With a paired Mac, TypeWhisper sends recordings and writing text encrypted to your paired Mac over the local network. Models selected on the Mac may use the cloud providers configured there.",
          "Ask About Transcript sends the transcript and your questions to your selected writing service only when you send a question.",
          "Ask History sends your question and the matching excerpts to your selected writing service for each question, unless that service runs on the device. A cloud writing service asks once before the first question. Audio, the rest of your History, the dictionary, statistics, and device identifiers are not sent.",
          "Keyboard Full Access lets the keyboard and the TypeWhisper app share the short-lived recording state and result. With Record in the Keyboard, which is on by default, the keyboard records and transcribes by itself with the speech recognition you selected. Otherwise the app records. A cloud service receives the audio only when you chose one.",
          "Sync with iCloud Keychain under Settings > General is off by default. When it is on, the API keys of the built-in providers sync through iCloud Keychain, which is end-to-end encrypted, so only devices signed in to your Apple Account can read them. Keys for servers you add yourself stay on this device. With Local Only or on a device managed by an organization, API keys stay on this device.",
          "Premium entitlement requests carry account, device, and purchase status, not dictionary or snippet contents.",
        ],
      },
      {
        title: "What Premium adds",
        bullets: [
          "Improve a fresh transcript and teach TypeWhisper trusted corrections.",
          "Create reviewable email drafts with a subject and body, and calendar events that you check before saving.",
          "Ask About Transcript answers questions about a recording with your selected writing service.",
          "Ask History answers questions about all your recordings with their sources, also through Siri, and keeps the conversations.",
          "Type as You Speak shows your words in the text field while you dictate with the keyboard. The faster Metal engine runs Transcribe 2 Nano in the keyboard. Dictating right in the keyboard is free.",
          "Use Your Mac transcribes and writes with the models and workflows on your paired Mac. It requires TypeWhisper for Mac 1.8 or later on the same local network and access to Premium features on both devices.",
          "Separate speakers on the device, name them, and save optional local voice profiles.",
          "See your words on the Record tab while you record with Parakeet, Transcribe 2, WhisperKit, or Live Local, and copy the live transcript at any time.",
          "Create dictionary corrections from selected transcript text, and let the keyboard learn the words you type.",
          "Sync dictionary entries and snippets between your iPhone and iPad installations.",
          "Optionally sync History and Inbox text and metadata, together with your Ask History conversations. Audio sync applies only to new entries after you enable it.",
        ],
        callout: {
          title: "Your selected cloud location",
          description:
            "Choose Automatic iCloud or a folder through Apple's Files picker. Synced content transfers through that location and does not pass through the TypeWhisper entitlement service.",
        },
      },
      {
        title: "Enable or remove sync",
        steps: [
          {
            title: "Open Settings > Premium",
            description:
              "Sync needs Premium access through an App Store purchase, a restored purchase, or a connected license. Sync itself needs no sign-in, because it runs through your iCloud or the folder you choose.",
          },
          {
            title: "Choose the sync mode",
            description:
              "Set Mode to Automatic iCloud, Cloud Folder, or Off. For Cloud Folder, tap Choose Cloud Folder.",
          },
          {
            title: "Choose History and audio scope",
            description:
              "Sync History & Inbox is optional and adds your existing text. Saved Ask History conversations sync while it is on. Sync Audio for New Entries affects only entries created after you turn it on.",
          },
          {
            title: "Check devices and sync",
            description:
              "Devices lists the devices that have synced. Sync Now starts a sync right away. When a sync takes longer, a bar shows its progress.",
          },
          {
            title: "Confirm a different Apple Account",
            description:
              "If this device is signed in to a different Apple Account than before, TypeWhisper asks Sync with this account? before it uploads anything. Sync merges your entries with the ones in that iCloud. Turn Off stops sync on this device.",
          },
          {
            title: "Review large deletions",
            description:
              "If another device deleted more items than usual, sync deletes nothing on this device and shows Review Deletions with the number of recordings, dictionary entries, snippets, and conversations. Delete on This Device applies the deletions. Keep Everything keeps the items and syncs them back to your other devices.",
          },
          {
            title: "Disconnect or delete the sync folder",
            description:
              "Disconnect Folder removes the folder selection. Delete Private Sync Folder deletes TypeWhisper's sync data, including synced Ask History conversations, from the selected cloud location and turns sync off on this device. Local dictionary entries, snippets, and conversations stay on the current device. Turn sync back on to upload them again.",
          },
        ],
      },
      {
        title: "Buy, restore, or redeem Premium",
        bullets: [
          "Open Settings > Premium. You buy Premium there without an account. Premium access works on iPhone and iPad.",
          "The Premium page shows the monthly subscription and the Lifetime purchase with their current App Store prices. The monthly button names the price per month.",
          "Connect your devices is an optional step below the offers. Sign in with Apple there to keep Premium available on your other devices and to connect an existing TypeWhisper license.",
          "Restore App Store Purchase brings back an earlier purchase.",
          "Redeem Code opens the App Store sheet for an offer code.",
          "Connect Existing TypeWhisper License activates this iPhone or iPad as one device of a license you already own. You enter the license key only on a secure TypeWhisper web page.",
          "While you are signed in, Account offers Sign Out and Delete TypeWhisper Account. Deleting the account removes the account and entitlement link. Local entries and private cloud files are not deleted, and an App Store purchase stays active.",
        ],
      },
    ],
    next: "troubleshooting",
  },
  troubleshooting: {
    eyebrow: "Solve the common cases",
    title: "Troubleshooting iPhone, iPad, keyboard, and Watch",
    description:
      "Fix missing permissions, model downloads and preparation, the keyboard return flow, recording in the keyboard, hardware keyboards on iPad, Watch transfers, Ask History, cloud providers, and Premium sync.",
    intro:
      "Start with the exact entry point that failed. A recording in the app, keyboard dictation, Watch transfer, file import, and sync each have a different dependency.",
    sections: [
      {
        title: "The App Store download does not work",
        paragraphs: [
          "Open the official App Store product page from the iOS overview. If the download is unavailable, confirm that the device runs iOS 18 or iPadOS 18 or later, check that you are signed in to the App Store, and retry. Include Apple's exact message when contacting support.",
        ],
      },
      {
        title: "Recording or local transcription does not start",
        bullets: [
          "Open iOS Settings > Privacy & Security > Microphone and confirm TypeWhisper is enabled.",
          "If you selected Apple Speech, confirm Speech Recognition permission is enabled too.",
          "Open Settings > Speech Recognition in TypeWhisper and confirm the selected local model finished downloading and preparing.",
          "Check available device storage and retry a paused or failed model download on a reliable connection.",
          "Fast Local needs at least 4 GB of memory and Live Local at least 6 GB. On devices with less, the app says so instead of loading the model.",
          "If iOS closed TypeWhisper while a local model was being prepared, the app explains the likely cause and does not load that model again on its own. Try again under Settings > Speech Recognition, or choose Apple Speech.",
          "Disconnect an unexpected Bluetooth audio route or select the intended microphone, then run a short test.",
        ],
      },
      {
        title: "Speech recognition or the keyboard seems stuck on preparing",
        bullets: [
          "The first preparation of a local speech model can take a few minutes, longer on iPad. It happens once more after an update of TypeWhisper or iOS. Later starts are much faster.",
          "Open TypeWhisper and keep it open until Preparing speech recognition… is done. While the model loads, the Record tab and Settings > Speech Recognition show the current step.",
          "You can record in the meantime. If you stop before speech recognition is ready, the entry waits in History and gets its text there. The keyboard shows Speech recognition is still loading… until it can transcribe.",
          "Run a short recording in the app first, then dictate from the keyboard.",
          "If you need text right away, choose Apple Speech, which needs no download.",
        ],
      },
      {
        title: "The keyboard is missing or does not insert text",
        bullets: [
          "Add TypeWhisper under Settings > General > Keyboard > Keyboards > Add New Keyboard, or tap Open Settings under Settings > Keyboard in TypeWhisper.",
          "Enable Allow Full Access for voice dictation and the shared result path.",
          "Settings > Keyboard in TypeWhisper shows what is missing, and Set Up Keyboard takes you through the steps. Keyboard is off means that TypeWhisper is not turned on under Keyboards in iOS Settings, and Full Access is off that Allow Full Access is not on yet. If it shows Waiting for the keyboard, open the TypeWhisper keyboard once, for example in the field Try the keyboard here.",
          "Open the main app once, complete its microphone and speech permissions, and run a test recording there.",
          "Use a normal text field for testing. iOS does not allow third-party keyboards in some secure fields.",
          "When TypeWhisper opens for a dictation, return with the hint Swipe up, then left or through the previous-app link, and keep the TypeWhisper keyboard selected until insertion finishes.",
          "A format marked Setup Required in the keyboard needs speech recognition or a writing service first.",
        ],
      },
      {
        title: "The keyboard still opens TypeWhisper",
        bullets: [
          "Check that Record in the Keyboard is on under Settings > Keyboard > Keyboard Dictation. It does not need Premium.",
          "It works with Apple Speech, Fast Local, Fast Local Ultra, Fluid Speech Pro, Cohere Transcribe 2 Nano, and cloud services with a saved API key, and with Premium also with Live Local. WhisperKit, the other Cohere Transcribe models, and your Mac open the app. A format with its own speech recognition under Advanced uses that one.",
          "Live Local opens the app until its model for the dictation language is prepared for the keyboard. Transcribe 2 Nano needs its keyboard copy, which you find in the settings of the Cohere Transcribe models under Settings > Speech Recognition, in the section Nano in the Keyboard.",
          "While TypeWhisper is still ready from an earlier dictation, the app records without a switch.",
          "If the keyboard cannot start recording, TypeWhisper opens and records instead. Check that TypeWhisper has microphone access under iOS Settings > Privacy & Security > Microphone and that Allow Full Access is on.",
        ],
      },
      {
        title: "The keyboard is missing next to a Magic Keyboard",
        bullets: [
          "iPadOS hides third-party keyboards while a hardware keyboard is attached.",
          "Turn on the onscreen keyboard under Settings > Accessibility > Touch > AssistiveTouch. The TypeWhisper keyboard then appears next to the hardware keyboard.",
          "With a hardware keyboard connected, the TypeWhisper keyboard shows only its tools. To keep the letter keys, turn off Tools Only with Hardware Keyboard under Settings > Keyboard > Keyboard Mode.",
          "To hide the TypeWhisper keyboard on iPad, tap the key at the bottom right.",
        ],
      },
      {
        title: "A Watch or Quick Dictation is stuck in Inbox",
        bullets: [
          "Keep the iPhone and Watch connected by Bluetooth or Wi-Fi and open TypeWhisper on the iPhone.",
          "Check free storage on the Watch before starting another long recording.",
          "Open the Inbox item to see whether recording transfer or transcription failed, then retry the failed step.",
          "Enable TypeWhisper notifications if you want a private alert when background processing completes.",
        ],
      },
      {
        title: "Ask History finds nothing or does not answer",
        bullets: [
          "Ask History needs Premium.",
          "Without a writing service, Ask History shows only the passages it finds. Choose a writing service under Settings > Writing Services.",
          "With a cloud writing service, tap Allow Ask History and confirm, so that your question and the matching excerpts may be sent.",
          "The first time you open Ask History, TypeWhisper prepares your History for search. Wait until Preparing History… is done.",
          "If you word a question differently from what you said, download the search model under Settings > Ask History. Rebuild Index there builds the search index again.",
        ],
      },
      {
        title: "Cloud processing or Premium sync fails",
        bullets: [
          "Confirm the selected provider credential and network connection, then test with a short recording.",
          "If a cloud service fails, Apple Speech transcribes instead. The result in the app names the service and its error, for example that it rejected the API key. The keyboard shows a note such as “Apple Speech instead of ElevenLabs” with Configure, which opens the speech recognition settings.",
          "If cloud services are missing or cannot be selected, check whether Local Only is on under Settings > General > Privacy. An organization that manages your device and the App Store for mainland China turn them off too, and TypeWhisper then says so.",
          "If TypeWhisper reports that the API key was not sent, the server you added uses HTTP. Turn on Send API Key Without Encryption in that server's settings, or use an HTTPS address.",
          "Switch to an on-device engine to separate provider problems from microphone or model problems.",
          "To use your Mac, both devices need the same local network, TypeWhisper for Mac 1.8 or later, and access to Premium features. The Mac must allow paired devices.",
          "Scan QR Code needs TypeWhisper for Mac 1.9 or later and camera access for TypeWhisper. Without either, choose the Mac under Macs on This Network. If you removed this iPhone on the Mac, tap Forget This Mac and pair again.",
          "For Premium sync, confirm Premium access, the selected sync mode, and access to the chosen Files folder. Signing in with Apple is not required for sync.",
          "If older entries are missing on another device after you changed the sync folder in the past, open TypeWhisper 1.4 or later on the device that still has them. It checks this once after the update and sends what is missing.",
          "Use Sync Now after reconnecting the folder. Re-select a folder when iOS reports that access is no longer available.",
          "A folder from Nextcloud or a similar storage app that does not let other apps open its folders cannot hold the sync folder. TypeWhisper says so next to the folder row. Choose a folder in iCloud Drive, on this device, or in another storage app that supports folder access.",
          "If Settings > Premium shows Review Deletions, another device deleted more items than usual. Nothing is deleted on this device until you choose Delete on This Device or Keep Everything.",
        ],
        callout: {
          title: "Still stuck?",
          description:
            "Include the iOS version, device model, selected speech recognition and format, capture source, and the exact visible error when contacting hello@typewhisper.com.",
        },
      },
    ],
  },
};

const de: Record<IosDocSlug, IosDocPage> = {
  installation: {
    eyebrow: "iOS einrichten",
    title: "Installation und erste Einrichtung",
    description:
      "Voraussetzungen, geführte Einrichtung, Berechtigungen, Spracherkennung, die erste Modellvorbereitung und die nächsten Schritte für TypeWhisper auf iPhone und iPad.",
    intro:
      "TypeWhisper {iosVersion} ist für iPhone und iPad im App Store verfügbar. Diese Anleitung führt dich von der Installation über die geführte Einrichtung, Berechtigungen und Spracherkennung bis zur ersten Aufnahme.",
    sections: [
      {
        title: "Vor der Installation",
        bullets: [
          "iOS 18 oder iPadOS 18 oder neuer",
          "watchOS 11 oder neuer für die optionale Apple-Watch-App",
          "Genügend freier Speicher für heruntergeladene lokale Modelle",
          "Internetzugang für App- und Modell-Downloads sowie optionale Cloud-Anbieter",
        ],
        callout: {
          title: "Aktuelle Verfügbarkeit",
          description:
            "Lade TypeWhisper nur über die offizielle App-Store-Seite aus dieser Dokumentation. Installiere keine Builds oder Profile aus inoffiziellen Quellen.",
        },
      },
      {
        title: "Geführte Einrichtung abschließen",
        steps: [
          {
            title: "TypeWhisper öffnen",
            description:
              "Die geführte Einrichtung startet beim ersten Öffnen. Später gehst du sie über „Einrichtungsassistent erneut ausführen“ unter Einstellungen > Allgemein noch einmal durch.",
          },
          {
            title: "Mikrofon erlauben",
            description:
              "Der erste der vier Schritte erklärt, was TypeWhisper macht, und fragt nach dem Mikrofonzugriff. Jede Aufnahme braucht ihn.",
          },
          {
            title: "Spracherkennung wählen",
            description:
              "Unter „Gesprochene Sprache“ wählst du die Sprache, in der du diktierst. „Genau & offline“ lädt einmalig Cohere Transcribe 2 Nano, das danach auf deinem Gerät läuft. Für Sprachen, die Nano nicht abdeckt, heißt die Option „Schnell & offline“. „Apple-Spracherkennung“ ist in iOS und iPadOS eingebaut, braucht keinen Download und fragt nach dem Zugriff auf die Spracherkennung. Während ein Modell lädt, kannst du mit der Einrichtung weitermachen.",
          },
          {
            title: "Formate wählen",
            description:
              "„Diktat“ ist immer an. Schalte „Notiz“, „E-Mail“ und „Übersetzung“ ein oder aus und lege fest, ob die „Schnellkorrektur“ zusätzlich eine Taste über den Tasten bekommt. Zu jedem Format siehst du ein kurzes Beispiel. „E-Mail“ gehört zu Premium. Eingeschaltete Formate erscheinen im Tab „Aufnehmen“ und über den Tasten der TypeWhisper-Tastatur. Formate, die Text umschreiben, brauchen einen Schreibdienst. Den wählst du unter Einstellungen > Schreibdienste. Die Formate änderst du später unter Einstellungen > Intelligente Formatierung und Einstellungen > Tastatur > Obere Leiste.",
          },
          {
            title: "Testaufnahme machen",
            description:
              "Lies den Satz auf dem Bildschirm vor und prüfe den Text. Die Testaufnahme ist temporär und landet nicht im Verlauf.",
          },
        ],
        callout: {
          title: "Die erste Vorbereitung kann einige Minuten dauern",
          description:
            "Ein heruntergeladenes Sprachmodell wird vor der ersten Nutzung für dein Gerät vorbereitet und nach einem Update von TypeWhisper oder iOS noch einmal. In dieser Zeit zeigt die App „Spracherkennung wird vorbereitet …“ oder den aktuellen Ladeschritt. Das kann einige Minuten dauern, auf dem iPad länger. Lass TypeWhisper geöffnet, bis es fertig ist. Spätere Starts gehen deutlich schneller.",
        },
        image: {
          path: "/screenshots/ios/01-recording.png",
          alt: "TypeWhisper-Aufnahme mit Live-Transkription auf dem iPhone",
          layout: "phone",
        },
      },
      {
        title: "Optionale Einrichtung nach der ersten Aufnahme",
        bullets: [
          "Füge die TypeWhisper-Tastatur hinzu, wenn du in andere Apps diktieren möchtest. „Tastatur einrichten“ unter Einstellungen > Tastatur führt dich durch die Schritte.",
          "Installiere die Watch-App, wenn du Aufnahmen am Handgelenk starten möchtest.",
          "Füge „Aufnahme starten“ zum Kontrollzentrum hinzu oder weise es auf unterstützten iPhone-Modellen der Aktionstaste zu.",
          "Lege TypeWhisper-Aktionen in Kurzbefehle oder weise Schnelldiktat der Aktionstaste zu.",
          "Schalte unter Einstellungen > Allgemein „Erfahren, wenn Aufnahmen bereit sind“ ein, wenn du eine private Mitteilung möchtest, sobald ein Schnelldiktat oder eine Apple-Watch-Aufnahme fertig verarbeitet ist.",
          "Füge das Widget „Schnellaufnahme“ hinzu, um auf dem Home-Bildschirm einen Gedanken festzuhalten und deine Inbox abzuarbeiten.",
        ],
      },
      {
        title: "In der App zurechtfinden",
        bullets: [
          "Die vier Tabs heißen Verlauf, Wörterbuch, Aufnehmen und Einstellungen.",
          "Die Karte oben in den Einstellungen sagt dir, ob alles bereit ist. Bei „Bereit zum Diktieren“ steht dabei, ob auch die Tastatur funktioniert. Sonst nennt die Karte, was fehlt, und „Einrichtung abschließen“ bringt dich dorthin.",
          "Darunter sind die Einstellungen nach Themen geordnet: „Diktat“ mit Spracherkennung, Tastatur und „Kontrollzentrum & Aktionstaste“, „Schreiben“ mit „Intelligente Formatierung“, Schreibdiensten und Textbausteinen, „Aufnahmen“ mit Dateitranskription, „Fragen zum Verlauf“ und Statistiken sowie „App“ mit Allgemein, Darstellung und „Feedback senden“. Die Apple Watch erscheint unter „Diktat“, sobald eine gekoppelt ist, die Sprecherprofile mit Premium unter „Aufnahmen“.",
          "Unter Einstellungen > Allgemein findest du Eingabesprachen, Vorlesen, Flüstermodus, „Neuer Absatz nach Pausen“, Aufnahmespeicher, „Siri und Kurzbefehle“, „Datenschutz“ mit „Nur lokal“ und „API-Schlüssel“ mit „Mit iCloud-Schlüsselbund synchronisieren“.",
          "Ein Info-Symbol neben einer Einstellung öffnet ihre Erklärung.",
          "Einstellungen > Darstellung ändert Wellenform und Farbe im Tab „Aufnehmen“. Die Tastatur hat ihren eigenen „Tastaturstil“ unter Einstellungen > Tastatur > Darstellung.",
          "Einstellungen > Statistiken zeigt für einen Zeitraum aktive Tage, Serien, Transkriptionen, Wörter, Aufnahmezeit, durchschnittliche Wörter pro Minute und gesparte Zeit. Unter „Aktivität“ wechselst du zwischen „Wörter“ und „Aufnahmezeit“. Statistiken bleiben auf dem Gerät.",
          "„Neu in TypeWhisper“ unter Einstellungen > Allgemein zeigt die Highlights des letzten Updates noch einmal.",
          "„Feedback senden“ bereitet eine E-Mail vor, die du in deiner Mail-App noch bearbeiten kannst.",
        ],
      },
    ],
    next: "dictation-and-keyboard",
  },
  "dictation-and-keyboard": {
    eyebrow: "Tägliches Diktieren",
    title: "Diktat und Diktier-Tastatur",
    description:
      "In TypeWhisper aufnehmen, die Tastatur hinzufügen, in andere Apps diktieren, direkt in der Tastatur aufnehmen, die Tastatur bereit halten und sie auf dem iPad neben einer Hardware-Tastatur nutzen.",
    intro:
      "Du kannst direkt in TypeWhisper diktieren oder die TypeWhisper-Tastatur in einer anderen App verwenden. Die Tastatur nimmt selbst auf und transkribiert, und du bleibst in deiner App. Das ist kostenlos. Mit Premium erscheinen deine Wörter außerdem schon beim Sprechen im Textfeld.",
    sections: [
      {
        title: "In der App aufnehmen",
        steps: [
          {
            title: "Format wählen",
            description:
              "Im Tab „Aufnehmen“ legt die Zeile „Format“ fest, was nach der Transkription mit dem Text passiert. „Diktat“ lässt das Transkript unverändert. „Alle Formate“ zeigt die ganze Liste.",
          },
          {
            title: "Aufnahme starten",
            description:
              "Tippe auf „Aufnahme starten“. Die Balken aus dem Logo folgen deiner Stimme. Eine Spracherkennung mit Live-Vorschau zeigt den Text schon beim Sprechen.",
          },
          {
            title: "Pausieren oder stoppen",
            description:
              "Tippe auf „Pause“ und „Fortsetzen“, so oft du möchtest. Ein Tipp auf „Aufnahme stoppen“ beendet die Aufnahme. „Neu beginnen“ verwirft nach einer Rückfrage, was du bisher aufgenommen hast, und fängt von vorn an.",
          },
          {
            title: "Ergebnis prüfen",
            description:
              "Kopiere oder teile den Text, lass ihn vorlesen, wende ein anderes Format an oder finde ihn später im Verlauf.",
          },
        ],
        bullets: [
          "Die Zeile „Spracherkennung“ unter dem Format wechselt das Modell für die nächste Aufnahme und lädt es sofort. Unter „Zuletzt“ findest du deine letzte Aufnahme.",
          "Die Aufnahme startet sofort, auch wenn die Spracherkennung noch lädt. Stoppst du, bevor sie bereit ist, wartet der Eintrag im Verlauf und bekommt dort seinen Text, und du kannst gleich weiter aufnehmen.",
          "Während ein Sprachmodell lädt, zeigen der Tab „Aufnehmen“ und Einstellungen > Spracherkennung den aktuellen Schritt. Das erste Laden nach einer Installation oder einem Update kann einige Minuten dauern.",
          "Unten im Tab „Aufnehmen“ formatiert „Text formatieren“ eingefügten oder getippten Text ohne Aufnahme, und „Datei transkribieren“ führt zu Audio- und Videodateien.",
          "TypeWhisper sichert eine Aufnahme in der App, während sie läuft. Wird die App dabei beendet, liegt das bis dahin Gesicherte beim nächsten Öffnen in der Inbox, und „Erneut versuchen“ transkribiert es. Ist der Speicher voll, stoppt die Aufnahme und behält alles bis dahin Aufgenommene.",
          "Vor dem Start siehst du unter den Zeilen einen Hinweis, wenn dein Speicher für weniger als 3 Stunden Aufnahme reicht, der Akku unter 20 % liegt und nicht lädt oder der Stromsparmodus an ist. Während der Aufnahme warnt TypeWhisper 10 Minuten, bevor der Speicher voll ist.",
          "Unterbricht ein Anruf die Aufnahme, siehst du das im Tab „Aufnehmen“ und auf dem Sperrbildschirm. Danach läuft sie von selbst weiter. Geht das nicht, steht im Hinweis „Zum Neustarten tippen“. Sind „Mitteilungen zur Aufnahme“ eingeschaltet, bekommst du auch eine Mitteilung.",
          "Modelle auf deinem Gerät transkribieren lange Aufnahmen in Stücken. Eine feste Zeitgrenze gibt es nicht.",
          "TypeWhisper kopiert ein fertiges Ergebnis von selbst in die Zwischenablage. Diese Kopie bleibt auf diesem Gerät und gelangt nicht über die allgemeine Zwischenablage auf deine anderen Geräte. Text, den du mit „Kopieren“ kopierst, schon.",
          "Mit AirPods, die das unterstützen, nimmt TypeWhisper ab iOS 26 in voller Audioqualität auf statt in Telefonqualität.",
        ],
      },
      {
        title: "TypeWhisper-Tastatur hinzufügen",
        steps: [
          {
            title: "Tastatureinstellungen öffnen",
            description:
              "Öffne in TypeWhisper Einstellungen > Tastatur. Bis die Tastatur bereit ist, zeigt der Abschnitt „Einrichtung“ den Status: „Tastatur ist deaktiviert“, „Vollzugriff ist deaktiviert“ oder „Warte auf die Tastatur“. „Tastatur einrichten“ führt dich durch die nächsten Schritte.",
          },
          {
            title: "Tastatur hinzufügen",
            description:
              "Tippe auf „Einstellungen öffnen“. Die iOS-Einstellungen öffnen sich auf der TypeWhisper-Seite. Landest du auf der Hauptseite, gehe zu Apps > TypeWhisper. Tippe dort auf „Tastaturen“ und schalte TypeWhisper ein. Alternativ fügst du sie unter Einstellungen > Allgemein > Tastatur > Tastaturen > Tastatur hinzufügen hinzu.",
          },
          {
            title: "Vollen Zugriff erlauben",
            description:
              "Schalte für die TypeWhisper-Tastatur „Vollen Zugriff erlauben“ ein. Normales Tippen funktioniert ohne ihn, das Diktieren braucht ihn.",
          },
          {
            title: "Im Textfeld auswählen",
            description:
              "Tippe zurück in TypeWhisper in das Feld „Tastatur hier ausprobieren“ oder öffne Notizen oder ein anderes normales Textfeld. Halte die Globustaste gedrückt und wähle TypeWhisper. Lautet der Status „Warte auf die Tastatur“, bestätigt einmaliges Öffnen der Tastatur die Einrichtung.",
          },
        ],
        callout: {
          title: "Wann sich die App öffnet",
          description:
            "Meist öffnet sie sich nicht: Die Tastatur nimmt selbst auf, wie unter „In der Tastatur aufnehmen“ beschrieben. Für ein Diktat öffnet sich die App, wenn „In der Tastatur aufnehmen“ ausgeschaltet ist, deine Spracherkennung nicht in der Tastatur läuft oder die Tastatur die Aufnahme nicht starten kann.",
        },
        image: {
          path: "/screenshots/ios/03-keyboard.png",
          alt: "Diktieren mit der TypeWhisper-Tastatur in einem iPhone-Textfeld",
          caption: "Die Tastatur während eines Diktats mit „Beim Sprechen schreiben“, das zu Premium gehört. Ohne Premium erscheint der Text, wenn du stoppst.",
          layout: "phone",
        },
        tutorial: {
          slug: "dictate-with-the-ios-keyboard",
          link: "Tastatur einrichten und diktieren, Schritt für Schritt",
        },
      },
      {
        title: "Über die TypeWhisper-App diktieren",
        paragraphs: [
          "Ein Diktat läuft über die TypeWhisper-App, wenn „In der Tastatur aufnehmen“ ausgeschaltet ist oder du eine Spracherkennung nutzt, die die Tastatur nicht selbst ausführen kann. Die Punkte unter den Schritten gelten für jedes Diktat mit der Tastatur.",
        ],
        steps: [
          {
            title: "Tastatur-Mikrofon antippen",
            description:
              "Das erste Diktat öffnet TypeWhisper, und die App startet die Tastaturaufnahme.",
          },
          {
            title: "Zum Textfeld zurückkehren",
            description:
              "TypeWhisper zeigt unten den Hinweis „Nach oben, dann nach links wischen“. Folge ihm oder tippe oben links auf den Link zur vorherigen App.",
          },
          {
            title: "Sprechen und stoppen",
            description:
              "Sprich, während die TypeWhisper-Tastatur im Vordergrund ist, und tippe zum Stoppen erneut auf ihr Mikrofon.",
          },
          {
            title: "Einfügung abwarten",
            description:
              "TypeWhisper schließt die Transkription ab, und die Tastatur fügt den Text am Cursor ein.",
          },
        ],
        bullets: [
          "Halte die Leertaste ruhig, bis sie vibriert, sprich und heb den Finger, um den Text einzufügen. Hebst du ihn gleich nach der Vibration, läuft das Diktat weiter, bis du auf die Leertaste tippst. Auch das Mikrofon kannst du beim Sprechen halten und zum Einfügen loslassen.",
          "Die Tastatur nimmt auf, sobald du auf das Mikrofon tippst, auch wenn die Spracherkennung noch lädt. Stoppst du, bevor sie bereit ist, zeigt die Tastatur „Spracherkennung lädt noch…“ und fügt den Text ein, sobald er fertig ist.",
          "„Diktat folgt der Tastatursprache“ unter Einstellungen > Tastatur > Tastatur-Diktat ist standardmäßig eingeschaltet. Ein Diktat nutzt dann die Sprache, die die Leertaste zeigt, außer das Format legt eine fest. Unterstützt das Modell diese Sprache nicht, gelten deine Eingabesprachen. Schalte es aus, wenn du in einer anderen Sprache diktierst, als du tippst. Dann gelten deine Eingabesprachen unter Einstellungen > Allgemein: Ist dort „Sprache automatisch erkennen“ eingeschaltet, erkennt das Modell die Sprache selbst. Modelle ohne Erkennung wie Cohere Transcribe 03-2026 nehmen die erste Sprache der Liste, die sie unterstützen. Setze dafür die Sprache, in der du diktierst, an den Anfang.",
          "Die Zurücknehmen-Taste in der oberen Leiste entfernt das gerade eingefügte Diktat.",
          "Der Bildschirm bleibt an, solange du diktierst.",
          "Wurde nichts verstanden, zeigt die Tastatur „Keine Sprache erkannt“. Du kannst die Meldung schließen, oder sie verschwindet von selbst.",
          "In Passwortfeldern und einzelnen Apps lässt iOS keine Tastaturen von Drittanbietern zu. Dort erscheint Apples Tastatur.",
        ],
      },
      {
        title: "In der Tastatur aufnehmen",
        paragraphs: [
          "Die TypeWhisper-Tastatur nimmt selbst auf und transkribiert, auch ohne Premium. Ist TypeWhisper nicht im Hintergrund bereit, etwa weil du die App geschlossen hast, öffnet ein Diktat die App nicht. Du bleibst in deinem Textfeld und musst nicht zurückwischen.",
        ],
        bullets: [
          "„In der Tastatur aufnehmen“ unter Einstellungen > Tastatur > Tastatur-Diktat ist kostenlos und standardmäßig eingeschaltet. Schalte es dort aus, wenn jedes Diktat über die App laufen soll.",
          "Tippe auf das Tastatur-Mikrofon, sprich und tippe zum Stoppen erneut darauf. Der Text erscheint am Cursor.",
          "„Beim Sprechen schreiben“ im selben Abschnitt gehört zu Premium und ist dort standardmäßig eingeschaltet. Deine Wörter erscheinen schon beim Sprechen im Textfeld. Wenn du stoppst, ersetzt sie der fertige Text, mit deinem Wörterbuch und dem gewählten Format. Ein Cloud-Dienst ohne Live-Transkription fügt den Text erst beim Stoppen ein.",
          "Solange deine Wörter erscheinen, zeigt die Tastatur statt der Buchstaben eine breite Wellenform. Sie bewegt sich mit jeder Silbe, und ein Tipp darauf beendet das Diktat. Oben links steht „Abbrechen“, oben rechts die Zeit.",
          "Unter der Wellenform liegen die Zeichen . , ? ! : ; und der Zeilenumbruch. Was du dort tippst, bleibt im Text, und das Diktat läuft weiter. Die Löschtaste nimmt ein getipptes Zeichen, einen Zeilenumbruch oder ein Emoji zurück, ohne das Diktat zu beenden. „ABC“ holt die Buchstaben zurück. Tippst du in einem Messenger auf Senden, läuft das Diktat weiter, und deine nächsten Wörter beginnen eine neue Nachricht.",
          "„In der Tastatur aufnehmen“ funktioniert mit Apple Speech, „Schnell und lokal“, „Schnell und lokal Ultra“, Fluid Speech Pro, Cohere Transcribe 2 Nano und Cloud-Diensten mit deinem eigenen API-Schlüssel, mit Premium auch mit „Live lokal“. WhisperKit und dein gekoppelter Mac öffnen weiterhin TypeWhisper. Das gilt auch für die anderen Modelle von Cohere Transcribe, deren Tastatur-Diktate mit „Schnell und lokal“ transkribiert werden.",
          "Für Transcribe 2 Nano nutzt die Tastatur eine eigene Kopie des Modells. TypeWhisper lädt sie von selbst, wenn Nano dein Standard ist, auch ohne Premium. „Nano in der Tastatur“ in den Einstellungen der Cohere-Transcribe-Modelle unter Einstellungen > Spracherkennung zeigt die Kopie und ihre „Engine“. Ohne Premium läuft sie mit Core ML. Die schnellere Metal-Engine gehört zu Premium und braucht iOS 26 und einen neueren Chip.",
          "Hat die Tastatur zu wenig Speicher für ein lokales Modell, etwa auf dem iPad und auf iPhones mit 4 GB Arbeitsspeicher, nutzt sie stattdessen Apple Speech.",
          "Wird ein lokales Modell für die Tastatur noch vorbereitet, etwa nach einem Update, schreibt Apple Speech dieses Diktat. Spätere Diktate nutzen wieder dein Modell.",
          "Musik und andere Wiedergaben pausieren, während du diktierst.",
          "Die Tastatur braucht vollen Zugriff und den Mikrofonzugriff, den du TypeWhisper erlaubt hast. Während sie aufnimmt, ist die orange Mikrofonanzeige zu sehen.",
          "Das Diktat erscheint im Verlauf, sobald du TypeWhisper das nächste Mal öffnest.",
          "Wird die Tastatur während eines Diktats ausgeblendet oder der Bildschirm gesperrt, bleibt das Diktat erhalten. Ist die Tastatur innerhalb von 60 Sekunden zurück, läuft die Aufnahme weiter. Sonst wird das Diktat transkribiert und im Verlauf gesichert, und die Tastatur zeigt „Diktat gesichert“ mit „Einfügen“, sobald sie wieder da ist.",
          "Ist TypeWhisper von einem früheren Diktat noch bereit, nimmt die App das Diktat auf, ebenfalls ohne App-Wechsel. Mit Premium funktioniert „Beim Sprechen schreiben“ dann mit einer Spracherkennung, die eine Live-Vorschau hat.",
          "Kann die Tastatur die Aufnahme nicht starten, öffnet sich TypeWhisper und nimmt stattdessen auf.",
        ],
        callout: {
          title: "Mit und ohne Premium",
          description:
            "Direkt in der Tastatur zu diktieren ist kostenlos. Dein Text erscheint, wenn du stoppst. Premium ergänzt „Beim Sprechen schreiben“, das deine Wörter schon beim Sprechen zeigt, und die Metal-Engine für Transcribe 2 Nano.",
        },
        tutorial: {
          slug: "record-in-the-keyboard",
          link: "„In der Tastatur aufnehmen“, gezeigt in einem Chat",
        },
      },
      {
        title: "Für das nächste Diktat bereit bleiben",
        paragraphs: [
          "Nach einem Diktat, das über die App lief, bleibt TypeWhisper im Hintergrund bereit. Weitere Diktate starten dann direkt aus der Tastatur, ohne dass sich die App erneut öffnet.",
        ],
        bullets: [
          "„Für nächstes Diktat bereit halten“ unter Einstellungen > Tastatur > Tastatur-Diktat ist standardmäßig eingeschaltet, mit einer Bereitschaftsdauer von 5 Minuten.",
          "Stelle die Bereitschaftsdauer auf 5, 15 oder 30 Minuten, 1, 4 oder 12 Stunden oder „Bis zum Ausschalten“. Schaltest du die Option aus, endet die Bereitschaft sofort.",
          "Zwischen zwei Diktaten schaltet TypeWhisper das Mikrofon stumm und nimmt nichts auf. Solange TypeWhisper bereit ist, zeigt iOS die Mikrofonanzeige, und längere Bereitschaftsdauern brauchen mehr Akku. iOS kann TypeWhisper trotzdem beenden, wenn es Speicher braucht.",
          "Musik und anderes Audio behalten ihre Lautstärke, während TypeWhisper bereit bleibt.",
          "Ist die Zeit abgelaufen, nimmt die Tastatur das nächste Diktat selbst auf. Ist „In der Tastatur aufnehmen“ ausgeschaltet oder läuft deine Spracherkennung nicht in der Tastatur, öffnet das Diktat wieder TypeWhisper.",
        ],
      },
      {
        title: "Formate und Werkzeuge in der oberen Leiste",
        bullets: [
          "Ist kein Format eingeschaltet, schreibt die Tastatur, was du sagst. Tippe in der oberen Leiste auf ein Format, um es für das nächste Diktat einzuschalten, und tippe erneut darauf, um es auszuschalten. Nach diesem Diktat diktiert die Tastatur wieder ohne Format. Soll ein Format für jedes Diktat gelten, halte es in der Tastatur gedrückt und wähle „Immer verwenden“, oder lege es unter Einstellungen > Tastatur > Tastatur-Diktat als „Standard-Format“ fest. Ein anderes Format, auf das du tippst, gilt dann nur für das nächste Diktat. „Nicht mehr immer verwenden“ im selben Menü beendet das. Formate, die nicht in die Leiste passen, liegen unter „Werkzeuge“.",
          "Die Taste mit den vier Quadraten öffnet anstelle der Buchstaben die „Werkzeuge“: „Schnellkorrektur“, „Textbausteine“, „Weitere Formate“ und „Auf kopierte Mail antworten“. Jedes erscheint, wenn du es nutzen kannst. „ABC“ holt die Buchstaben zurück.",
          "Direkt nach einem Diktat ist das Format, das den Text geformt hat, noch eingeschaltet. Tippe erneut darauf, um den Text wieder so zu bekommen, wie du ihn gesprochen hast, oder tippe auf ein anderes Format, um es auf den gerade eingefügten Text anzuwenden.",
          "Markiere bis zu 4.000 Zeichen und tippe auf ein Format, um die Auswahl umzuschreiben.",
          "Die Schnellkorrektur korrigiert Rechtschreibung und Grammatik im markierten Text oder im Absatz vor dem Cursor. 30 Sekunden lang kannst du sie rückgängig machen.",
          "Tippe den Auslöser eines Textbausteins und ein Leerzeichen, um ihn einzufügen, oder wähle einen über „Textbausteine“ unter „Werkzeuge“. Löschst du direkt danach, kommt der Auslöser zurück.",
          "Ist das Format „E-Mail“ eingeschaltet, nutzt „Auf kopierte Mail antworten“ unter „Werkzeuge“ eine zuvor kopierte E-Mail als Kontext für deine Antwort.",
          "Formate, die mit einem geladenen lokalen Modell schreiben, funktionieren in der TypeWhisper-App, aber nicht in der Tastatur. Mit deinem Mac als Schreibdienst funktioniert das Diktieren, das Umschreiben von Text in der Tastatur braucht aber einen anderen Schreibdienst.",
          "Die Tastatur nutzt die Spracherkennung des Formats, sonst die, die du in der App gewählt hast. Du änderst sie im Tab „Aufnehmen“ oder unter Einstellungen > Spracherkennung, nicht mehr in der Tastatur.",
          "Das Mikrofon sitzt oben rechts. Ein Tippen startet ein Diktat, ein zweites Tippen an derselben Stelle beendet es. Mit „Beim Sprechen schreiben“ tippst du stattdessen auf die Wellenform. Unter der TypeWhisper-Tastatur zeigt iOS keine eigene Diktiertaste.",
          "Die Reihenfolge der Formate änderst du unter Einstellungen > Intelligente Formatierung. Unter Einstellungen > Tastatur > Obere Leiste zeigst du „Schnellkorrektur“ und „Textbausteine“ zusätzlich als Tasten neben den Formaten. „Formate nur unter Werkzeuge“ nimmt umgekehrt die Formate aus der Leiste.",
        ],
      },
      {
        title: "Tastaturmodus, iPad und Hardware-Tastaturen",
        bullets: [
          "Auf dem iPad blendet die Taste unten rechts im Layout die TypeWhisper-Tastatur aus.",
          "Unter Einstellungen > Tastatur > Tastaturmodus wählst du „Volle Tastatur“ oder „Nur Werkzeuge“. „Nur Werkzeuge“ behält die obere Leiste und eine Zeile mit Mikrofon, Leertaste, Löschtaste und Zeilenumbruch, ohne Buchstabentasten, wenn du mit einer anderen Tastatur tippst. Die Globustaste erscheint dort nur, wo iOS keine eigene zeigt.",
          "„Nur Werkzeuge mit Hardware-Tastatur“ ist standardmäßig eingeschaltet. Solange eine Hardware-Tastatur wie das Magic Keyboard verbunden ist, zeigt die TypeWhisper-Tastatur dann nur ihre Werkzeuge, und die Buchstabentasten kommen zurück, sobald du sie abnimmst.",
          "In „Nur Werkzeuge“ hältst du die Leertaste für Satzzeichen und gleitest auf der Leertaste oder dem Mikrofon, um den Cursor zu bewegen. „Obere Leiste in ‚Nur Werkzeuge‘“ unter „Tastaturmodus“ blendet die Leiste über den Tasten aus. Zurücknehmen, Formate und „Werkzeuge“ gibt es dann in der Tastatur nicht.",
        ],
        callout: {
          title: "Neben einer Hardware-Tastatur",
          description:
            "iPadOS blendet Tastaturen von Drittanbietern aus, solange eine Hardware-Tastatur verbunden ist. Neben einer Hardware-Tastatur erscheint die TypeWhisper-Tastatur nur, wenn die Bildschirmtastatur unter Einstellungen > Bedienungshilfen > Tippen > AssistiveTouch eingeschaltet ist.",
        },
      },
      {
        title: "Tippen und Tastatur-Optionen",
        paragraphs: [
          "Alle Tastatur-Optionen findest du in TypeWhisper unter Einstellungen > Tastatur, auf den Seiten „Tastaturlayouts“, „Darstellung“, „Obere Leiste“, „Tastaturmodus“, „Tippen“, „Tastatur-Diktat“ und „Töne & Haptik“.",
        ],
        bullets: [
          "Tastaturstil: „System“ passt zur iOS-Tastatur. „Klassisch“ zeigt die Tasten wie in früheren Versionen auf einer grauen Fläche. Die Vorschau auf der Seite „Darstellung“ zeigt jede Änderung sofort.",
          "Tastaturlayouts: Hake die Layouts an, mit denen du tippst. Zur Wahl stehen English, Deutsch, Español, Français, Italiano, Nederlands, Русский und 简体中文（拼音）. Bei mehreren zeigt die Leertaste das aktuelle Layout. Wische schnell nach links oder rechts darüber, um zu wechseln.",
          "Chinesisch mit Pinyin: Tippe Pinyin und wähle die vereinfachten chinesischen Schriftzeichen über den Tasten. Die Leertaste fügt den ersten Vorschlag ein, der Zeilenumbruch die getippten Buchstaben. Gewählte Wörter stehen beim nächsten Mal vorn und bleiben auf dem Gerät.",
          "Tastengröße in Kompakt, Standard oder Groß und die Zeichenvorschau, die jeden Buchstaben über deinem Finger vergrößert.",
          "Untere Reihe auf dem iPhone: „Tiefer“ und „Am Rand“ rücken die Tasten im Hochformat näher an den unteren Bildschirmrand. „Standard“ lässt sie, wo sie waren.",
          "In der unteren Reihe liegen 123, Emoji, Leertaste, Punkt und Zeilenumbruch. Halte die Punkttaste und gleite zu einem anderen Zeichen, etwa ? oder @. Die „Kommataste“ ergänzt links neben der Leertaste ein Komma, die „Zahlenreihe“ die Ziffern über den Buchstaben. „Symbole auf Buchstabentasten“ zeigt auf jeder Buchstabentaste ein Symbol. Halte die Taste und lass los, um es zu tippen, oder gleite zu einem Buchstaben mit Akzent.",
          "Auto-Großschreibung, der Kurzbefehl „.“ für einen Punkt nach doppeltem Tippen auf die Leertaste, Wortvorschläge, „Wischen zum Tippen“ mit „Wischspur anzeigen“ und „Textbausteine beim Tippen ersetzen“. „Wischen zum Tippen“ gibt es für das russische Layout noch nicht.",
          "Die Emoji-Taste zeigt Emoji anstelle der Buchstaben, „Zuletzt verwendet“ zuerst. „Emoji suchen“ findet ein Emoji per Namen. Halte ein Emoji, das es in Hautfarben gibt, um eine zu wählen. „ABC“ holt die Buchstaben zurück.",
          "Gleite auf der Leertaste, um den Cursor durch den Text zu bewegen. Gleitest du nach oben oder unten, bewegt er sich zeilenweise. Hältst du sie ruhig, startet ein Diktat. Ohne vollen Zugriff bewegt Halten nur den Cursor.",
          "Die „Autokorrektur“ ersetzt einen eindeutigen Tippfehler durch das gemeinte Wort, sobald du danach Leertaste, ein Satzzeichen oder den Zeilenumbruch tippst. Löschen direkt nach einer Korrektur bringt zurück, was du getippt hast. Holst du dasselbe Wort innerhalb eines Monats ein zweites Mal zurück, wird es behalten und nicht mehr korrigiert. „Behaltene Wörter zurücksetzen“ löscht diese Wörter. Die Autokorrektur gibt es für die Layouts Englisch, Deutsch, Spanisch, Französisch, Italienisch und Niederländisch. Auf Spanisch, Französisch und Italienisch ergänzt sie auch fehlende Akzente.",
          "Tippe doppelt auf ein falsch geschriebenes Wort oder markiere es, und die Leiste schlägt Korrekturen vor. Bei einem gewischten Wort bietet sie auch andere Wörter an, die zur Wischspur passen.",
          "Mit eingeschalteter Autokorrektur funktionieren auch deine Textersetzungen aus iOS-Einstellungen > Allgemein > Tastatur > Textersetzung in der TypeWhisper-Tastatur. Tippe das Kürzel und ein Leerzeichen oder den Zeilenumbruch. Löschen direkt danach bringt das Kürzel zurück. Ein Textbaustein mit demselben Auslöser hat Vorrang.",
          "Mit „Lernen, wo du tippst“ lernt die Tastatur, wo du die Tasten triffst. An der Grenze zwischen zwei Buchstaben tippt sie dann den, den du meistens meinst. „Trefferzonen“ zeigt, was sie gelernt hat, und bietet „Trefferzonen zurücksetzen“. Das bleibt auf dem Gerät.",
          "Die Löschtaste löscht ein Zeichen, sobald dein Finger sie berührt. Hältst du sie, löscht sie erst Buchstaben und dann ganze Wörter. Gleite von 123 oder der Umschalttaste zu einer Taste, um sie zu tippen, oder halte die Umschalttaste mit einem Finger und tippe mit einem anderen Großbuchstaben. Ein leeres Textfeld beginnt mit einem Großbuchstaben.",
          "Tastentöne und Haptik unter „Töne & Haptik“.",
          "Mit Premium nimmt „Getippte Wörter lernen“ ein unbekanntes Wort in dein Wörterbuch auf, sobald du es innerhalb eines Monats dreimal mit der TypeWhisper-Tastatur getippt hast. Wörter, die nach Tippfehlern aussehen, werden übersprungen. In Feldern für E-Mail-Adressen, Webadressen, Suchen, Benutzernamen, Passwörter und Einmalcodes lernt die Tastatur nichts, ebenso wenig in Feldern, die die Autokorrektur abschalten.",
          "„Tastatureinstellungen zurücksetzen“ setzt alle Tastatur-Optionen auf die Standardwerte zurück.",
        ],
      },
    ],
    next: "profiles-and-processing",
  },
  "profiles-and-processing": {
    eyebrow: "Erkennung und Ausgabe",
    title: "Formate, Spracherkennung und Schreibdienste",
    description:
      "Lokale oder optionale Cloud-Spracherkennung wählen, Formate für wiederkehrende Aufgaben anlegen, getippten Text formatieren, lokal übersetzen und das Ergebnis mit der Originalfassung vergleichen.",
    intro:
      "Die Spracherkennung macht aus deiner Stimme ein Transkript. Ein Format legt fest, was danach passiert: das Transkript behalten, es bereinigen, übersetzen oder daraus eine E-Mail, eine Notiz oder eine Zusammenfassung schreiben. Die Apple-Watch-App führt deine Formate als „Profile“.",
    sections: [
      {
        title: "Spracherkennung wählen",
        paragraphs: [
          "Den Standard wählst du unter Einstellungen > Spracherkennung. Die Karte oben zeigt das aktive Modell und sagt, wohin deine Aufnahmen gehen. Zum Wechseln tippst du unter „Eingerichtet“ auf ein Modell. Alles Weitere findest du unter „Empfohlen“ und „Weitere Modelle“ mit den Seiten „Auf diesem Gerät“, „In der Cloud“ und „Auf deinem Mac“. Die Zeile „Spracherkennung“ im Tab „Aufnehmen“ wechselt ihn für die nächste Aufnahme.",
        ],
        bullets: [
          "Apple Speech ist eingebaut und braucht keinen Download. Ab iOS und iPadOS 26 nutzt es SpeechAnalyzer, Apples neuere Spracherkennung. iOS lädt das Modell für jede Diktiersprache einmalig im Hintergrund. Bis es bereit ist und für Sprachen, die SpeechAnalyzer noch nicht unterstützt, nutzt Apple Speech die bisherige Erkennung auf dem Gerät.",
          "„Schnell und lokal“ (Parakeet) erkennt 25 europäische Sprachen auf dem Gerät und braucht mindestens 4 GB Arbeitsspeicher. „Schnell und lokal Ultra“ ist genauer.",
          "Fluid Speech Pro von FluidVoice ist ein Parakeet-Modell für dieselben 25 Sprachen wie „Schnell und lokal“. Es erkennt Englisch genauer als „Schnell und lokal Ultra“ und transkribiert lange Aufnahmen schneller. Du lädst es unter „Auf diesem Gerät“. Es braucht ein Gerät mit mindestens 4 GB Arbeitsspeicher.",
          "Cohere Transcribe 2 Nano unter „Auf diesem Gerät“ erkennt 14 Sprachen auf dem Gerät und erkennt die gesprochene Sprache selbst. Der Download ist etwa 504 MB groß. Es ist die empfohlene Spracherkennung für neue Installationen, und die geführte Einrichtung bietet es auf Geräten mit mindestens 4 GB Arbeitsspeicher als „Genau & offline“ an.",
          "„Live lokal“ zeigt den Text schon beim Sprechen und läuft auf dem Gerät. Es gehört zu Premium und braucht mindestens 6 GB Arbeitsspeicher.",
          "„Modellfamilien“ unter „Auf diesem Gerät“ bietet WhisperKit in vier Modellgrößen von etwa 76 bis 626 MB mit 99 Sprachen und automatischer Erkennung sowie Cohere Transcribe mit 14 Sprachen und Downloads von etwa 0,5 bis 2,4 GB. Dort ist Transcribe 2 am genauesten und erkennt die gesprochene Sprache wie Nano. Die früheren Modelle 03-2026 brauchen eine festgelegte Eingabesprache.",
          "Whisper Large v3 Turbo braucht seit 1.4 weniger Speicher. Hast du es vorher genutzt, lädt TypeWhisper es einmal neu. Distil Large v3 versteht nur Englisch und wird nicht mehr angeboten. Hast du es schon, behältst du es.",
          "„Auf deinem Mac“ transkribiert mit Premium auf deinem gekoppelten Mac. Ist der Mac nicht erreichbar, springt ein Modell auf deinem iPhone oder iPad ein.",
          "„In der Cloud“ bietet Groq, Soniox, Cohere, Reson8, ElevenLabs, OpenAI, Meta mit Muse Voice Transcribe, Gemini, AssemblyAI und Deepgram, jeweils mit deinem eigenen API-Schlüssel. „API-Schlüssel erstellen“ unter dem Schlüsselfeld öffnet die passende Seite des Anbieters.",
          "„Dienst oder Server hinzufügen“ unter „In der Cloud“ ergänzt Speechify Homer 1 oder einen OpenAI-kompatiblen Server. Homer 1 versteht nur Englisch. Seinen „Textstil“ stellst du auf „Formell“, „Locker“, „Sehr locker“ oder „Wortgetreu“, und der Text erscheint nach dem Stoppen.",
          "Bei einem eigenen Server legt „Transkriptionsmodus“ fest, wann er transkribiert. „Batch“ lädt die Aufnahme nach dem Stoppen hoch. „Echtzeit“ transkribiert schon beim Sprechen, wenn der Server die WebSocket-Schnittstelle /v1/realtime unterstützt. „Automatisch“ richtet sich nach dem Modell.",
          "Bleibt ein Diktat still, erkennt TypeWhisper das auf deinem Gerät und wartet nicht auf den Cloud-Dienst.",
          "Für ein OpenAI-Projekt mit europäischer Datenresidenz stellst du in den OpenAI-Einstellungen „Region“ auf „Europa“. Die Wahl gilt für die OpenAI-Spracherkennung und für OpenAI als Schreibdienst.",
          "„Mit iCloud-Schlüsselbund synchronisieren“ unter Einstellungen > Allgemein synchronisiert die API-Schlüssel der integrierten Anbieter über den iCloud-Schlüsselbund mit deinem anderen iPhone und iPad. Es ist standardmäßig ausgeschaltet. TypeWhisper für Mac ab Version 1.9 hat dieselbe Einstellung. Schlüssel für selbst hinzugefügte Server bleiben auf diesem Gerät.",
          "Ein selbst hinzugefügter Server kann HTTPS verwenden oder HTTP in deinem lokalen Netzwerk oder Tailnet. Über HTTP sendet TypeWhisper den API-Schlüssel erst, wenn du für diesen Server „API-Schlüssel unverschlüsselt senden“ einschaltest. Änderst du die Serveradresse, gibst du den API-Schlüssel neu ein. Dasselbe gilt für einen Schreibdienst, den du selbst hinzufügst.",
          "Im Tab „Aufnehmen“ siehst du deine Wörter schon beim Sprechen mit Apple Speech und mit Soniox, ElevenLabs, OpenAI, Meta, Gemini, AssemblyAI und Deepgram, wenn du dort ein Modell mit Live-Transkription nutzt. Mit Premium geht das auch mit den Parakeet-Modellen, Cohere Transcribe 2 und Transcribe 2 Nano, WhisperKit und „Live lokal“. Nach dem Stoppen transkribieren diese Modelle auf deinem Gerät die ganze Aufnahme noch einmal. Wird das Gerät zu warm, pausiert die Vorschau. Die Modelle 03-2026, dein Mac, Groq, Cohere und Reson8 zeigen den Text nach dem Stoppen.",
        ],
        callout: {
          title: "Lokal ist Standard",
          description:
            "Mit einer lokalen Engine bleiben Aufnahme und Transkription auf dem Gerät. Bei einer Cloud-Engine wird Audio zur Transkription an den ausgewählten Anbieter gesendet. API-Schlüssel liegen im iOS-Schlüsselbund.",
        },
      },
      {
        title: "Format anlegen",
        steps: [
          {
            title: "Intelligente Formatierung öffnen",
            description:
              "Gehe zu Einstellungen > Intelligente Formatierung und tippe auf „Neues Format erstellen“.",
          },
          {
            title: "Vorlage wählen",
            description:
              "Die Vorlagen heißen Diktat, Bereinigter Text, E-Mail, Nachricht, Notiz, Kalendertermin, Besprechungsnotizen, Checkliste, Zusammenfassung, Übersetzung und Eigene Anweisung. E-Mail und Kalendertermin gehören zu Premium.",
          },
          {
            title: "Sprachen festlegen",
            description:
              "Nutze deine globalen Eingabesprachen oder eine eigene Liste nur für dieses Format. „Übersetzung“ braucht eine Sprache unter „Übersetzen nach“. Andere Vorlagen können eine Ausgabesprache festlegen.",
          },
          {
            title: "Stil und Länge festlegen",
            description:
              "E-Mail, Nachricht und Notiz bieten einen Schreibstil: Automatisch, Locker, Freundlich oder Professionell. Besprechungsnotizen, Zusammenfassung, Notiz, E-Mail und Nachricht bieten die Länge Kurz, Mittel oder Ausführlich. „Eigene Anweisung“ nimmt deine eigene Anweisung auf.",
          },
          {
            title: "Bei Bedarf „Erweitert“ öffnen",
            description:
              "Gib dem Format einen eigenen Namen, eine eigene Spracherkennung, einen Schreibdienst und ein Schreibmodell. Außerdem kannst du mit Premium „Sprecher erkennen“ einschalten und Audiospeicherung sowie Flüstermodus abweichend festlegen.",
          },
          {
            title: "Sichern und sortieren",
            description:
              "Tippe auf „Sichern“. Ziehe Formate, um ihre Reihenfolge in den Formatlisten und in der Tastatur zu ändern, oder schalte ein Format über seinen Schalter aus.",
          },
        ],
        image: {
          path: "/screenshots/ios/ipad/05-profiles.png",
          alt: "Intelligente Formatierung mit drei Formaten auf dem iPad",
          layout: "tablet",
        },
      },
      {
        title: "Ergebnis mit der Originalfassung vergleichen",
        paragraphs: [
          "TypeWhisper bewahrt das ursprüngliche Transkript neben dem Ergebnis auf. Auf dem iPhone zeigt der Schalter „Textfassung“ das Ergebnis oder die Originalfassung. Auf dem iPad stehen beide im Tab „Aufnehmen“ und im Verlauf nebeneinander, und Wörter, die das Format hinzugefügt, geändert oder entfernt hat, sind markiert. In einem schmalen iPad-Fenster erscheint wieder der Schalter.",
          "„Anderes Format anwenden“ wendet ein anderes Format auf dieselbe Aufnahme an. Das Format „Übersetzung“ übersetzt lokal mit Apple Übersetzen.",
          "Mit Premium korrigiert „Transkript verbessern“ ein frisches Transkript, bevor ein Format angewendet wird, und lernt die Korrekturen, die du bestätigst. Die Formate „E-Mail“ und „Kalendertermin“ erstellen Entwürfe, die du prüfst, bevor etwas gesendet oder gesichert wird.",
        ],
      },
      {
        title: "Schreibdienst wählen",
        paragraphs: [
          "Formate, die Text umschreiben, laufen über einen Schreibdienst. Den Standard wählst du unter Einstellungen > Schreibdienste. Unter „Erweitert“ kann ein Format einen eigenen Dienst verwenden. „Diktat“ und „Übersetzung“ brauchen keinen Schreibdienst.",
        ],
        bullets: [
          "Apple Intelligence verarbeitet Text auf dem Gerät, wenn es dort verfügbar ist.",
          "Geladene lokale Modelle laufen vollständig auf dem Gerät und benötigen kein Apple Intelligence. TypeWhisper bietet LFM2.5 2.6B (etwa 1,7 GB) und Gemma 4 E2B (etwa 2,8 GB). Vor dem Download siehst du die Modelllizenz.",
          "„Dein Mac“ schreibt mit Premium mit den Sprachmodellen und Workflows deines gekoppelten Macs.",
          "Cloud-Dienste wie OpenAI, Claude, OpenRouter und Meta mit Muse Spark laufen über dein eigenes Konto beim Anbieter. Der Meta-API-Schlüssel gilt auch für die Meta-Spracherkennung. „Schreibdienst hinzufügen“ verbindet einen weiteren OpenAI-kompatiblen Dienst, auch einen in deinem lokalen Netzwerk.",
          "Wische über die Zeile eines lokalen Modells, um den Download zu pausieren oder zu entfernen.",
          "Mit „Ohne Schreibdienst verwenden“ bleiben Diktieren und Übersetzen verfügbar.",
        ],
        callout: {
          title: "Was ein Schreibdienst erhält",
          description:
            "Lokale Modelle und Apple Intelligence behalten den Text auf dem Gerät. Ein Cloud-Dienst oder ein Dienst in deinem lokalen Netzwerk erhält nur den Text, der für die gewählte Schreibaufgabe nötig ist, aber weder Audio noch Verlauf oder Wörterbuch.",
        },
        tutorial: {
          slug: "compare-local-writing-models",
          link: "Lokale Schreibmodelle vergleichen, Schritt für Schritt",
        },
      },
      {
        title: "Text ohne Aufnahme formatieren",
        steps: [
          {
            title: "Auf „Text formatieren“ tippen",
            description:
              "Die Zeile steht unten im Tab „Aufnehmen“, solange keine Aufnahme läuft.",
          },
          {
            title: "Format wählen",
            description:
              "Die Zeile „Format“ zeigt das gewählte Format. Deine Wahl gilt auch für die nächste Aufnahme.",
          },
          {
            title: "Text einfügen oder tippen",
            description:
              "Die Zeile unter dem Feld zählt die Zeichen und sagt dir, wenn ein Text zu lang ist.",
          },
          {
            title: "Auf „Formatieren“ tippen",
            description:
              "Das Ergebnis erscheint wie nach einer Aufnahme. Ist „Diktat“ gewählt, heißt die Taste „Sichern“, und der Text bleibt unverändert.",
          },
        ],
        bullets: [
          "Der Verlauf führt den Eintrag mit der Quelle „Texteingabe“ und ohne Audio.",
          "„Anderes Format anwenden“ funktioniert danach auf demselben Text.",
          "Getippter Text braucht keine Spracherkennung. Ein Format, das Text umschreibt, braucht einen Schreibdienst.",
        ],
      },
      {
        title: "Mit deinem Mac transkribieren und schreiben",
        paragraphs: [
          "Mit Premium kann ein gekoppelter Mac deine Aufnahmen transkribieren, mit seinen Sprachmodellen für deine Formate schreiben und seine Text-Workflows ausführen. Dafür brauchst du TypeWhisper für Mac ab Version 1.8 im selben lokalen Netzwerk und Zugang zu den Premium-Funktionen auf beiden Geräten. Die iOS-Übersicht zeigt die Schritte der Kopplung.",
        ],
        bullets: [
          "Du koppelst unter Einstellungen > Premium > Mac oder unter Einstellungen > Spracherkennung > Auf deinem Mac.",
          "„QR-Code scannen“ koppelt ohne Codevergleich. TypeWhisper für Mac ab Version 1.9 zeigt den QR-Code an, sobald du dort die Kopplung startest. Beim ersten Scannen fragt TypeWhisper nach dem Kamerazugriff.",
          "Mit einer früheren Mac-Version oder wenn du nicht scannen kannst, wählst du den Mac unter „Macs in diesem Netzwerk“ und bestätigst den sechsstelligen Code auf beiden Geräten.",
          "Erscheint der Abschnitt „In deinem Apple Account“, tippst du dort auf einen Mac und koppelst ohne Code. Er listet Macs mit demselben Apple Account, wenn der iCloud-Schlüsselbund aktiviert ist und automatisches Koppeln in TypeWhisper auf dem Mac erlaubt ist. TypeWhisper für Mac bietet automatisches Koppeln bis Version 1.9 nicht an. Der Abschnitt bleibt deshalb vorerst ausgeblendet, und du koppelst per QR-Code.",
          "„Für Spracherkennung verwenden“ sendet Aufnahmen verschlüsselt über das lokale Netzwerk an den Mac. Unter „Modell auf dem Mac“ wählst du ein Modell oder „Wie auf dem Mac ausgewählt“.",
          "„Wenn nicht erreichbar“ legt fest, welches Modell einspringt, solange der Mac nicht erreichbar ist. „Automatisch“ wählt eines, das auf deinem Gerät eingerichtet ist. Ergebnis und Tastatur nennen dann das Modell, das statt deines Mac transkribiert hat.",
          "„Zum Schreiben verwenden“ richtet den Mac als Schreibdienst ein. Jeder Workflow des Macs erscheint außerdem als Format am Ende deiner Formate.",
          "Dateien, die du aus einer anderen App an TypeWhisper teilst, werden immer auf dem Gerät transkribiert.",
        ],
      },
      {
        title: "Satzzeichen, Absätze und Grußformeln",
        paragraphs: [
          "Diese Optionen formen diktierten Text auf dem Gerät, bevor ein Format angewendet wird. Sie brauchen keinen Schreibdienst.",
        ],
        bullets: [
          "„Gesprochene Satzzeichen“ unter Einstellungen > Intelligente Formatierung fügt das Zeichen oder den Zeilenumbruch ein, wenn du „Komma“, „Punkt“, „Fragezeichen“, „neue Zeile“ oder „neuer Absatz“ sagst. Es funktioniert auf Deutsch und Englisch und ist standardmäßig ausgeschaltet, weil sich sonst auch Wendungen wie „eine neue Zeile Code“ ändern würden.",
          "„Komma zwischen Gruß und Namen entfernen“ an derselben Stelle schreibt „Hallo, Anna“ als „Hallo Anna“, wenn eine diktierte Zeile mit einem deutschen oder englischen Gruß und einem Namen beginnt. Es ist standardmäßig eingeschaltet. Sätze wie „Hallo, wie geht’s?“ behalten ihr Komma.",
          "„Anrede und Grußformel in eigene Zeilen“ an derselben Stelle gestaltet eine diktierte Nachricht wie eine E-Mail. „Hallo Anna,“ steht in einer eigenen Zeile mit einer Leerzeile danach, und „Viele Grüße, Paul“ schließt die Nachricht auf zwei Zeilen ab. Es funktioniert auf Deutsch, Englisch, Spanisch, Französisch und Italienisch und ist standardmäßig ausgeschaltet.",
          "„Neuer Absatz nach Pausen“ unter Einstellungen > Allgemein beginnt in Aufnahmen und importierten Dateien einen neuen Absatz, wo du nach einem Satz zwei Sekunden oder länger pausierst. Es ist standardmäßig eingeschaltet. Diktate mit der Tastatur bleiben unverändert.",
          "Ein Format behält die Sprache, in der du diktierst, solange seine Ausgabesprache nichts anderes festlegt. Wechselt ein Schreibdienst die Sprache trotzdem, sagt TypeWhisper das und behält deinen Text.",
          "Das Format „E-Mail“ grüßt und unterschreibt nur mit Namen, die du diktiert hast.",
        ],
      },
    ],
    next: "files-history-and-inbox",
  },
  "files-history-and-inbox": {
    eyebrow: "Erfassen und prüfen",
    title: "Dateien, Verlauf und Capture Inbox",
    description:
      "Audio- und Videodateien transkribieren, Dateien an TypeWhisper teilen, den Verlauf durchsuchen und filtern, eine Aufnahme erneut transkribieren, Fragen zu all deinen Aufnahmen stellen, Sprecher erkennen und die Inbox abarbeiten.",
    intro:
      "Der Verlauf ist das vollständige Archiv im Tab „Verlauf“. Die Capture Inbox, in der App „Inbox“, ist die fokussierte Warteschlange für Aufnahmen aus anderen Einstiegspunkten oder Ergebnisse, die noch Aufmerksamkeit benötigen.",
    sections: [
      {
        title: "Audio- oder Videodatei transkribieren",
        steps: [
          {
            title: "Dateitranskription öffnen",
            description:
              "Tippe unten im Tab „Aufnehmen“ auf „Datei transkribieren“ oder gehe zu Einstellungen > Dateitranskription und tippe auf „Audio- oder Videodateien hinzufügen“. Die Aktion „Audiodatei transkribieren“ in Kurzbefehle funktioniert ebenfalls.",
          },
          {
            title: "Einstellungen wählen",
            description:
              "Lege Sprache, Format, Spracherkennung und Schreibdienst für diese Dateien fest. Mit Premium zeigt „Sprecher erkennen“ das Transkript nach Sprechern.",
          },
          {
            title: "Auf „Alles transkribieren“ tippen",
            description:
              "Dateien bleiben in der Warteschlange, bis sie fertig sind oder du sie entfernst. Wird die Verarbeitung unterbrochen, öffne TypeWhisper und tippe auf „Fortsetzen“.",
          },
          {
            title: "Ergebnis öffnen",
            description:
              "Eine fertige Datei bietet „Im Verlauf öffnen“, „Kopieren“ und „Teilen“. „Gesamten Text kopieren“ sammelt alle Ergebnisse.",
          },
        ],
        bullets: [
          "„Erneut transkribieren“ verarbeitet eine fertige Datei noch einmal mit dem aktuellen Format und den gewählten Modellen und legt einen zweiten Eintrag im Verlauf an. So vergleichst du zwei Spracherkennungs- oder Schreibmodelle an derselben Aufnahme. Für einen Eintrag, der schon im Verlauf ist, behält „Erneut transkribieren“ im Menü des Eintrags alle Versionen in einem Eintrag.",
          "Ogg-Opus-Sprachnachrichten, etwa aus WhatsApp, lassen sich importieren.",
          "Hier hinzugefügte Dateien behalten ihr Audio, bis du sie entfernst oder auf „Zurücksetzen“ tippst.",
        ],
      },
      {
        title: "Dateien an TypeWhisper teilen",
        bullets: [
          "Teile eine Audio- oder Videodatei aus einer anderen App, zum Beispiel eine Sprachnachricht, und wähle im Teilen-Menü TypeWhisper.",
          "Die Datei wird in einer Warteschlange gesichert. Öffne TypeWhisper, um sie zu transkribieren.",
          "Geteilte Dateien werden auf dem Gerät transkribiert. Ein Format wendest du danach im Verlauf an.",
          "Die Warteschlange unter Einstellungen > Dateitranskription zeigt den Fortschritt und macht nach einer Unterbrechung weiter.",
          "Eine geteilte Datei darf bis zu 2 GB groß sein.",
        ],
      },
      {
        title: "Verlauf als zentrale Ablage nutzen",
        bullets: [
          "Vergangene Transkriptionen durchsuchen.",
          "Nach Quelle und Format filtern und Einträge nach dem Gerät durchsehen, das sie erstellt hat.",
          "Einen Eintrag öffnen, um Ergebnis und Originalfassung zu vergleichen, das Audio abzuspielen oder den Text vorlesen zu lassen.",
          "Das Menü eines Eintrags bietet „Kopieren“, „Teilen“, „Vorlesen“, „Mit Zeitmarken teilen“, „Fragen zum Transkript“, „Anderes Format anwenden“, „Erneut transkribieren“, „Aufnahme hinzufügen“, „Aufnahmeinformationen“ und „Löschen“.",
          "„Mit Zeitmarken teilen“ teilt das Transkript als Untertitel mit Zeitmarken, als .srt- oder .vtt-Datei, mit Sprechernamen, wenn Sprecher erkannt wurden. Es erscheint bei Einträgen, deren Transkript Wortzeiten oder Sprecher hat.",
          "Aufnahmen und importierte Dateien beginnen einen neuen Absatz, wo du nach einem Satz zwei Sekunden oder länger pausierst. „Neuer Absatz nach Pausen“ unter Einstellungen > Allgemein schaltet das aus.",
          "Bei Diktaten in der App und in der Tastatur zeigt der Kopf eines Eintrags, wie lange das Transkript nach dem Stoppen gebraucht hat, zum Beispiel „Stopp bis Transkript 1,2s“.",
          "Das Ergebnis oder die Originalfassung bearbeiten.",
          "Einträge aus „Text formatieren“ haben die Quelle „Texteingabe“ und kein Audio.",
          "Wiedergabe und Vorlesen laufen über Apples Audioausgabe-Auswahl auf AirPlay, Bluetooth oder dem Lautsprecher.",
          "Das Vorlesen nutzt die installierten Stimmen deines Geräts. „Vorlesetempo“ und „Stimmen“ findest du unter Einstellungen > Allgemein.",
          "„Audio“ und „Transkripte“ unter Einstellungen > Allgemein > Aufnahmespeicher legen fest, wie lange neue Aufnahmen aufbewahrt werden.",
        ],
        image: {
          path: "/screenshots/ios/04-history.png",
          alt: "TypeWhisper-Verlauf mit Einträgen von iPhone, Mac, Apple Watch und Tastatur",
          layout: "phone",
        },
      },
      {
        title: "Eine Aufnahme erneut transkribieren",
        paragraphs: [
          "„Erneut transkribieren“ verarbeitet eine gespeicherte Aufnahme noch einmal mit anderen Einstellungen. Du vergleichst das neue Ergebnis mit dem aktuellen Text und übernimmst das, das dir besser gefällt. Premium brauchst du dafür nicht.",
        ],
        steps: [
          {
            title: "Eintrag öffnen",
            description:
              "Öffne im Verlauf einen Eintrag mit Audio, tippe auf … und wähle „Erneut transkribieren“.",
          },
          {
            title: "Einstellungen wählen",
            description:
              "Wähle unter „Einstellungen für den neuen Lauf“ eine andere Spracherkennung, Sprache oder ein anderes Format.",
          },
          {
            title: "Cloud-Verarbeitung bei Bedarf erlauben",
            description:
              "Sendet der Lauf Audio oder Text an einen Cloud-Dienst, steht unter dem Schalter, wohin. Schalte „Für diesen Lauf erlauben“ ein, um fortzufahren. Cloud-Anbieter können dafür Kosten berechnen.",
          },
          {
            title: "Starten und vergleichen",
            description:
              "Tippe auf „Erneut transkribieren“. Das neue Ergebnis erscheint direkt unter den Einstellungen, mit „Ergebnis übernehmen“, „Text kopieren“ und „Version löschen“ über seinem Text. „Text in Verwendung“ folgt darunter. Bei mehreren Ergebnissen wählst du mit „Vergleichen mit“, welches du siehst.",
          },
          {
            title: "Das bessere Ergebnis übernehmen",
            description:
              "Tippe auf „Ergebnis übernehmen“. Der bisherige Text bleibt als Version erhalten. Um zurückzuwechseln, öffne „Erneut transkribieren“ noch einmal und übernimm auf dieselbe Weise die „Erste Transkription“ oder ein früheres Ergebnis.",
          },
        ],
        bullets: [
          "Gespeicherte Versionen bleiben auf diesem Gerät, bis du sie löschst oder der Eintrag gelöscht wird. „Version löschen“ entfernt eine Version.",
          "Nur der Text in Verwendung wird durchsucht, exportiert und synchronisiert. Mit Verlaufs-Sync zeigen deine anderen Geräte den Text, den du gewählt hast.",
          "Ein weiterer Lauf zählt nicht als neues Diktat.",
          "Mit einem Format übersetzt der neue Lauf nur, wenn die Ausgabesprache des Formats das verlangt.",
          "Bei einem Eintrag ohne Audio zeigt „Versionen vergleichen“ im selben Menü die Versionen, die er schon hat.",
        ],
      },
      {
        title: "Fragen zum Verlauf mit Premium",
        paragraphs: [
          "„Fragen zum Verlauf“ beantwortet Fragen zu all deinen Aufnahmen, zum Beispiel „Was habe ich letzte Woche mit der Druckerei vereinbart?“. TypeWhisper findet die passenden Stellen auf deinem Gerät, dein gewählter Schreibdienst antwortet, und jede Antwort nennt ihre Quellen.",
        ],
        steps: [
          {
            title: "„Fragen zum Verlauf“ öffnen",
            description:
              "Tippe im Verlauf auf „Fragen“. Im Menü oben wählst du, worauf sich die Frage bezieht: „Gesamter Verlauf“, „Letzte 7 Tage“, „Letzte 30 Tage“ oder „Dieses Jahr“.",
          },
          {
            title: "Getippt oder per Sprache fragen",
            description:
              "Tippe deine Frage ein, oder tippe im leeren Feld auf das Mikrofon, frag laut und tippe auf den Pfeil. Eine gesprochene Frage wird sofort gestellt und legt keinen Eintrag im Verlauf an.",
          },
          {
            title: "Quellen prüfen",
            description:
              "Zahlen wie [1] in der Antwort und die Quellen darunter öffnen die Aufnahme, aus der sie stammen. Folgefragen stellst du im selben Gespräch.",
          },
          {
            title: "Einen Cloud-Schreibdienst einmal erlauben",
            description:
              "Mit einem Cloud-Schreibdienst fragt „Fragen zum Verlauf“ einmal nach, bevor deine Frage und die passenden Auszüge gesendet werden. Audio, der übrige Verlauf, Wörterbuch, Statistiken und Gerätekennungen werden nicht gesendet.",
          },
        ],
        bullets: [
          "Markiere Einträge im Verlauf und tippe auf „Fragen“, um nur zu diesen Aufnahmen zu fragen, bis zu 50 auf einmal.",
          "Ist im Verlauf ein Filter gesetzt, bietet das Menü oben zusätzlich „Aktuelle Filter“ an. Enthält die Inbox offene Einträge, bietet es zusätzlich „Inbox“ an.",
          "Liest sich dein Suchtext im Verlauf wie eine Frage, bietet der Verlauf an, sie in „Fragen zum Verlauf“ zu stellen.",
          "Gespräche werden gespeichert. Die Uhr-Taste listet sie auf, „Neues Gespräch“ beginnt ein neues. Mit Verlaufs-Sync erscheinen sie auch auf deinem anderen iPhone und iPad, und ein Gespräch, das du löschst, wird auch dort gelöscht.",
          "„Alle Gespräche löschen“ unter Einstellungen > Fragen zum Verlauf entfernt die gespeicherten Gespräche und behält deine Aufnahmen. Löschst du deinen ganzen Verlauf mit „Gesamten Verlauf löschen“, werden auch die Gespräche gelöscht.",
          "Für Fragen, die anders formuliert sind als das Gesagte, lädst du unter Einstellungen > Fragen zum Verlauf das optionale Suchmodell. Stelle „Semantische Suche“ auf „TypeWhisper-Suchmodell“ und tippe auf „Suchmodell laden“. Es ist ein einmaliger Download von etwa 334 MB. Bis es vorbereitet ist, nutzen Antworten die Volltextsuche.",
          "Suchindex und Suchmodell bleiben auf diesem Gerät und werden weder gesichert noch synchronisiert.",
          "Ohne Schreibdienst zeigt „Fragen zum Verlauf“ die gefundenen Stellen. Für Antworten wählst du unter Einstellungen > Schreibdienste einen Dienst.",
          "Siri antwortet auch: Sag „Frag TypeWhisper zu meinen Aufnahmen“ und hör eine kurze Antwort. Die Frage wird in „Fragen zum Verlauf“ gespeichert.",
        ],
      },
      {
        title: "Sprecher, Fragen und Korrekturen mit Premium",
        bullets: [
          "„Sprecher erkennen“ unterscheidet Sprecher nach der Transkription auf dem Gerät. Schalte es für ein Format unter „Erweitert“ oder in der Dateitranskription ein oder starte es über das Menü eines Verlaufseintrags. „Besprechungsnotizen“ erkennt Sprecher standardmäßig.",
          "„Sprecher benennen“ gibt den Sprechern Namen. Im Transkript weist du eine Wortmeldung einem anderen Sprecher zu oder teilst sie auf.",
          "„Stimme in künftigen Aufnahmen erkennen“ sichert ein Sprecherprofil, das den Namen in späteren Aufnahmen vorschlägt. Sprecherprofile bleiben auf dem Gerät, werden nicht synchronisiert und enthalten kein Audio. Du verwaltest sie unter Einstellungen > Sprecherprofile.",
          "Ab iOS und iPadOS 26 läuft die Sprechererkennung weiter, wenn du die App verlässt, und eine Live-Aktivität zeigt „Sprecher werden erkannt…“ mit dem Fortschritt. Die Seite der Aufnahme zeigt denselben Fortschritt. Stoppst du sie in der Live-Aktivität, bleibt das Audio für einen neuen Versuch erhalten. Auf früheren Versionen geht sie weiter, sobald du TypeWhisper wieder öffnest.",
          "Ähnliche Stimmen und gleichzeitiges Sprechen können zu falschen Zuordnungen führen, die du im Transkript korrigierst.",
          "„Fragen zum Transkript“ beantwortet Fragen zu einer einzelnen Aufnahme über deinen gewählten Schreibdienst. Es hat dasselbe Layout wie „Fragen zum Verlauf“, und auch dort kannst du per Sprache fragen. Der Chat zeigt an, wohin Text gesendet wird, und wird nicht gespeichert.",
          "Markiere falsch erkannten Text im Transkript und wähle „Korrektur anlegen“, um eine Wörterbuchkorrektur für künftige Transkriptionen anzulegen. Das gespeicherte Transkript bleibt unverändert.",
        ],
      },
      {
        title: "Capture Inbox abarbeiten",
        paragraphs: [
          "Schnelldiktate, Apple-Watch-Aufnahmen, Kalenderentwürfe, fehlgeschlagene Aufnahmen und Aufnahmen, die abbrachen, weil TypeWhisper beendet wurde, erscheinen in der Inbox. Ein Badge und optionale private Mitteilungen machen neue Ergebnisse sichtbar.",
          "Auf dem iPad trennt die Seitenleiste Inbox, gesamten Verlauf und Gerätequellen. Wähle einen Eintrag, um ihn zu prüfen oder eine fehlgeschlagene Verarbeitung zu korrigieren. Ein fertiges Schnelldiktat oder eine fertige Watch-Aufnahme verlässt die Inbox, sobald du den Eintrag geöffnet hast. Ein Kalenderentwurf bleibt, bis du den Termin hinzufügst oder den Entwurf verwirfst.",
        ],
        image: {
          path: "/screenshots/ios/ipad/03-inbox.png",
          alt: "Ein geöffneter Eintrag aus der Capture Inbox auf dem iPad",
          layout: "tablet",
        },
      },
    ],
    next: "dictionary-and-snippets",
  },
  "dictionary-and-snippets": {
    eyebrow: "Wiederverwendbare Sprache",
    title: "Wörterbuch und Textbausteine",
    description:
      "TypeWhisper Namen und Fachbegriffe beibringen, bestätigte Korrekturen anlegen, kurze Auslöser in wiederverwendbaren Text mit dynamischen Platzhaltern verwandeln und Emoji per Namen einfügen, nach dem Diktat und in der Tastatur.",
    intro:
      "Das Wörterbuch verbessert wiederkehrendes Vokabular. Textbausteine ersetzen einen kurzen gesprochenen oder getippten Auslöser durch längeren Text.",
    sections: [
      {
        title: "Persönliches Wörterbuch aufbauen",
        steps: [
          {
            title: "Begriff hinzufügen",
            description:
              "Öffne im Tab „Wörterbuch“ den Bereich „Begriffe“ und füge Namen, Produkte, Abkürzungen oder Fachbegriffe hinzu, die die Spracherkennung kennen soll.",
          },
          {
            title: "Bei Bedarf Korrektur hinterlegen",
            description:
              "Ordne unter „Korrekturen“ einer wiederkehrenden falschen Form exakt den Text zu, den TypeWhisper verwenden soll.",
          },
          {
            title: "Mit der aktiven Engine testen",
            description:
              "Lokale Engines unterscheiden sich bei der Vokabelunterstützung. Teste kurz und passe Stärke oder Korrektur an, wenn verfügbar.",
          },
        ],
        bullets: [
          "Mit Premium markierst du falsch erkannten Text in einem Transkript und wählst „Korrektur anlegen“.",
          "Mit Premium nimmt „Getippte Wörter lernen“ unter Einstellungen > Tastatur > Tippen ein unbekanntes Wort auf, sobald du es innerhalb eines Monats dreimal mit der TypeWhisper-Tastatur getippt hast. Wörter, die nach Tippfehlern aussehen, werden übersprungen.",
          "„Namen aus Kontakten“ im Tab „Wörterbuch“ übernimmt Vornamen, Nachnamen, Spitznamen und Firmennamen deiner Kontakte in die Begriffe. Beim ersten Import fragt iOS nach dem Zugriff. TypeWhisper liest nur diese Namen, nie Telefonnummern oder E-Mail-Adressen. „Firmennamen einbeziehen“ und „Beim Start von TypeWhisper abgleichen“ sind dort Optionen, und „Importierte Namen entfernen“ löscht die importierten Namen wieder.",
          "In den Begriffen zeigen „Automatisch gelernt“ und „Aus Kontakten“, woher ein Begriff stammt. Die Spracherkennung nimmt nur eine begrenzte Zahl von Begriffen auf. Selbst hinzugefügte Begriffe kommen zuerst, dann automatisch gelernte, dann Namen aus Kontakten, jeweils die neuesten zuerst. Passen nicht alle Begriffe, sagt die Liste, wie viele genutzt werden.",
          "Steht eine E-Mail-Adresse in den Begriffen, schreibt TypeWhisper die gesprochene Adresse als Adresse. Mit anna@examplelabs.com in den Begriffen wird aus „Anna at Example Labs dot com“ anna@examplelabs.com. Du musst die ganze Adresse sprechen.",
          "Cohere Transcribe 2 und Transcribe 2 Nano schreiben deine Begriffe so, wie du sie gespeichert hast, auch seltene Namen, die sie anders hören.",
        ],
        image: {
          path: "/screenshots/ios/06-dictionary.png",
          alt: "Begriffe im TypeWhisper-Wörterbuch mit Namen aus Kontakten auf dem iPhone",
          layout: "phone",
        },
      },
      {
        title: "Textbaustein erstellen",
        steps: [
          {
            title: "Merkbaren Auslöser wählen",
            description:
              "Öffne Einstellungen > Textbausteine und tippe auf „Textbaustein erstellen“. Nutze eine kurze Formulierung, die selten versehentlich vorkommt, etwa Meeting-Link oder Support-Signatur.",
          },
          {
            title: "Ersetzung schreiben",
            description:
              "Trage den vollständigen Text ein und entscheide mit „Groß-/Kleinschreibung beachten“, ob die Schreibweise zählt.",
          },
          {
            title: "Dynamische Werte einsetzen",
            description:
              "Füge Datum, Uhrzeit, Datum und Uhrzeit oder Zwischenablage über die Chips im Editor ein.",
          },
          {
            title: "Nach dem Diktat verwenden",
            description:
              "Sprich den Auslöser. TypeWhisper ersetzt ihn nach der Transkription.",
          },
        ],
        bullets: [
          "Tippe in der TypeWhisper-Tastatur den Auslöser und ein Leerzeichen oder einen Zeilenumbruch, um den Textbaustein einzufügen. Löschst du direkt danach, kommt der Auslöser zurück.",
          "„Textbausteine“ unter „Werkzeuge“ in der Tastatur listet deine Textbausteine auf.",
          "„Textbausteine beim Tippen ersetzen“ unter Einstellungen > Tastatur > Tippen schaltet das Ersetzen beim Tippen ein oder aus.",
          "Ein Textbaustein mit dem Zwischenablage-Platzhalter, der per Sync auf dieses Gerät gekommen ist, fügt deine Zwischenablage erst ein, wenn du unter Einstellungen > Textbausteine bei ihm auf „Zwischenablage erlauben“ tippst. Bis dahin bleibt der Platzhalter als Text stehen.",
        ],
        code: [
          "{{DATE}}",
          "{{TIME}}",
          "{{DATETIME}}",
          "{{CLIPBOARD}}",
          "{{DATE:yyyy-MM-dd}}",
        ],
      },
      {
        title: "Nur synchronisieren, wenn du es willst",
        paragraphs: [
          "Wörterbuch und Textbausteine funktionieren lokal ohne Account oder Abo. Premium kann sie zwischen deinen TypeWhisper-Installationen über „Automatik iCloud“ oder einen mit Apples Dateiauswahl gewählten Cloud-Ordner synchronisieren. Der Sync braucht kein TypeWhisper-Konto.",
        ],
      },
      {
        title: "Wörterbuch importieren und exportieren",
        steps: [
          {
            title: "Menü im Tab Wörterbuch öffnen",
            description:
              "Tippe oben rechts auf das Menü und wähle „Aus anderer App importieren“.",
          },
          {
            title: "Datei wählen",
            description:
              "TypeWhisper liest TypeWhisper-JSON, kompatibles JSON, Wispr-Flow-kompatibles CSV und einfache Textlisten.",
          },
          {
            title: "Vorschau prüfen",
            description:
              "Die Vorschau zeigt das erkannte Format, die importbereiten Begriffe und Korrekturen, Duplikate, ungültige Zeilen und die ersten Einträge.",
          },
          {
            title: "Importieren",
            description:
              "Vorhandene Einträge und Duplikate bleiben unverändert. Der Import läuft vollständig auf dem Gerät.",
          },
        ],
        bullets: [
          "„Wörterbuch exportieren“ im selben Menü speichert deine Einträge als JSON-Datei.",
          "„Gesamtes Wörterbuch löschen“ entfernt alle Begriffe und Korrekturen. Ist der Premium-Sync eingeschaltet, wird die Löschung auf deine anderen Geräte synchronisiert.",
        ],
      },
      {
        title: "Emoji per Namen einfügen",
        paragraphs: [
          "Sag beim Diktieren einen Emoji-Namen und danach „Emoji“, zum Beispiel „Daumen hoch Emoji“ für 👍 oder „rotes Herz Emoji“ für ❤️. TypeWhisper setzt das Emoji an die Stelle der Wörter.",
        ],
        bullets: [
          "Emoji-Namen funktionieren auf Deutsch und Englisch, in der App und mit der Tastatur.",
          "„Unterstützte Emoji“ unter Einstellungen > Intelligente Formatierung listet die Namen auf, die du sagen kannst.",
          "Schalte dort „Emoji per Namen“ aus, wenn die Wörter so bleiben sollen, wie du sie gesagt hast.",
        ],
      },
    ],
    next: "watch-and-shortcuts",
  },
  "watch-and-shortcuts": {
    eyebrow: "Erfassen, ohne zuerst die App zu öffnen",
    title: "Apple Watch, Kurzbefehle, Widgets und Aktionstaste",
    description:
      "Am Handgelenk aufnehmen und jede Aufnahme verfolgen, Schnelldiktate in der Inbox sammeln, Automationen aus den TypeWhisper-Aktionen bauen und Siri, CarPlay und Widgets nutzen.",
    intro:
      "TypeWhisper kann über Apple Watch, Kontrollzentrum, Kurzbefehl, Siri, Widget oder Aktionstaste starten. Ergebnisse im Hintergrund landen zur späteren Prüfung in der Capture Inbox.",
    sections: [
      {
        title: "Mit der Apple Watch aufnehmen",
        steps: [
          {
            title: "TypeWhisper auf der Watch öffnen",
            description:
              "Tippe auf das Profil oder drehe die Digital Crown, um es zu wechseln. Die Watch führt die Formate deines iPhones als „Profile“.",
          },
          {
            title: "Am Handgelenk starten und stoppen",
            description:
              "Timer und Wellenform zeigen die laufende Aufnahme. Auf unterstützten Modellen startest und stoppst du die Aufnahme mit Doppeltippen.",
          },
          {
            title: "Übertragung verfolgen",
            description:
              "Jede Aufnahme zeigt ihren Status, mit Haptik bei jedem Schritt: „Wartet auf das iPhone“, „Wird übertragen“, „Wird auf dem iPhone transkribiert“ und „Transkription fertig“. Während dein iPhone eine Aufnahme empfängt oder transkribiert, pulsiert das Statussymbol.",
          },
          {
            title: "Ergebnis prüfen",
            description:
              "Öffne auf der Watch eine Transkription unter „Zuletzt“, um sie zu lesen, vorlesen zu lassen oder zu teilen. Auf dem iPhone öffnest du Mitteilung oder Capture Inbox, kontrollierst das Transkript oder wiederholst einen fehlgeschlagenen Schritt.",
          },
        ],
      },
      {
        title: "Verfügbare Kurzbefehle-Aktionen",
        bullets: [
          "Schnelldiktat startet oder stoppt eine Aufnahme und speichert das Ergebnis in der Inbox.",
          "Aufnahme starten, Aufnahme stoppen und Aufnahme pausieren oder fortsetzen steuern die aktive Aufnahme.",
          "Audiodatei transkribieren übergibt eine gewählte Datei an TypeWhisper.",
          "Letzte Transkription abrufen gibt den Text an die nächste Kurzbefehl-Aktion weiter.",
          "Letzte Transkription kopieren legt das Ergebnis in die Zwischenablage.",
          "Mit Premium beantwortet „Frage zur letzten Aufnahme“ eine Frage zu deiner neuesten Aufnahme.",
          "Mit Premium beantwortet „Fragen zu meinen Aufnahmen“ eine Frage zu all deinen Aufnahmen. Die Antwort wird vorgelesen und in „Fragen zum Verlauf“ gespeichert.",
          "Schnelldiktat und Aufnahme starten nehmen eine Sprache, ein Format und ein Übersetzungsziel an.",
        ],
        callout: {
          title: "Aktionstaste",
          description:
            "Erstelle einen Kurzbefehl mit Schnelldiktat und weise ihn anschließend in den iOS-Einstellungen der Aktionstaste zu. Dieselbe Aktion kann in unterstützten Widgets liegen.",
        },
      },
      {
        title: "Komplikationen, Smart-Stapel und Kontrollzentrum auf der Watch",
        image: {
          path: "/screenshots/ios/watch/02-recording.png",
          alt: "Laufende TypeWhisper-Aufnahme auf der Apple Watch",
          layout: "wide",
        },
        bullets: [
          "Die Komplikation „Aufnehmen“ startet eine Aufnahme vom Zifferblatt aus.",
          "Das Widget „Letzte Transkription“ zeigt deine neueste Transkription im Smart-Stapel.",
          "Unter watchOS 26 kannst du das Steuerelement „Aufnahme starten“ zum Kontrollzentrum der Watch hinzufügen.",
          "Private Mitteilungen können melden, wenn Watch-Aufnahme oder Schnelldiktat fertig verarbeitet sind.",
          "Bei verzögerter Übertragung beide Geräte verbunden lassen und TypeWhisper auf dem iPhone öffnen.",
        ],
      },
      {
        title: "Über Kontrollzentrum oder Aktionstaste starten",
        paragraphs: [
          "Das Steuerelement „Aufnahme starten“ startet eine neue TypeWhisper-Aufnahme, auch wenn TypeWhisper nicht geöffnet ist. Dieselben Schritte findest du in TypeWhisper unter Einstellungen > Kontrollzentrum & Aktionstaste.",
        ],
        steps: [
          {
            title: "Steuerelement zum Kontrollzentrum hinzufügen",
            description:
              "Öffne das Kontrollzentrum und tippe auf die Hinzufügen-Taste. Tippe auf „Steuerelement hinzufügen“, suche nach TypeWhisper und wähle „Aufnahme starten“.",
          },
          {
            title: "Der Aktionstaste zuweisen",
            description:
              "Öffne in den iOS-Einstellungen „Aktionstaste“ und streiche zu „Steuerelemente“. Wähle „Aufnahme starten“ von TypeWhisper. Das funktioniert auf unterstützten iPhone-Modellen.",
          },
        ],
      },
      {
        title: "Siri, CarPlay und Widgets",
        bullets: [
          "Siri liest deine neueste Notiz vor, zum Beispiel mit „Lies meine neueste Notiz aus TypeWhisper vor“.",
          "Mit Premium beantwortet Siri Fragen zu deiner letzten Aufnahme, zum Beispiel mit „Frag TypeWhisper zu meiner letzten Aufnahme“. Die Antwort wird vorgelesen, und nichts wird gespeichert.",
          "Mit Premium beantwortet Siri auch Fragen zu all deinen Aufnahmen, zum Beispiel mit „Frag TypeWhisper zu meinen Aufnahmen“. Du hörst eine kurze Antwort, und die Frage wird in „Fragen zum Verlauf“ gespeichert.",
          "Solange dein iPhone gesperrt ist, lesen Siri und Kurzbefehle deine Aufnahmen nicht vor, kopieren sie nicht, beantworten keine Fragen dazu und stoppen keine Aufnahme. „Siri im Sperrzustand erlauben“ unter Einstellungen > Allgemein > Siri und Kurzbefehle schaltet das für die freihändige Nutzung ein, zum Beispiel im Auto. Dann kann das auch jeder in der Nähe des gesperrten Geräts.",
          "„TypeWhisper pausieren“ und „TypeWhisper fortsetzen“ pausieren eine laufende Aufnahme oder setzen sie fort.",
          "In CarPlay zeigt eine laufende Aufnahme Tasten zum Pausieren und Stoppen.",
          "Das Widget „Schnellaufnahme“ hält auf dem Home-Bildschirm einen Gedanken fest, zeigt deine Inbox und markiert Einträge als erledigt.",
          "Während einer Aufnahme auf dem iPhone zeigen Sperrbildschirm und Dynamic Island die Wellenform. Mit „Live-Text außerhalb der App“ unter Einstellungen > Allgemein kann dort auch der neueste Live-Text erscheinen. Auf dem Sperrbildschirm kann iOS ihn ausblenden, wo es private Inhalte verbirgt.",
        ],
      },
    ],
    next: "privacy-and-premium",
  },
  "privacy-and-premium": {
    eyebrow: "Kontrolle und Eigentum",
    title: "Datenschutz, Cloud-Anbieter und Premium",
    description:
      "Verstehen, was auf dem Gerät bleibt, was „Nur lokal“ ausschaltet, was ein gewählter Anbieter oder dein Mac erhält, warum die Tastatur Vollzugriff braucht, welche Funktionen Premium benötigen und wie du Premium kaufst, wiederherstellst oder einlöst.",
    intro:
      "Lokales Diktieren, Wörterbuch, Textbausteine und Tastatur benötigen weder Account noch Abo. Cloud-Verarbeitung und Premium sind optionale Ebenen mit getrennten Datenwegen.",
    sections: [
      {
        title: "Was lokal bleibt",
        bullets: [
          "Lokale Engines verarbeiten Aufnahme-Audio auf iPhone oder iPad.",
          "Apple Intelligence und geladene Schreibmodelle verarbeiten Text vollständig auf dem Gerät.",
          "TypeWhisper enthält keine Werbung und kein Drittanbieter-Tracking.",
          "Lokaler Verlauf, Wörterbuch, Textbausteine, Formate und Modelle bleiben im App-Speicher, solange du keinen Export oder Sync aktivierst.",
          "Sprecherprofile und Statistiken bleiben auf dem Gerät, auf dem sie entstanden sind.",
          "„Fragen zum Verlauf“ durchsucht deinen Verlauf auf dem Gerät. Der Suchindex und das optionale Suchmodell bleiben auf dem Gerät und werden weder gesichert noch synchronisiert.",
          "Normales Tippen mit der Tastatur funktioniert ohne Vollzugriff.",
          "Was die Tastatur aus deinem Tippen lernt, etwa wo du die Tasten triffst und welche Wörter du behältst, bleibt auf dem Gerät.",
          "„Namen aus Kontakten“ liest nur Namen, Spitznamen und Firmennamen der Kontakte, die du für TypeWhisper freigibst. Telefonnummern, E-Mail-Adressen und andere Angaben werden nie gelesen, und die Tastatur greift nie auf Kontakte zu. Importierte Namen sind Wörterbuchbegriffe. Wie deine anderen Begriffe werden sie mit dem Premium-Sync synchronisiert, und ein Cloud-Sprachdienst, den du auswählst, kann sie als Vokabelhinweise erhalten.",
          "„Nur lokal“ unter Einstellungen > Allgemein > Datenschutz schaltet die Spracherkennung in der Cloud und Schreibdienste aus, die Text an einen Server senden. Audio und Text bleiben dann auf dem Gerät, deinem gekoppelten Mac und in deinem lokalen Netzwerk. Verwaltet deine Organisation diese Einstellung, kannst du sie nicht ändern.",
          "Eine Organisation, die dein Gerät verwaltet, kann die Spracherkennung in der Cloud, Schreibdienste und „Fragen zum Verlauf“ ausschalten. Im App Store für das chinesische Festland sind Schreibdienste, „Fragen zum Verlauf“ und die Spracherkennung in der Cloud nicht verfügbar. Die Spracherkennung auf dem Gerät und auf deinem gekoppelten Mac funktioniert in beiden Fällen weiter.",
          "Ein Ergebnis, das TypeWhisper nach einer Aufnahme von selbst in die Zwischenablage kopiert, bleibt auf dem Gerät und wird nicht über die allgemeine Zwischenablage weitergegeben.",
        ],
      },
      {
        title: "Wann Daten das Gerät verlassen",
        bullets: [
          "Eine Cloud-Sprach-Engine erhält Audio nur, wenn du diesen Anbieter einrichtest und auswählst.",
          "Ein Cloud-Schreibanbieter erhält den Text, der für die von dir gestartete Schreibaktion nötig ist.",
          "Mit einem gekoppelten Mac sendet TypeWhisper Aufnahmen und Text verschlüsselt über das lokale Netzwerk an deinen gekoppelten Mac. Auf dem Mac ausgewählte Modelle können dort eingerichtete Cloud-Anbieter nutzen.",
          "„Fragen zum Transkript“ sendet das Transkript und deine Fragen nur dann an deinen gewählten Schreibdienst, wenn du eine Frage abschickst.",
          "„Fragen zum Verlauf“ sendet für jede Frage deine Frage und die passenden Auszüge an deinen gewählten Schreibdienst, außer er läuft auf dem Gerät. Ein Cloud-Schreibdienst fragt vor der ersten Frage einmal nach. Audio, der übrige Verlauf, Wörterbuch, Statistiken und Gerätekennungen werden nicht gesendet.",
          "Der Tastatur-Vollzugriff erlaubt Tastatur und TypeWhisper-App, kurzlebigen Aufnahmezustand und Ergebnis zu teilen. Mit „In der Tastatur aufnehmen“, das standardmäßig eingeschaltet ist, nimmt die Tastatur selbst auf und transkribiert mit der gewählten Spracherkennung. Sonst nimmt die App auf. Ein Cloud-Dienst erhält das Audio nur, wenn du ihn gewählt hast.",
          "„Mit iCloud-Schlüsselbund synchronisieren“ unter Einstellungen > Allgemein ist standardmäßig ausgeschaltet. Ist es eingeschaltet, werden die API-Schlüssel der integrierten Anbieter über den iCloud-Schlüsselbund synchronisiert. Er ist Ende-zu-Ende-verschlüsselt, daher können nur Geräte, die bei deinem Apple Account angemeldet sind, die Schlüssel lesen. Schlüssel für selbst hinzugefügte Server bleiben auf diesem Gerät. Mit „Nur lokal“ oder auf einem Gerät, das eine Organisation verwaltet, bleiben API-Schlüssel auf diesem Gerät.",
          "Premium-Berechtigungsanfragen enthalten Account-, Geräte- und Kaufstatus, nicht Wörterbuch- oder Textbaustein-Inhalte.",
        ],
      },
      {
        title: "Was Premium ergänzt",
        bullets: [
          "Ein frisches Transkript verbessern und TypeWhisper bestätigte Korrekturen beibringen.",
          "Prüfbare E-Mail-Entwürfe mit Betreff und Text erstellen und Kalendertermine, die du vor dem Sichern prüfst.",
          "„Fragen zum Transkript“ beantwortet Fragen zu einer Aufnahme über deinen gewählten Schreibdienst.",
          "„Fragen zum Verlauf“ beantwortet Fragen zu all deinen Aufnahmen mit ihren Quellen, auch über Siri, und speichert die Gespräche.",
          "„Beim Sprechen schreiben“ zeigt deine Wörter beim Diktieren mit der Tastatur schon im Textfeld. Die schnellere Metal-Engine führt Transcribe 2 Nano in der Tastatur aus. Direkt in der Tastatur zu diktieren ist kostenlos.",
          "„Deinen Mac nutzen“ transkribiert und schreibt mit den Modellen und Workflows deines gekoppelten Macs. Dafür brauchst du TypeWhisper für Mac ab Version 1.8 im selben lokalen Netzwerk und Zugang zu den Premium-Funktionen auf beiden Geräten.",
          "Sprecher auf dem Gerät unterscheiden, benennen und auf Wunsch lokale Sprecherprofile sichern.",
          "Deine Wörter im Tab „Aufnehmen“ schon während der Aufnahme mit Parakeet, Transcribe 2, WhisperKit oder „Live lokal“ sehen und das Live-Transkript jederzeit kopieren.",
          "Wörterbuchkorrekturen aus markiertem Transkripttext anlegen und die Tastatur getippte Wörter lernen lassen.",
          "Wörterbuch und Textbausteine zwischen deinen iPhone- und iPad-Installationen synchronisieren.",
          "Optional Text und Metadaten aus Verlauf und Inbox synchronisieren, zusammen mit deinen Gesprächen aus „Fragen zum Verlauf“. Audio-Sync gilt nur für neue Einträge nach der Aktivierung.",
        ],
        callout: {
          title: "Dein gewählter Cloud-Speicher",
          description:
            "Wähle „Automatik iCloud“ oder einen Ordner über Apples Dateiauswahl. Synchronisierte Inhalte laufen über diesen Speicher und nicht über den TypeWhisper-Berechtigungsdienst.",
        },
      },
      {
        title: "Sync aktivieren oder entfernen",
        steps: [
          {
            title: "Einstellungen > Premium öffnen",
            description:
              "Der Sync braucht Premium-Zugang über einen App-Store-Kauf, einen wiederhergestellten Kauf oder eine verbundene Lizenz. Der Sync selbst braucht keine Anmeldung, weil er über dein iCloud oder den gewählten Ordner läuft.",
          },
          {
            title: "Sync-Modus wählen",
            description:
              "Stelle „Modus“ auf „Automatik iCloud“, „Cloud-Ordner“ oder „Aus“. Für „Cloud-Ordner“ tippst du auf „Cloud-Ordner auswählen“.",
          },
          {
            title: "Verlauf und Audio festlegen",
            description:
              "„Verlauf und Inbox synchronisieren“ ist optional und nimmt deine vorhandenen Texte mit auf. Solange es eingeschaltet ist, werden auch gespeicherte Gespräche aus „Fragen zum Verlauf“ synchronisiert. „Audio für neue Einträge synchronisieren“ betrifft nur Einträge, die nach dem Einschalten entstehen.",
          },
          {
            title: "Geräte prüfen und synchronisieren",
            description:
              "„Geräte“ listet die Geräte auf, die synchronisiert haben. „Jetzt synchronisieren“ startet sofort einen Sync. Dauert ein Sync länger, zeigt eine Leiste den Fortschritt.",
          },
          {
            title: "Anderen Apple Account bestätigen",
            description:
              "Ist auf diesem Gerät ein anderer Apple Account angemeldet als vorher, fragt TypeWhisper „Mit diesem Account synchronisieren?“, bevor es etwas hochlädt. „Synchronisieren“ führt deine Einträge mit denen in dieser iCloud zusammen. „Ausschalten“ beendet den Sync auf diesem Gerät.",
          },
          {
            title: "Größere Löschungen prüfen",
            description:
              "Hat ein anderes Gerät mehr Einträge gelöscht als üblich, löscht der Sync auf diesem Gerät nichts und zeigt „Löschungen prüfen“ mit der Zahl der Aufnahmen, Wörterbucheinträge, Textbausteine und Gespräche. „Auf diesem Gerät löschen“ wendet die Löschungen an. „Alles behalten“ behält die Einträge und synchronisiert sie zurück auf deine anderen Geräte.",
          },
          {
            title: "Sync-Ordner trennen oder löschen",
            description:
              "„Ordner trennen“ hebt die Ordnerauswahl auf. „Privaten Synchronisierungsordner löschen“ löscht die Sync-Daten von TypeWhisper, auch synchronisierte Gespräche aus „Fragen zum Verlauf“, aus dem gewählten Cloud-Speicher und schaltet den Sync auf diesem Gerät aus. Lokale Wörterbucheinträge, Textbausteine und Gespräche bleiben auf dem aktuellen Gerät. Schalte den Sync wieder ein, um sie erneut hochzuladen.",
          },
        ],
      },
      {
        title: "Premium kaufen, wiederherstellen oder einlösen",
        bullets: [
          "Öffne Einstellungen > Premium. Du kaufst Premium dort ohne Konto. Dein Premium-Zugang gilt auf iPhone und iPad.",
          "Die Premium-Seite zeigt das Monatsabo und den Lifetime-Kauf mit den aktuellen App-Store-Preisen. Die Taste für das Monatsabo nennt den Preis pro Monat.",
          "„Geräte verbinden“ ist ein optionaler Schritt unter den Angeboten. Melde dich dort mit Apple an, damit Premium auf deinen anderen Geräten verfügbar bleibt und du eine vorhandene TypeWhisper-Lizenz verbinden kannst.",
          "„App Store-Kauf wiederherstellen“ holt einen früheren Kauf zurück.",
          "„Code einlösen“ öffnet das App-Store-Fenster für einen Angebotscode.",
          "„Vorhandene TypeWhisper-Lizenz verbinden“ aktiviert dieses iPhone oder iPad als ein Gerät einer Lizenz, die du schon besitzt. Den Lizenzschlüssel gibst du nur auf einer sicheren TypeWhisper-Webseite ein.",
          "Solange du angemeldet bist, bietet „Konto“ die Punkte „Abmelden“ und „TypeWhisper-Konto löschen“. Das Löschen entfernt die Konto- und Berechtigungsverknüpfung. Lokale Einträge und private Cloud-Dateien werden nicht gelöscht, und ein App-Store-Kauf bleibt aktiv.",
        ],
      },
    ],
    next: "troubleshooting",
  },
  troubleshooting: {
    eyebrow: "Häufige Fälle lösen",
    title: "Fehlerbehebung für iPhone, iPad, Tastatur und Watch",
    description:
      "Fehlende Berechtigungen, Modell-Downloads und Modellvorbereitung, Tastatur-Rückweg, Aufnahme in der Tastatur, Hardware-Tastaturen am iPad, Watch-Übertragung, „Fragen zum Verlauf“, Cloud-Anbieter und Premium-Sync prüfen.",
    intro:
      "Beginne beim genauen Einstiegspunkt des Fehlers. App-Aufnahme, Tastatur-Diktat, Watch-Transfer, Dateiimport und Sync haben jeweils andere Voraussetzungen.",
    sections: [
      {
        title: "Der App-Store-Download funktioniert nicht",
        paragraphs: [
          "Öffne die offizielle App-Store-Produktseite über die iOS-Übersicht. Falls der Download nicht verfügbar ist, prüfe iOS 18 beziehungsweise iPadOS 18 oder neuer, die Anmeldung im App Store und versuche es erneut. Nenne beim Support die genaue Meldung von Apple.",
        ],
      },
      {
        title: "Aufnahme oder lokale Transkription startet nicht",
        bullets: [
          "Öffne iOS-Einstellungen > Datenschutz & Sicherheit > Mikrofon und prüfe, ob TypeWhisper aktiviert ist.",
          "Prüfe bei Apple Speech zusätzlich die Berechtigung für Spracherkennung.",
          "Öffne in TypeWhisper Einstellungen > Spracherkennung und prüfe, ob das gewählte lokale Modell vollständig geladen und vorbereitet ist.",
          "Prüfe den freien Gerätespeicher und setze einen pausierten oder fehlgeschlagenen Download bei stabiler Verbindung fort.",
          "„Schnell und lokal“ braucht mindestens 4 GB Arbeitsspeicher, „Live lokal“ mindestens 6 GB. Auf Geräten mit weniger sagt die App das, statt das Modell zu laden.",
          "Hat iOS TypeWhisper beendet, während ein lokales Modell vorbereitet wurde, erklärt die App die wahrscheinliche Ursache und lädt dieses Modell nicht von selbst neu. Versuche es unter Einstellungen > Spracherkennung erneut oder wähle Apple Speech.",
          "Trenne eine unerwartete Bluetooth-Audioquelle oder wähle das gewünschte Mikrofon und teste erneut.",
        ],
      },
      {
        title: "Spracherkennung oder Tastatur hängt scheinbar bei der Vorbereitung",
        bullets: [
          "Die erste Vorbereitung eines lokalen Sprachmodells kann einige Minuten dauern, auf dem iPad länger. Nach einem Update von TypeWhisper oder iOS passiert sie noch einmal. Spätere Starts gehen deutlich schneller.",
          "Öffne TypeWhisper und lass die App geöffnet, bis „Spracherkennung wird vorbereitet …“ fertig ist. Während das Modell lädt, zeigen der Tab „Aufnehmen“ und Einstellungen > Spracherkennung den aktuellen Schritt.",
          "Du kannst in der Zwischenzeit aufnehmen. Stoppst du, bevor die Spracherkennung bereit ist, wartet der Eintrag im Verlauf und bekommt dort seinen Text. Die Tastatur zeigt „Spracherkennung lädt noch…“, bis sie transkribieren kann.",
          "Mach zuerst eine kurze Aufnahme in der App und diktiere danach über die Tastatur.",
          "Brauchst du sofort Text, wähle Apple Speech. Es braucht keinen Download.",
        ],
      },
      {
        title: "Tastatur fehlt oder setzt keinen Text ein",
        bullets: [
          "Füge TypeWhisper unter Einstellungen > Allgemein > Tastatur > Tastaturen > Tastatur hinzufügen hinzu oder tippe in TypeWhisper unter Einstellungen > Tastatur auf „Einstellungen öffnen“.",
          "Aktiviere „Vollen Zugriff erlauben“ für Diktat und gemeinsamen Rückgabeweg.",
          "Einstellungen > Tastatur in TypeWhisper zeigt, was fehlt, und „Tastatur einrichten“ führt dich durch die Schritte. „Tastatur ist deaktiviert“ heißt, dass TypeWhisper in den iOS-Einstellungen unter „Tastaturen“ nicht eingeschaltet ist, „Vollzugriff ist deaktiviert“, dass „Vollen Zugriff erlauben“ noch fehlt. Steht dort „Warte auf die Tastatur“, öffne die TypeWhisper-Tastatur einmal, zum Beispiel im Feld „Tastatur hier ausprobieren“.",
          "Öffne die Haupt-App einmal, erteile Mikrofon- und Sprachberechtigung und teste dort eine Aufnahme.",
          "Teste in einem normalen Textfeld. iOS erlaubt Drittanbieter-Tastaturen in manchen sicheren Feldern nicht.",
          "Öffnet sich TypeWhisper für ein Diktat, kehre über den Hinweis „Nach oben, dann nach links wischen“ oder den Link zur vorherigen App zurück und lasse die TypeWhisper-Tastatur bis zur Einfügung gewählt.",
          "Ein Format, das in der Tastatur mit „Einrichtung erforderlich“ markiert ist, braucht zuerst eine Spracherkennung oder einen Schreibdienst.",
        ],
      },
      {
        title: "Die Tastatur öffnet trotzdem TypeWhisper",
        bullets: [
          "Prüfe, ob „In der Tastatur aufnehmen“ unter Einstellungen > Tastatur > Tastatur-Diktat eingeschaltet ist. Premium brauchst du dafür nicht.",
          "Es funktioniert mit Apple Speech, „Schnell und lokal“, „Schnell und lokal Ultra“, Fluid Speech Pro, Cohere Transcribe 2 Nano und Cloud-Diensten mit gespeichertem API-Schlüssel, mit Premium auch mit „Live lokal“. WhisperKit, die anderen Modelle von Cohere Transcribe und dein Mac öffnen die App. Ein Format mit eigener Spracherkennung unter „Erweitert“ nutzt diese.",
          "„Live lokal“ öffnet die App, bis sein Modell für die Diktiersprache für die Tastatur vorbereitet ist. Transcribe 2 Nano braucht seine Kopie für die Tastatur. Du findest sie in den Einstellungen der Cohere-Transcribe-Modelle unter Einstellungen > Spracherkennung im Abschnitt „Nano in der Tastatur“.",
          "Ist TypeWhisper von einem früheren Diktat noch bereit, nimmt die App ohne App-Wechsel auf.",
          "Kann die Tastatur die Aufnahme nicht starten, öffnet sich TypeWhisper und nimmt stattdessen auf. Prüfe, ob TypeWhisper unter iOS-Einstellungen > Datenschutz & Sicherheit > Mikrofon Zugriff hat und „Vollen Zugriff erlauben“ eingeschaltet ist.",
        ],
      },
      {
        title: "Tastatur fehlt neben einem Magic Keyboard",
        bullets: [
          "iPadOS blendet Tastaturen von Drittanbietern aus, solange eine Hardware-Tastatur verbunden ist.",
          "Schalte die Bildschirmtastatur unter Einstellungen > Bedienungshilfen > Tippen > AssistiveTouch ein. Die TypeWhisper-Tastatur erscheint dann neben der Hardware-Tastatur.",
          "Ist eine Hardware-Tastatur verbunden, zeigt die TypeWhisper-Tastatur nur ihre Werkzeuge. Möchtest du die Buchstabentasten behalten, schalte unter Einstellungen > Tastatur > Tastaturmodus „Nur Werkzeuge mit Hardware-Tastatur“ aus.",
          "Um die TypeWhisper-Tastatur auf dem iPad auszublenden, tippe auf die Taste unten rechts.",
        ],
      },
      {
        title: "Watch-Aufnahme oder Schnelldiktat hängt in der Inbox",
        bullets: [
          "Lasse iPhone und Watch über Bluetooth oder WLAN verbunden und öffne TypeWhisper auf dem iPhone.",
          "Prüfe vor längeren Aufnahmen den freien Speicher auf der Watch.",
          "Öffne den Inbox-Eintrag, um zu sehen, ob Übertragung oder Transkription fehlgeschlagen ist, und wiederhole diesen Schritt.",
          "Aktiviere TypeWhisper-Mitteilungen, wenn du über abgeschlossene Hintergrundverarbeitung informiert werden möchtest.",
        ],
      },
      {
        title: "„Fragen zum Verlauf“ findet nichts oder antwortet nicht",
        bullets: [
          "„Fragen zum Verlauf“ braucht Premium.",
          "Ohne Schreibdienst zeigt „Fragen zum Verlauf“ nur die gefundenen Stellen. Wähle einen Schreibdienst unter Einstellungen > Schreibdienste.",
          "Tippe bei einem Cloud-Schreibdienst auf „Fragen zum Verlauf erlauben“ und bestätige, damit deine Frage und die passenden Auszüge gesendet werden dürfen.",
          "Beim ersten Öffnen bereitet TypeWhisper deinen Verlauf für die Suche vor. Warte, bis „Verlauf wird vorbereitet …“ fertig ist.",
          "Formulierst du eine Frage anders als das Gesagte, lade das Suchmodell unter Einstellungen > Fragen zum Verlauf. „Index neu aufbauen“ baut dort den Suchindex neu auf.",
        ],
      },
      {
        title: "Cloud-Verarbeitung oder Premium-Sync schlägt fehl",
        bullets: [
          "Prüfe Zugangsdaten und Netzwerkverbindung des gewählten Anbieters mit einer kurzen Aufnahme.",
          "Fällt ein Cloud-Dienst aus, transkribiert stattdessen Apple Speech. Das Ergebnis in der App nennt den Dienst und seinen Fehler, zum Beispiel, dass er den API-Schlüssel abgelehnt hat. Die Tastatur zeigt einen Hinweis wie „Apple Speech statt ElevenLabs“ mit „Konfigurieren“, das die Einstellungen der Spracherkennung öffnet.",
          "Fehlen Cloud-Dienste oder lassen sie sich nicht auswählen, prüfe, ob „Nur lokal“ unter Einstellungen > Allgemein > Datenschutz eingeschaltet ist. Auch eine Organisation, die dein Gerät verwaltet, und der App Store für das chinesische Festland schalten sie aus, und TypeWhisper sagt das dann.",
          "Meldet TypeWhisper, dass der API-Schlüssel nicht gesendet wurde, verwendet der von dir hinzugefügte Server HTTP. Schalte in den Einstellungen dieses Servers „API-Schlüssel unverschlüsselt senden“ ein oder verwende eine HTTPS-Adresse.",
          "Wechsle auf eine lokale Engine, um Anbieterprobleme von Mikrofon- oder Modellproblemen zu trennen.",
          "Um deinen Mac zu nutzen, brauchen beide Geräte dasselbe lokale Netzwerk, TypeWhisper für Mac ab Version 1.8 und Zugang zu den Premium-Funktionen. Der Mac muss gekoppelte Geräte erlauben.",
          "„QR-Code scannen“ braucht TypeWhisper für Mac ab Version 1.9 und den Kamerazugriff für TypeWhisper. Fehlt eines davon, wähle den Mac unter „Macs in diesem Netzwerk“. Hast du dieses iPhone auf dem Mac entfernt, tippe auf „Diesen Mac vergessen“ und kopple erneut.",
          "Prüfe für Premium-Sync den Premium-Zugang, den gewählten Modus und den Zugriff auf den Cloud-Ordner. Die Anmeldung mit Apple ist für den Sync nicht nötig.",
          "Fehlen auf einem anderen Gerät ältere Einträge, nachdem du früher den Sync-Ordner gewechselt hast, öffne TypeWhisper ab Version 1.4 auf dem Gerät, das sie noch hat. Es prüft das nach dem Update einmal und sendet, was fehlt.",
          "Nutze „Jetzt synchronisieren“ nach dem erneuten Verbinden. Wähle einen Ordner neu, wenn iOS den Zugriff nicht mehr bereitstellt.",
          "Ein Ordner aus Nextcloud oder einer ähnlichen Speicher-App, die andere Apps ihre Ordner nicht öffnen lässt, kann nicht als Sync-Ordner dienen. TypeWhisper sagt das neben der Ordnerzeile. Wähle einen Ordner in iCloud Drive, auf diesem Gerät oder in einer anderen Speicher-App, die Ordnerzugriff unterstützt.",
          "Zeigt Einstellungen > Premium „Löschungen prüfen“, hat ein anderes Gerät mehr Einträge gelöscht als üblich. Auf diesem Gerät wird nichts gelöscht, bis du „Auf diesem Gerät löschen“ oder „Alles behalten“ wählst.",
        ],
        callout: {
          title: "Noch nicht gelöst?",
          description:
            "Nenne beim Kontakt an hello@typewhisper.com iOS-Version, Gerätemodell, Spracherkennung, Format, Aufnahmequelle und die sichtbare Fehlermeldung.",
        },
      },
    ],
  },
};

const pages: Record<Locale, Record<IosDocSlug, IosDocPage>> = { en, de };

export function getIosDocPage(locale: Locale, slug: IosDocSlug): IosDocPage {
  return pages[locale][slug];
}

export function getIosDocTitle(locale: Locale, slug: IosDocSlug): string {
  return pages[locale][slug].title;
}
