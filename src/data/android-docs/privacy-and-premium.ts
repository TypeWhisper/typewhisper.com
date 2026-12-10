import type { IosDocPage } from "@/data/ios-docs";

export const en: IosDocPage = {
  eyebrow: "Control and ownership",
  title: "Privacy, cloud providers, and Premium",
  description:
    "What stays on your phone, what cloud providers and your Mac receive, how Local Only, private fields and the bubble work, and which features need Premium on Android.",
  intro:
    "Dictation, the dictionary, snippets, the keyboard and the dictation bubble work without an account or subscription. Cloud providers and Premium are optional and use separate data paths.",
  sections: [
    {
      title: "What stays on your phone",
      bullets: [
        "Engines marked (on device), such as Parakeet, Cohere Transcribe, Whisper and Nemotron Live, turn speech into text on the phone and also work offline.",
        "History with its saved versions, Inbox, Ask History conversations, dictionary, snippets, profiles, statistics, voice profiles and kept recordings stay in the app's storage. Android backup is turned off for TypeWhisper.",
        "What you type on the TypeWhisper keyboard is processed on the phone: word suggestions, swipe typing, auto-correction and emoji. What the keyboard learns about where you tap stays on the phone, is not part of backups and is never sent anywhere.",
        "Local Only in Settings → General → Privacy turns off cloud speech recognition and writing services that send text to a server. Audio and text then stay on your phone and your local network: on-device engines, your paired Mac and a writing server of your own on the local network keep working. Your Mac handles them with the engine and language model selected there, and a cloud provider selected on the Mac still receives them.",
        "Keep recordings in Settings → General decides how long audio is kept, from Delete after transcription to Keep forever.",
        "API keys are stored encrypted with a key from the Android Keystore. Backups and exports never include them.",
        "The app contains no advertising, analytics, crash reporting or tracking SDKs.",
        "Settings → Data and backup lets you export everything with Export all data. Delete all data removes History, recordings, Ask History conversations, dictionary, snippets, profiles, voice profiles, watched folders, statistics, settings, API keys and what the keyboard learned from this phone, unpairs your Mac, signs you out of your TypeWhisper account here and restarts the app. Downloaded models stay. Voice profiles are biometric data and stay out of exports.",
      ],
    },
    {
      title: "When data leaves your phone",
      bullets: [
        "A cloud speech engine receives your recording only if you select it and enter your own API key under Settings → Cloud providers. The audio goes directly from your phone to that provider. Engines that accept a word list also receive your dictionary terms. With Live transcription on, ElevenLabs, Soniox, Deepgram, AssemblyAI and Mistral receive your voice while you speak.",
        "Your Mac, as speech engine or writing service, receives the recording or the text over your local network, only after you paired it under Settings → Mac. If a cloud engine or a cloud language model is selected on the Mac, the Mac sends it on to that provider. The camera is used only to scan the Mac's pairing code.",
        "Android speech recognition stays on the phone when an offline language is installed. Allow online fallback lets Android send the recording to its speech provider if a language is missing. It is off by default. On phones without an on-device recognizer, Android speech recognition only works with Allow online fallback turned on; the system recognizer then sends the recording to its provider, for example Google.",
        "A writing service receives text only after you turn on Send dictations to … for rewriting in Settings → AI writing. Your paired Mac has no such switch. A writing service gets dictations that use a writing profile and text you select for rewriting or correct with Quick Fix. Plain dictation is not sent.",
        "Ask about transcript sends your questions and that transcript to your writing service; the chat is not saved. Ask History sends your question and the matching excerpts from your History, only after you allowed it in Send excerpts to …?. Audio, the rest of your History, your dictionary and statistics are not sent. With Search only, nothing is sent.",
        "Model files are downloaded from Hugging Face without account or device identifiers.",
        "Premium sign-in and purchase checks go to the TypeWhisper Premium service. They carry your account, a random ID for this installation and your purchase, never your recordings, transcripts, dictionary or snippets.",
        "Feedback and reports about AI text reach us only as an email you send from your own mail app.",
        "On phones managed by an organization, managed configuration can turn off cloud speech recognition, writing services that send text to a server, single writing services and Ask History. TypeWhisper then shows “Turned off on this device” and names the organization.",
      ],
    },
    {
      title: "Private fields, the bubble and notifications",
      bullets: [
        "In password fields, the TypeWhisper keyboard dictates without a writing profile, saves nothing to the History and cannot rewrite selected text.",
        "In incognito fields, such as a private browser tab, dictations are not saved to the History and no audio is kept. Recent dictations stay hidden in the keyboard in both kinds of fields, and the emoji you pick there are not remembered.",
        "The keyboard offers no suggestions, swipe typing or auto-correction in password, email address and web address fields, and Learn typed words never learns in password, email, web address or search fields.",
        "The dictation bubble does not appear on password fields. If Android does not report what kind of field it is, the bubble treats it as incognito.",
        "The bubble uses Android's accessibility service API only to find the text field and where windows such as the keyboard are on the screen, insert your dictation at the cursor, skip password fields, pick the profile for that app or website and, if you turn it on, send with the field's enter action. In browsers it reads the domain of the open page. This data stays on your phone and is not stored. The microphone starts only when you tap the bubble.",
        "While you record in the app, with quick dictation or with the bubble, a Recording notification is shown. For the bubble, it shows no dictated text and stays hidden on the lock screen.",
        "A finished quick dictation shows its text in a Quick dictation results notification.",
      ],
      image: {
        path: "/screenshots/android/bubble-disclosure.png",
        alt: "Disclosure dialog for the dictation bubble's accessibility access on Android",
        layout: "phone",
      },
    },
    {
      title: "What Premium adds",
      paragraphs: [
        "Dictation stays free, with every engine except Nemotron Live and Your Mac. Live transcription with a cloud engine and your own API key needs no Premium. Premium adds these features:",
      ],
      bullets: [
        "Email format: profiles with the Email format turn a dictation into a complete email with subject.",
        "Calendar event: profiles with the Calendar Event format turn a dictation into a calendar draft.",
        "Live transcription: Nemotron Live (on device) shows the text while you are still speaking.",
        "Speaker detection: tells speakers apart in longer recordings, for transcribed files and for History entries with kept audio.",
        "Ask about transcript: ask questions about a recording. Answers come from your AI writing service, and the chat is not saved.",
        "Learn typed words: the keyboard adds names and terms you type to your Dictionary, so dictation and suggestions know them.",
        "Ask History: ask questions across your whole History. TypeWhisper finds the matching passages on your phone, and answers come from your AI writing service.",
        "Mac: use the speech models, language models and workflows of your paired Mac under Settings → Mac. The Mac needs TypeWhisper with Premium as well.",
      ],
      callout: {
        title: "When Premium ends",
        description:
          "Your profiles, History and other data stay. Profiles with the Email or Calendar Event format, with Nemotron Live or Your Mac as their engine, and workflows of your Mac are marked as locked. In the keyboard and the bubble, dictations with them are inserted as plain text; on the Record tab you can choose Premium or plain dictation. Nemotron Live, Your Mac, speaker detection, Ask about transcript and Ask History ask for Premium again; Parakeet keeps transcribing on the phone for free.",
      },
      image: {
        path: "/screenshots/android/premium.png",
        alt: "Premium settings in TypeWhisper for Android with features, purchase options and account",
        layout: "phone",
      },
    },
    {
      title: "Get Premium",
      steps: [
        {
          title: "Open Settings → Premium",
          description:
            "The page lists the Premium features and shows whether Premium is active.",
        },
        {
          title: "Sign in",
          description:
            "Premium is tied to an account, so it also works after reinstalling. Sign in with Apple opens the browser: use the Apple ID from your iPhone, Mac or Windows PC, and Premium works on all of them. With Sign in with Google, Premium applies only on Android.",
        },
        {
          title: "Buy or link Premium",
          description:
            "You need to be signed in first. Buy Premium through Google Play as a monthly subscription (Monthly, or Try 2 weeks free if Google Play offers you the trial) or as a one-time purchase (Lifetime). Google Play shows the price. If you already bought a license on typewhisper.com, tap Link Polar license under Already have a license? instead.",
        },
        {
          title: "Restore later",
          description:
            "After reinstalling or on a new phone, sign in with the same account and tap Restore purchases.",
        },
      ],
      bullets: [
        "If Google Play reports a pending payment, Premium activates once Google Play confirms it.",
        "If a purchase could not be verified, tap Restore purchases again. Do not buy Premium a second time.",
      ],
    },
    {
      title: "Sign out or delete your account",
      bullets: [
        "You only need an account for Premium. If you never signed in, there is nothing to delete.",
        "Sign out on this device ends Premium on this phone. Your local data stays.",
        "If the sign-in to your TypeWhisper account runs out, Premium stays active on this phone. Only signing out ends it.",
        "Delete account in Settings → Premium removes your TypeWhisper account. Purchases stay with your Google or Apple account and can be restored later by signing in again.",
        "Deleting the account does not cancel a subscription. Cancel it in Google Play, otherwise billing continues.",
        "The account deletion page at typewhisper.com/delete-account also explains how to delete the account on the web and what is deleted.",
      ],
    },
  ],
};

export const de: IosDocPage = {
  eyebrow: "Kontrolle und Eigentum",
  title: "Datenschutz, Cloud-Anbieter und Premium",
  description:
    "Was auf dem Handy bleibt, was Cloud-Anbieter und dein Mac erhalten, wie „Nur lokal“, private Felder und die Bubble funktionieren und welche Funktionen auf Android Premium brauchen.",
  intro:
    "Diktieren, Wörterbuch, Textbausteine, Tastatur und Diktier-Bubble funktionieren ohne Konto und ohne Abo. Cloud-Anbieter und Premium sind optional und haben eigene Datenwege.",
  sections: [
    {
      title: "Was auf dem Handy bleibt",
      bullets: [
        "Engines mit dem Zusatz „(auf dem Gerät)“, etwa Parakeet, Cohere Transcribe, Whisper und Nemotron Live, machen auf dem Handy aus Sprache Text und funktionieren auch offline.",
        "Verlauf samt gespeicherten Versionen, Inbox, Unterhaltungen aus Fragen zum Verlauf, Wörterbuch, Textbausteine, Profile, Statistik, Stimmprofile und behaltene Aufnahmen bleiben im Speicher der App. Die Android-Sicherung ist für TypeWhisper abgeschaltet.",
        "Was du auf der TypeWhisper-Tastatur tippst, wird auf dem Handy verarbeitet: Wortvorschläge, Wischen, Autokorrektur und Emoji. Was die Tastatur darüber lernt, wo du tippst, bleibt auf dem Handy, ist nicht Teil von Sicherungen und wird nirgendwohin gesendet.",
        "Nur lokal unter Einstellungen → Allgemein → Datenschutz schaltet die Spracherkennung in der Cloud und Schreibdienste aus, die Text an einen Server senden. Audio und Text bleiben dann auf deinem Handy und in deinem lokalen Netzwerk: Engines auf dem Gerät, dein gekoppelter Mac und ein eigener Schreibserver im lokalen Netzwerk funktionieren weiter. Dein Mac verarbeitet sie mit der Engine und dem Sprachmodell, die dort ausgewählt sind, und ein auf dem Mac gewählter Cloud-Anbieter erhält sie weiterhin.",
        "Unter Einstellungen → Allgemein legst du mit Aufnahmen behalten fest, wie lange Audio bleibt, von Nach der Transkription löschen bis Für immer behalten.",
        "API-Schlüssel werden mit einem Schlüssel aus dem Android Keystore verschlüsselt gespeichert. Sicherungen und Exporte enthalten sie nie.",
        "Die App enthält keine Werbung, keine Analyse, keine Absturzberichte und keine Tracking-SDKs.",
        "Unter Einstellungen → Daten und Sicherung exportierst du mit Alle Daten exportieren alles. Alle Daten löschen entfernt Verlauf, Aufnahmen, Unterhaltungen aus Fragen zum Verlauf, Wörterbuch, Textbausteine, Profile, Stimmprofile, überwachte Ordner, Statistik, Einstellungen, API-Schlüssel und das, was die Tastatur gelernt hat, von diesem Handy, entkoppelt deinen Mac, meldet dich hier von deinem TypeWhisper-Konto ab und startet die App neu. Heruntergeladene Modelle bleiben. Stimmprofile sind biometrische Daten und bleiben aus Exporten draußen.",
      ],
    },
    {
      title: "Wann Daten das Handy verlassen",
      bullets: [
        "Eine Cloud-Sprach-Engine erhält deine Aufnahme nur, wenn du sie auswählst und unter Einstellungen → Cloud-Anbieter deinen eigenen API-Schlüssel einträgst. Das Audio geht direkt von deinem Handy an diesen Anbieter. Engines, die eine Wortliste annehmen, bekommen auch deine Wörterbuch-Begriffe. Ist Live-Transkription an, erhalten ElevenLabs, Soniox, Deepgram, AssemblyAI und Mistral deine Stimme schon, während du sprichst.",
        "Dein Mac erhält als Sprach-Engine oder Schreibdienst die Aufnahme oder den Text über dein lokales Netzwerk, und erst, nachdem du ihn unter Einstellungen → Mac gekoppelt hast. Ist auf dem Mac eine Cloud-Engine oder ein Cloud-Sprachmodell ausgewählt, gibt der Mac sie an diesen Anbieter weiter. Die Kamera wird nur genutzt, um den Kopplungscode des Macs zu scannen.",
        "Die Android-Spracherkennung bleibt auf dem Handy, wenn eine Offline-Sprache installiert ist. Schaltest du Online-Fallback erlauben ein, darf Android die Aufnahme an seinen Spracherkennungsanbieter senden, falls eine Sprache fehlt. Das ist standardmäßig aus. Auf Handys ohne Erkennung auf dem Gerät funktioniert die Android-Spracherkennung nur mit eingeschaltetem Online-Fallback erlauben; die Systemerkennung schickt die Aufnahme dann an ihren Anbieter, zum Beispiel Google.",
        "Ein Schreibdienst erhält erst Text, wenn du unter Einstellungen → KI-Schreiben Diktate zum Umschreiben an … senden einschaltest. Für deinen gekoppelten Mac gibt es diesen Schalter nicht. Ein Schreibdienst bekommt Diktate mit Schreibprofil und Text, den du zum Umschreiben markierst oder mit der Schnellkorrektur korrigierst. Reines Diktat wird nicht gesendet.",
        "Fragen zum Transkript sendet deine Fragen und dieses Transkript an deinen Schreibdienst; der Chat wird nicht gespeichert. Fragen zum Verlauf sendet deine Frage und die passenden Auszüge aus deinem Verlauf, und erst, nachdem du es unter Auszüge an … senden? erlaubt hast. Audio, der Rest deines Verlaufs, dein Wörterbuch und deine Statistik werden nicht gesendet. Mit Nur suchen wird nichts gesendet.",
        "Modelldateien kommen von Hugging Face, ohne Konto- oder Gerätekennungen.",
        "Anmeldung und Kaufprüfung für Premium laufen über den TypeWhisper-Premium-Dienst. Dabei gehen dein Konto, eine zufällige Kennung dieser Installation und dein Kauf mit, nie deine Aufnahmen, Transkripte, Wörterbuch-Einträge oder Textbausteine.",
        "Feedback und Meldungen zu KI-Text erreichen uns nur als E-Mail, die du aus deiner eigenen Mail-App sendest.",
        "Auf Handys, die eine Organisation verwaltet, kann eine verwaltete Konfiguration die Spracherkennung in der Cloud, Schreibdienste, die Text an einen Server senden, einzelne Schreibdienste und Fragen zum Verlauf ausschalten. TypeWhisper zeigt dann „Auf diesem Gerät ausgeschaltet“ und nennt die Organisation.",
      ],
    },
    {
      title: "Private Felder, Bubble und Benachrichtigungen",
      bullets: [
        "In Passwortfeldern diktiert die TypeWhisper-Tastatur ohne Schreibprofil, speichert nichts im Verlauf und kann markierten Text nicht umschreiben.",
        "In Inkognito-Feldern, etwa in einem privaten Browser-Tab, landen Diktate nicht im Verlauf und es wird kein Audio behalten. Letzte Diktate blendet die Tastatur in beiden Feldarten aus, und dort gewählte Emojis merkt sie sich nicht.",
        "In Passwort-, E-Mail-Adress- und Webadressfeldern bietet die Tastatur weder Vorschläge noch Wischen noch Autokorrektur an, und Getippte Wörter lernen lernt nie in Passwort-, E-Mail-, Webadress- oder Suchfeldern.",
        "Die Diktier-Bubble erscheint nicht an Passwortfeldern. Meldet Android nicht, um welche Art von Feld es sich handelt, behandelt die Bubble es als Inkognito-Feld.",
        "Die Bubble nutzt die Bedienungshilfen-Schnittstelle von Android nur, um das Textfeld zu finden und zu sehen, wo Fenster wie die Tastatur auf dem Bildschirm liegen, dein Diktat an der Cursorposition einzufügen, Passwortfelder auszulassen, das Profil für die App oder Website zu wählen und, wenn du es einschaltest, mit der Eingabetaste des Feldes zu senden. In Browsern liest sie die Domain der geöffneten Seite. Diese Daten bleiben auf deinem Handy und werden nicht gespeichert. Das Mikrofon startet erst, wenn du die Bubble antippst.",
        "Während du in der App, per Schnelldiktat oder mit der Bubble aufnimmst, siehst du die Benachrichtigung Aufnahme. Bei der Bubble zeigt sie keinen diktierten Text und bleibt auf dem Sperrbildschirm verborgen.",
        "Ein fertiges Schnelldiktat zeigt seinen Text in einer Benachrichtigung Ergebnisse von Schnelldiktaten.",
      ],
      image: {
        path: "/screenshots/android/bubble-disclosure.png",
        alt: "Hinweisdialog zum Bedienungshilfen-Zugriff der Diktier-Bubble auf Android",
        layout: "phone",
      },
    },
    {
      title: "Was Premium bietet",
      paragraphs: [
        "Diktieren bleibt kostenlos, mit allen Engines außer Nemotron Live und Dein Mac. Live-Transkription mit einer Cloud-Engine und deinem eigenen API-Schlüssel braucht kein Premium. Premium bietet zusätzlich:",
      ],
      bullets: [
        "E-Mail-Format: Profile mit dem Format E-Mail machen aus einem Diktat eine vollständige E-Mail mit Betreff.",
        "Kalendertermin: Profile mit dem Format Kalendertermin machen aus einem Diktat einen Terminentwurf.",
        "Live-Transkription: Nemotron Live (auf dem Gerät) zeigt den Text schon, während du sprichst.",
        "Sprechererkennung: unterscheidet Sprecher in längeren Aufnahmen, bei transkribierten Dateien und bei Verlaufseinträgen mit behaltenem Audio.",
        "Fragen zum Transkript: Stelle Fragen zu einer Aufnahme. Die Antworten kommen von deinem KI-Schreibdienst, der Chat wird nicht gespeichert.",
        "Getippte Wörter lernen: Die Tastatur übernimmt Namen und Begriffe, die du tippst, in dein Wörterbuch, damit Diktat und Vorschläge sie kennen.",
        "Fragen zum Verlauf: Stell Fragen zu deinem ganzen Verlauf. TypeWhisper sucht die passenden Stellen auf deinem Handy, die Antworten kommen von deinem KI-Schreibdienst.",
        "Mac: Nutze unter Einstellungen → Mac die Spracherkennung, die Sprachmodelle und die Workflows deines gekoppelten Macs. Auch auf dem Mac braucht TypeWhisper dafür Premium.",
      ],
      callout: {
        title: "Wenn Premium endet",
        description:
          "Profile, Verlauf und alle anderen Daten bleiben erhalten. Profile mit dem Format E-Mail oder Kalendertermin, mit Nemotron Live oder Dein Mac als Engine und Workflows deines Macs sind dann gesperrt. In Tastatur und Bubble werden Diktate damit als reiner Text eingefügt; im Tab Aufnehmen wählst du zwischen Premium und reinem Diktat. Nemotron Live, Dein Mac, die Sprechererkennung, Fragen zum Transkript und Fragen zum Verlauf verlangen wieder Premium; Parakeet transkribiert weiter kostenlos auf dem Handy.",
      },
      image: {
        path: "/screenshots/android/premium.png",
        alt: "Premium-Einstellungen von TypeWhisper für Android mit Funktionen, Kaufoptionen und Konto",
        layout: "phone",
      },
    },
    {
      title: "Premium bekommen",
      steps: [
        {
          title: "Einstellungen → Premium öffnen",
          description:
            "Die Seite listet die Premium-Funktionen und zeigt, ob Premium aktiv ist.",
        },
        {
          title: "Anmelden",
          description:
            "Premium gehört zu einem Konto und übersteht so auch eine Neuinstallation. Mit Apple anmelden öffnet den Browser: Nimm die Apple-ID von deinem iPhone, Mac oder Windows-PC, dann gilt Premium überall. Meldest du dich mit Google an, gilt Premium nur auf Android.",
        },
        {
          title: "Premium kaufen oder verknüpfen",
          description:
            "Dafür musst du angemeldet sein. Kauf Premium über Google Play als Monatsabo (Monatlich bzw. 2 Wochen gratis testen, wenn Google Play dir die Testphase anbietet) oder als Einmalkauf (Einmalig). Den Preis zeigt Google Play. Hast du schon eine Lizenz auf typewhisper.com gekauft, tippe stattdessen unter Schon eine Lizenz? auf Polar-Lizenz verknüpfen.",
        },
        {
          title: "Später wiederherstellen",
          description:
            "Nach einer Neuinstallation oder auf einem neuen Handy meldest du dich mit demselben Konto an und tippst auf Käufe wiederherstellen.",
        },
      ],
      bullets: [
        "Meldet Google Play eine ausstehende Zahlung, wird Premium aktiv, sobald Google Play sie bestätigt.",
        "Konnte ein Kauf nicht bestätigt werden, tippe erneut auf Käufe wiederherstellen. Kauf Premium nicht ein zweites Mal.",
      ],
    },
    {
      title: "Abmelden oder Konto löschen",
      bullets: [
        "Ein Konto brauchst du nur für Premium. Hast du dich nie angemeldet, gibt es nichts zu löschen.",
        "Auf diesem Gerät abmelden beendet Premium auf diesem Handy. Deine Daten auf dem Handy bleiben.",
        "Läuft die Anmeldung bei deinem TypeWhisper-Konto ab, bleibt Premium auf diesem Handy aktiv. Erst das Abmelden beendet es.",
        "Konto löschen unter Einstellungen → Premium entfernt dein TypeWhisper-Konto. Käufe bleiben bei deinem Google- oder Apple-Konto und lassen sich später nach einer neuen Anmeldung wiederherstellen.",
        "Das Löschen des Kontos kündigt kein Abo. Kündige es in Google Play, sonst wird weiter abgerechnet.",
        "Die Seite typewhisper.com/de/delete-account erklärt auch, wie du das Konto im Web löschst und was dabei gelöscht wird.",
      ],
    },
  ],
};
