import type { IosDocPage } from "@/data/ios-docs";

export const en: IosDocPage = {
  eyebrow: "Daily dictation",
  title: "Dictation and the TypeWhisper keyboard",
  description:
    "Record on the Record tab, dictate into any app with the TypeWhisper keyboard, type with swipe typing, auto-correction and emoji, send by voice and rewrite selected text.",
  intro:
    "You can dictate on the Record tab in TypeWhisper or with the TypeWhisper keyboard in any other app. Both use the same engine, profiles, dictionary and history, and the keyboard records directly without opening the app.",
  sections: [
    {
      title: "Record in the app",
      steps: [
        {
          title: "Check engine and profile",
          description:
            "The Record tab shows the current engine as “Engine: …” and a “Profile: …” chip. Tap the chip to choose Dictation (no profile) or one of your profiles. Profiles marked with a lock need Premium.",
        },
        {
          title: "Start recording",
          description:
            "Tap Start recording and speak. If the selected on-device engine still needs its model, the screen offers Download model first.",
        },
        {
          title: "Pause or stop",
          description:
            "Use Pause recording and Resume recording for a break. Tap the recording control again to stop and get the final text.",
        },
        {
          title: "Review the result",
          description:
            "The result card offers Copy and Share. Email profiles add Email draft, calendar profiles add Add to calendar. More options has Edit text, Add correction, Report AI text for profile results, Delete and, for a waiting calendar draft, Discard calendar draft.",
        },
      ],
      bullets: [
        "Live text while you speak appears with Nemotron Live, which needs Premium, and with the cloud engines ElevenLabs, Soniox, Deepgram, AssemblyAI and Mistral while Live transcription is on for that provider. Pause and Stop then stay at the bottom of the screen. Other engines show the text after you stop.",
        "While a model on your phone transcribes, the screen shows for how many seconds it has been working. If that takes at least 10 seconds and twice as long as the recording, the hint “The selected model is slow on this device. A smaller model transcribes faster.” appears with Choose model and Don't show again.",
        "If a model on your phone stops responding, TypeWhisper ends the transcription. The part decoded so far is inserted with a note; otherwise the recording is kept so you can try again.",
        "If a transcription fails and the recording was kept, Try again transcribes it with the engine from settings and copies the text.",
        "Transcribe a file on the same screen opens file transcription for existing audio and video.",
        "TypeWhisper records with the phone's microphone, or with a wired or USB headset when one is connected. A Bluetooth headset only records when you choose it under Settings → General → Microphone, on Android 12 and newer; a short tone in the headset tells you when it listens. If nothing was heard through it, the error names the headset.",
        "Stop after silence in Settings → Speech recognition → Advanced ends a dictation by itself once you stay silent for the chosen time after speaking.",
      ],
      image: {
        path: "/screenshots/android/01-record.png",
        alt: "TypeWhisper Record tab with engine, profile chip and recording control",
        layout: "phone",
      },
    },
    {
      title: "Turn on the TypeWhisper keyboard",
      steps: [
        {
          title: "Enable the keyboard",
          description:
            "Open Settings → Keyboard → Enable TypeWhisper Keyboard. Android's input settings open; turn on TypeWhisper Keyboard there. The Keyboard step of the guided setup does the same.",
        },
        {
          title: "Switch to it",
          description:
            "Tap Switch keyboard in Settings → Keyboard and choose TypeWhisper, or use Android's keyboard switcher in any text field.",
        },
        {
          title: "Allow the microphone",
          description:
            "The keyboard records with TypeWhisper's microphone permission. If it is missing, the keyboard shows an error; tap it to open TypeWhisper.",
        },
      ],
      callout: {
        title: "About Android's warning",
        description:
          "Android warns that keyboards can read what you type. TypeWhisper only sends audio to a cloud service when you choose one.",
      },
    },
    {
      title: "Dictate with the keyboard",
      steps: [
        {
          title: "Tap Dictate",
          description:
            "Tap the blue microphone key on the right of the toolbar. Microphone in Settings → Keyboard can move it next to the space bar instead. While you speak, the toolbar shows “Listening…”, a waveform, the elapsed time and Cancel, and the key turns into a red stop key.",
        },
        {
          title: "Stop",
          description:
            "Tap the stop key. Or press and hold the microphone key for more than half a second, speak, and release to stop. Cancel throws the recording away.",
        },
        {
          title: "Check the inserted text",
          description:
            "The text goes in at the cursor, with a space before it when needed. With Nemotron Live or a cloud engine with Live transcription you see the text in the field while you speak.",
        },
      ],
      bullets: [
        "Undo removes the last dictation. Original replaces it with what the engine heard, before corrections and profile.",
        "Correct opens Correct last dictation, a small editor above the app. Change a misheard word and tap Save and copy: the text in the field is replaced if the field is unchanged, History is updated, and a single replaced word is saved to the Dictionary as a correction.",
        "With Hold space set to Start dictation in Settings → Keyboard, holding the space bar starts a dictation as well.",
        "While a model on your phone transcribes, the toolbar shows the elapsed time. For a slow model it adds “Slow model on this device” with Models, which opens the speech recognition settings.",
        "The history button opens Recent transcriptions; tap one to insert it again.",
        "The screen stays on while you dictate. If the keyboard closes or the screen turns off anyway, the recording stops and is transcribed: the keyboard inserts the text when it returns to the same field and otherwise offers it with Insert here. Outside private fields it is in History too.",
        "If you switch fields while TypeWhisper is still transcribing, the keyboard shows “Your dictation is ready. Choose where to insert it.” with Insert here and Dismiss.",
        "If the engine's model is missing, the keyboard shows the download size and offers Download model.",
      ],
      image: {
        path: "/screenshots/android/08-keyboard.png",
        alt: "TypeWhisper keyboard with profile chip and dictate button in a text field",
        layout: "phone",
      },
    },
    {
      title: "Typing, layouts and sending",
      bullets: [
        "Keyboard layout in Settings → Keyboard: Automatic (system language) uses QWERTZ for German and QWERTY otherwise. You can also pick QWERTZ or QWERTY directly.",
        "Key size: Compact, Standard or Large. Number row adds the digits above the letters.",
        "?123 switches to numbers and symbols. Hold a letter for variants such as ä, ß, é or ñ, slide to the one you want and lift your finger. With Symbols on letter keys turned on, each letter key also shows a symbol that you type by holding the key and letting go. Double-tap Shift for caps lock.",
        "Hold the space bar and slide to move the cursor. Double-tap the space bar for a period followed by a space.",
        "The currency key on the symbol page follows your phone's region, for example $ in the US, £ in the UK and € in Germany. Press and hold it for $, €, £, ¥ and ¢.",
        "The keyboard key left of the space bar switches to your next keyboard; press and hold it to pick one from Android's list.",
        "The clipboard button in the toolbar lists text you copied in the last hour, newest first. Tap an entry to paste it, or remove entries one by one or with Clear all. The keyboard keeps up to 20 copies, only in memory, and leaves out copies that apps mark as sensitive, such as passwords. Clipboard history in Settings → Keyboard turns it off.",
        "Number and phone fields open a number pad; phone fields add +, * and #.",
        "In email and web address fields a dictated value goes in without spaces and without a final period; email addresses are also lowercased. In number fields, spaces between digits are removed and the final period is dropped.",
        "In phone fields, dictated number words become digits, in English and German: “two one three” goes in as 213, and words such as “area code” are dropped. A dictation without any digit stays as spoken, for the dialer's name search. A dictation into a number field that consists only of number words becomes digits too.",
        "Send after dictating: Never, When you end with “send” or “senden”, or Always. The command must be a sentence of its own and is removed from the text, so “Can you send me the file?” stays a question. “Send it”, “abschicken” and “absenden” work as commands too, and so does “press enter” or “Enter drücken” at the end.",
        "Sending uses the field's own action, such as send, search or done. Fields without one get a line break.",
        "Space after dictation adds a space at the end so you can type on right away. It applies only when the cursor is at the end of the text, not in email, web or number fields, and not when the dictation is sent. The setting also applies to the dictation bubble.",
      ],
    },
    {
      title: "Swipe typing, suggestions and auto-correction",
      paragraphs: [
        "The keyboard has word lists for English and German. It uses your phone's language if that is one of the two, otherwise German with QWERTZ and English with QWERTY. All switches are under Typing in Settings → Keyboard and are on by default.",
      ],
      bullets: [
        "Swipe to type: slide across the letters without lifting your finger. The word appears when you lift it, and the bar above the keys offers alternatives. Delete right after a swiped word removes the whole word. Show swipe trail draws a short trail behind your finger.",
        "Word suggestions: completions of the word you type appear above the keys, terms from your Dictionary first. Tap one to use it.",
        "Auto-correction replaces a clear typo when you type a space, a punctuation mark or return after it. The bar shows what you typed in quotes; tap it to keep your word. Delete right after a correction also brings your word back. Words in your Dictionary stay as typed.",
        "A word you bring back twice within a month, or keep from the bar, is no longer corrected. Reset kept words clears that list.",
        "Learn where you tap: near the border between two letters, the keyboard types the one you usually aim at. It starts after about 30 taps. Touch areas shows where your taps land on each key and has Reset touch areas. What it learns stays on your phone and is not part of backups.",
        "Learn typed words needs Premium: words you type that no word list knows, such as names, go to your Dictionary as terms. Never in password, email, web address or search fields.",
        "Auto-capitalization starts a sentence with a capital letter where the field asks for it.",
        "Suggestions, swipe typing and auto-correction are off in password, email address and web address fields, in number and phone fields, and where an app turns suggestions off.",
      ],
    },
    {
      title: "Emoji, snippets and Quick Fix",
      bullets: [
        "The emoji key next to ?123 opens the emoji in place of the keys, with categories and the ones you used last first. Hold an emoji for its skin tones. ABC brings the letters back. In password and incognito fields, the emoji you pick are not remembered.",
        "Snippets while typing: type a snippet's trigger followed by a space or return and it becomes the snippet's text. Delete right afterwards brings the trigger back. Expand snippets while typing turns this off.",
        "The snippets button in the toolbar lists your snippets; tap one to insert it. It appears only when you have snippets.",
        "Quick Fix corrects spelling and punctuation of the selected text or, without a selection, of the paragraph before the cursor, up to 4,000 characters. The keyboard shows “Fixing…”, and Undo Quick Fix stays available for 30 seconds. Quick Fix uses your AI writing service with the Cleaned Text format and needs no Premium.",
        "Right after a dictation, the toolbar shows Undo, Original and Correct instead; Quick Fix and the snippets button return once you type on.",
        "Emoji by name works in every dictation: say “thumbs up emoji” for 👍. See Dictionary and snippets.",
      ],
    },
    {
      title: "Keyboard settings",
      paragraphs: [
        "Settings → Keyboard holds every option. A live preview of the keyboard stays below the list while you change them. Reset keyboard settings at the bottom returns the page to its defaults, except Space after dictation, which the bubble shares.",
      ],
      bullets: [
        "Show: Full keyboard or Tools only. Tools only leaves out the letter keys, for typing with another keyboard. It keeps the toolbar and one row with the switch-keyboard key, emoji, a wide microphone key, delete and return. Tools only with hardware keyboard (on by default) switches to it while a physical keyboard is connected.",
        "Appearance: Keyboard layout, Key size, Number row (off), Comma and period keys (on), Emoji key (on), Symbols on letter keys (off) and Character preview (on), which enlarges each letter above your finger.",
        "Top bar: Quick Fix (on), Snippets (on), Clipboard history (on) and Microphone with Top right, Left of space or Right of space.",
        "Typing: Auto-capitalization, “.” shortcut, Hold space with Move cursor or Start dictation, Word suggestions, Auto-correction, Learn where you tap, Touch areas, Swipe to type, Show swipe trail, Expand snippets while typing, Learn typed words and Reset kept words.",
        "Sounds & haptics: Key sounds (off by default) plays a click for every key, only while the phone rings normally. Haptics (on) is a short vibration for every key.",
        "Dictation: Send after dictating and Space after dictation.",
      ],
    },
    {
      title: "Profiles and rewriting",
      paragraphs: [
        "The chip on the left of the toolbar shows the profile for the next dictation. Tap it to choose Dictation or another profile; all profiles appear in place of the keys, and your choice also becomes the active profile in the app. Calendar Event profiles are not offered in the keyboard, and locked profiles open the Premium page.",
        "A profile assigned to an app under Settings → Profiles is used automatically in that app. Website profiles work in the keyboard too, but only while the dictation bubble is on, because only its accessibility service can read the browser's address bar.",
      ],
      steps: [
        {
          title: "Select text",
          description:
            "Select text in any field. The profile chip turns into Rewrite.",
        },
        {
          title: "Choose a profile",
          description:
            "Tap Rewrite and pick a profile that uses AI writing. The keyboard shows “Writing…” while it works.",
        },
        {
          title: "Get the result",
          description:
            "The rewritten text replaces the selection. If the selection changed meanwhile, the text is not inserted. Original brings back the selected text.",
        },
      ],
      callout: {
        title: "Needs a writing service",
        description:
          "Rewriting uses the writing service set up under Settings → AI writing. With any keyboard you can also select text and choose TypeWhisper in Android's text selection menu.",
      },
    },
    {
      title: "Private fields and the Android dictionary",
      bullets: [
        "Dictations into password fields and incognito fields are not saved in history, and their recording is not kept. The Recent transcriptions button is hidden there.",
        "In password fields the keyboard always dictates without a profile and does not offer Rewrite.",
        "What you type is processed on your phone. Only Quick Fix and Rewrite send text to your AI writing service: the selected text or, for Quick Fix without a selection, the paragraph before the cursor.",
        "While the TypeWhisper keyboard is your active keyboard, TypeWhisper exchanges words with Android's personal dictionary, at most every 10 minutes when the keyboard opens. Android shares this dictionary only with the active keyboard.",
        "On the Dictionary tab, Android dictionary shows the result and, while the TypeWhisper keyboard is active, offers Sync now. Words you delete in TypeWhisper are not imported again.",
      ],
    },
  ],
};

export const de: IosDocPage = {
  eyebrow: "Täglich diktieren",
  title: "Diktieren und die TypeWhisper-Tastatur",
  description:
    "Im Tab Aufnehmen diktieren, mit der TypeWhisper-Tastatur in jeder App diktieren, mit Wischen, Autokorrektur und Emoji tippen, per Sprache senden und Text umschreiben.",
  intro:
    "Du diktierst im Tab Aufnehmen in TypeWhisper oder mit der TypeWhisper-Tastatur in jeder anderen App. Beide nutzen dieselbe Engine, dieselben Profile, dasselbe Wörterbuch und denselben Verlauf. Die Tastatur nimmt direkt auf, ohne die App zu öffnen.",
  sections: [
    {
      title: "In der App aufnehmen",
      steps: [
        {
          title: "Engine und Profil prüfen",
          description:
            "Der Tab Aufnehmen zeigt die aktuelle Engine als „Engine: …“ und einen Chip „Profil: …“. Tippe auf den Chip, um Diktat (ohne Profil) oder eines deiner Profile zu wählen. Profile mit Schloss brauchen Premium.",
        },
        {
          title: "Aufnahme starten",
          description:
            "Tippe auf Aufnahme starten und sprich. Fehlt der gewählten Engine auf dem Gerät noch das Modell, bietet der Bildschirm zuerst Modell herunterladen an.",
        },
        {
          title: "Pausieren oder beenden",
          description:
            "Mit Aufnahme pausieren und Aufnahme fortsetzen legst du eine Pause ein. Tippe erneut auf die Aufnahmesteuerung, um zu beenden und den fertigen Text zu bekommen.",
        },
        {
          title: "Ergebnis prüfen",
          description:
            "Die Ergebniskarte bietet Kopieren und Teilen. E-Mail-Profile ergänzen E-Mail-Entwurf, Kalenderprofile Zum Kalender hinzufügen. Unter Weitere Optionen findest du Text bearbeiten, Korrektur hinzufügen, KI-Text melden bei Profil-Ergebnissen, Löschen und bei einem wartenden Kalender-Entwurf Kalender-Entwurf verwerfen.",
        },
      ],
      bullets: [
        "Live-Text beim Sprechen gibt es mit Nemotron Live, das Premium braucht, und mit den Cloud-Engines ElevenLabs, Soniox, Deepgram, AssemblyAI und Mistral, solange Live-Transkription für den Anbieter eingeschaltet ist. Pause und Beenden bleiben dann unten am Bildschirm. Andere Engines zeigen den Text, sobald du aufhörst.",
        "Solange ein Modell auf dem Handy transkribiert, zeigt der Bildschirm, seit wie vielen Sekunden es arbeitet. Dauert das mindestens 10 Sekunden und doppelt so lange wie die Aufnahme, erscheint der Hinweis „Das gewählte Modell ist auf diesem Gerät langsam. Ein kleineres Modell transkribiert schneller.“ mit Modell wählen und Nicht mehr anzeigen.",
        "Reagiert ein Modell auf dem Handy nicht mehr, beendet TypeWhisper die Transkription. Der bis dahin erkannte Teil wird mit einem Hinweis eingefügt; sonst bleibt die Aufnahme für einen neuen Versuch erhalten.",
        "Schlägt eine Transkription fehl und wurde die Aufnahme behalten, tippe auf Erneut versuchen: TypeWhisper transkribiert sie mit der Engine aus den Einstellungen und kopiert den Text.",
        "Über Datei transkribieren auf demselben Bildschirm transkribierst du vorhandene Audio- und Videodateien.",
        "TypeWhisper nimmt mit dem Mikrofon des Handys auf oder mit einem Kabel- oder USB-Headset, wenn eines verbunden ist. Ein Bluetooth-Headset nimmt nur auf, wenn du es unter Einstellungen → Allgemein → Mikrofon auswählst, ab Android 12; ein kurzer Ton im Headset zeigt dir, wann es zuhört. War darüber nichts zu hören, nennt die Fehlermeldung das Headset.",
        "Nach Stille beenden unter Einstellungen → Spracherkennung → Erweitert beendet ein Diktat von selbst, wenn du nach dem Sprechen die gewählte Zeit still bist.",
      ],
      image: {
        path: "/screenshots/android/01-record.png",
        alt: "Tab Aufnehmen in TypeWhisper mit Engine, Profil-Chip und Aufnahmesteuerung",
        layout: "phone",
      },
    },
    {
      title: "TypeWhisper-Tastatur einschalten",
      steps: [
        {
          title: "Tastatur aktivieren",
          description:
            "Öffne Einstellungen → Tastatur → TypeWhisper-Tastatur aktivieren. Android öffnet seine Eingabe-Einstellungen; schalte dort die TypeWhisper-Tastatur ein. Der Schritt Tastatur im Einrichtungsassistenten führt dich ebenfalls dorthin.",
        },
        {
          title: "Zur Tastatur wechseln",
          description:
            "Tippe in Einstellungen → Tastatur auf Tastatur wechseln und wähle TypeWhisper, oder nutze in einem Textfeld die Tastaturauswahl von Android.",
        },
        {
          title: "Mikrofon erlauben",
          description:
            "Die Tastatur nimmt mit der Mikrofonberechtigung von TypeWhisper auf. Fehlt sie, zeigt die Tastatur einen Fehler; tippe darauf, um TypeWhisper zu öffnen.",
        },
      ],
      callout: {
        title: "Zur Warnung von Android",
        description:
          "Android warnt, dass Tastaturen Eingaben lesen können. TypeWhisper schickt Audio nur an einen Clouddienst, wenn du einen auswählst.",
      },
    },
    {
      title: "Mit der Tastatur diktieren",
      steps: [
        {
          title: "Auf Diktieren tippen",
          description:
            "Tippe rechts in der Leiste auf die blaue Mikrofontaste. Mit Mikrofon unter Einstellungen → Tastatur legst du sie stattdessen neben die Leertaste. Während du sprichst, zeigt die Leiste „Hört zu …“, eine Wellenform, die Dauer und Abbrechen, und die Taste wird zur roten Stopptaste.",
        },
        {
          title: "Beenden",
          description:
            "Tippe auf die Stopptaste. Oder halte die Mikrofontaste länger als eine halbe Sekunde gedrückt, sprich und lass los, um zu beenden. Abbrechen verwirft die Aufnahme.",
        },
        {
          title: "Eingefügten Text prüfen",
          description:
            "Der Text landet an der Cursorposition, bei Bedarf mit einem Leerzeichen davor. Mit Nemotron Live oder einer Cloud-Engine mit Live-Transkription siehst du den Text schon beim Sprechen im Feld.",
        },
      ],
      bullets: [
        "Rückgängig entfernt das letzte Diktat. Original ersetzt es durch das, was die Engine gehört hat, vor Korrekturen und Profil.",
        "Korrigieren öffnet Letztes Diktat korrigieren, einen kleinen Editor über der App. Ändere ein falsch verstandenes Wort und tippe auf Speichern und kopieren: Der Text im Feld wird ersetzt, wenn sich das Feld nicht geändert hat, der Verlauf wird aktualisiert, und ein einzelnes ersetztes Wort landet als Korrektur im Wörterbuch.",
        "Steht Leertaste halten unter Einstellungen → Tastatur auf Diktat starten, startet auch das Halten der Leertaste ein Diktat.",
        "Solange ein Modell auf dem Handy transkribiert, zeigt die Leiste die bisherige Dauer. Bei einem langsamen Modell kommt „Langsames Modell auf diesem Gerät“ mit Modelle dazu; das öffnet die Einstellungen der Spracherkennung.",
        "Die Verlaufstaste öffnet Letzte Transkriptionen; tippe auf eine, um sie erneut einzufügen.",
        "Beim Diktieren bleibt der Bildschirm an. Schließt sich die Tastatur oder geht der Bildschirm trotzdem aus, endet die Aufnahme und wird transkribiert: Kehrt die Tastatur ins selbe Feld zurück, landet der Text dort, sonst bietet sie ihn mit Hier einfügen an. Außerhalb privater Felder steht er auch im Verlauf.",
        "Wechselst du das Feld, während TypeWhisper noch transkribiert, zeigt die Tastatur „Dein Diktat ist fertig. Wähle, wo du es einfügen möchtest.“ mit Hier einfügen und Verwerfen.",
        "Fehlt das Modell der Engine, zeigt die Tastatur die Downloadgröße und bietet Modell herunterladen an.",
      ],
      image: {
        path: "/screenshots/android/08-keyboard.png",
        alt: "TypeWhisper-Tastatur mit Profil-Chip und Diktiertaste in einem Textfeld",
        layout: "phone",
      },
    },
    {
      title: "Tippen, Layouts und Senden",
      bullets: [
        "Tastaturlayout in Einstellungen → Tastatur: Automatisch (Systemsprache) nutzt QWERTZ für Deutsch und sonst QWERTY. Du kannst QWERTZ oder QWERTY auch fest wählen.",
        "Tastengröße: Kompakt, Standard oder Groß. Zahlenreihe zeigt die Ziffern über den Buchstaben.",
        "?123 wechselt zu Zahlen und Zeichen. Für Varianten wie ä, ß, é oder ñ hältst du einen Buchstaben gedrückt, gleitest zur gewünschten und hebst den Finger. Ist Symbole auf Buchstabentasten eingeschaltet, zeigt jede Buchstabentaste zusätzlich ein Symbol, das du tippst, indem du die Taste hältst und loslässt. Tippst du zweimal schnell auf Umschalt, bleibt die Großschreibung eingeschaltet.",
        "Halte die Leertaste und gleite, um den Cursor zu bewegen. Zweimal auf die Leertaste tippen fügt einen Punkt und ein Leerzeichen ein.",
        "Die Währungstaste auf der Zeichenseite richtet sich nach der Region deines Handys, zum Beispiel $ in den USA, £ in Großbritannien und € in Deutschland. Hältst du sie gedrückt, gibt es $, €, £, ¥ und ¢.",
        "Die Tastaturtaste links neben der Leertaste wechselt zur nächsten Tastatur; hältst du sie gedrückt, wählst du eine aus der Liste von Android.",
        "Die Zwischenablage-Taste in der Leiste zeigt Text, den du in der letzten Stunde kopiert hast, den neuesten zuerst. Tippe auf einen Eintrag, um ihn einzufügen, oder entferne Einträge einzeln oder mit Alle löschen. Die Tastatur behält bis zu 20 Kopien, nur im Speicher, und lässt Kopien aus, die Apps als vertraulich markieren, etwa Passwörter. Verlauf der Zwischenablage in Einstellungen → Tastatur schaltet das ab.",
        "Zahlen- und Telefonfelder öffnen einen Ziffernblock; Telefonfelder haben zusätzlich +, * und #.",
        "In E-Mail- und Webadressfeldern landet ein diktierter Wert ohne Leerzeichen und ohne Punkt am Ende; E-Mail-Adressen werden zusätzlich kleingeschrieben. In Zahlenfeldern werden Leerzeichen zwischen Ziffern entfernt, und der Punkt am Ende entfällt.",
        "In Telefonfeldern werden diktierte Zahlwörter zu Ziffern, auf Deutsch und Englisch: „zwei eins drei“ landet als 213, und Wörter wie „Vorwahl“ entfallen. Ein Diktat ganz ohne Ziffern bleibt wie gesprochen, für die Namenssuche der Telefon-App. Auch ein Diktat in ein Zahlenfeld, das nur aus Zahlwörtern besteht, wird zu Ziffern.",
        "Nach dem Diktat senden: Nie, Wenn du mit „senden“ oder „send“ endest, oder Immer. Der Befehl muss ein eigener Satz sein und wird aus dem Text entfernt. „Kannst du mir die Datei senden?“ bleibt also eine Frage. Auch „abschicken“, „absenden“ und „send it“ funktionieren als Befehl, am Ende außerdem „Enter drücken“ oder „press enter“.",
        "Gesendet wird mit der Aktion des Feldes, etwa Senden, Suchen oder Fertig. Felder ohne eigene Aktion bekommen einen Zeilenumbruch.",
        "Leerzeichen nach dem Diktat hängt ein Leerzeichen an, damit du direkt weitertippen kannst. Das gilt nur, wenn der Cursor am Textende steht, nicht in E-Mail-, Web- und Zahlenfeldern und nicht, wenn das Diktat gesendet wird. Die Einstellung gilt auch für die Diktier-Bubble.",
      ],
    },
    {
      title: "Wischen, Wortvorschläge und Autokorrektur",
      paragraphs: [
        "Die Tastatur hat Wortlisten für Deutsch und Englisch. Sie nutzt die Sprache deines Handys, wenn es eine der beiden ist, sonst Deutsch mit QWERTZ und Englisch mit QWERTY. Alle Schalter stehen unter Tippen in Einstellungen → Tastatur und sind ab Werk eingeschaltet.",
      ],
      bullets: [
        "Wischen zum Tippen: Gleite über die Buchstaben, ohne den Finger abzusetzen. Das Wort erscheint, wenn du ihn hebst, und die Leiste über den Tasten bietet Alternativen an. Löschen direkt nach einem gewischten Wort entfernt das ganze Wort. Wischspur anzeigen zeichnet eine kurze Spur hinter deinem Finger.",
        "Wortvorschläge: Über den Tasten erscheinen Vervollständigungen für das Wort, das du tippst, zuerst Begriffe aus deinem Wörterbuch. Tippe einen Vorschlag an, um ihn zu übernehmen.",
        "Autokorrektur ersetzt einen eindeutigen Tippfehler, sobald du danach Leertaste, ein Satzzeichen oder den Zeilenumbruch tippst. Die Leiste zeigt in Anführungszeichen, was du getippt hast; tippe darauf, um dein Wort zu behalten. Auch Löschen direkt nach einer Korrektur holt dein Wort zurück. Wörter aus deinem Wörterbuch bleiben, wie du sie getippt hast.",
        "Ein Wort, das du innerhalb eines Monats zweimal zurückholst oder in der Leiste behältst, wird nicht mehr korrigiert. Behaltene Wörter zurücksetzen leert diese Liste.",
        "Lernen, wo du tippst: Nahe der Grenze zwischen zwei Buchstaben tippt die Tastatur den, auf den du meistens zielst. Das beginnt nach etwa 30 Berührungen. Trefferzonen zeigt, wo deine Berührungen auf jeder Taste landen, und bietet Trefferzonen zurücksetzen. Das Gelernte bleibt auf deinem Handy und ist nicht Teil von Sicherungen.",
        "Getippte Wörter lernen braucht Premium: Wörter, die du tippst und die keine Wortliste kennt, etwa Namen, kommen als Begriffe in dein Wörterbuch. Nie in Passwort-, E-Mail-, Webadress- oder Suchfeldern.",
        "Auto-Großschreibung beginnt einen Satz mit einem Großbuchstaben, wo das Feld es verlangt.",
        "Vorschläge, Wischen und Autokorrektur sind in Passwort-, E-Mail-Adress- und Webadressfeldern, in Zahlen- und Telefonfeldern und dort ausgeschaltet, wo eine App Vorschläge abschaltet.",
      ],
    },
    {
      title: "Emoji, Textbausteine und Schnellkorrektur",
      bullets: [
        "Die Emoji-Taste neben ?123 öffnet die Emojis anstelle der Tasten, mit Kategorien und den zuletzt benutzten zuerst. Ein Emoji halten zeigt seine Hauttöne. ABC holt die Buchstaben zurück. In Passwort- und Inkognito-Feldern merkt sich die Tastatur gewählte Emojis nicht.",
        "Textbausteine beim Tippen: Tippe das Kürzel eines Textbausteins und danach Leertaste oder Zeilenumbruch, und es wird zum Text des Bausteins. Löschen direkt danach holt das Kürzel zurück. Textbausteine beim Tippen ersetzen schaltet das ab.",
        "Die Taste Textbausteine in der Leiste listet deine Textbausteine; tippe auf einen, um ihn einzufügen. Sie erscheint nur, wenn du Textbausteine angelegt hast.",
        "Die Schnellkorrektur korrigiert Rechtschreibung und Zeichensetzung des markierten Textes oder, ohne Markierung, des Absatzes vor dem Cursor, bis zu 4.000 Zeichen. Die Tastatur zeigt „Wird korrigiert …“, und Korrektur rückgängig bleibt 30 Sekunden lang verfügbar. Die Schnellkorrektur nutzt deinen KI-Schreibdienst mit dem Format Bereinigter Text und braucht kein Premium.",
        "Direkt nach einem Diktat zeigt die Leiste stattdessen Rückgängig, Original und Korrigieren; Schnellkorrektur und Textbausteine kehren zurück, sobald du weitertippst.",
        "Emoji per Namen funktioniert in jedem Diktat: Sag „Daumen hoch Emoji“ für 👍. Siehe Wörterbuch und Textbausteine.",
      ],
    },
    {
      title: "Tastatureinstellungen",
      paragraphs: [
        "Unter Einstellungen → Tastatur findest du alle Optionen. Eine Live-Vorschau der Tastatur bleibt unter der Liste stehen, während du sie änderst. Tastatureinstellungen zurücksetzen ganz unten setzt die Seite auf die Standardwerte zurück, außer Leerzeichen nach dem Diktat, das die Bubble mitnutzt.",
      ],
      bullets: [
        "Anzeigen: Volle Tastatur oder Nur Werkzeuge. Nur Werkzeuge lässt die Buchstabentasten weg, zum Tippen mit einer anderen Tastatur. Es bleiben die Leiste und eine Reihe mit der Taste zum Tastaturwechsel, Emoji, einer breiten Mikrofontaste, Löschen und Eingabe. Nur Werkzeuge mit Hardware-Tastatur (ab Werk an) wechselt dorthin, solange eine echte Tastatur verbunden ist.",
        "Darstellung: Tastaturlayout, Tastengröße, Zahlenreihe (aus), Komma- und Punkttaste (an), Emoji-Taste (an), Symbole auf Buchstabentasten (aus) und Zeichenvorschau (an), die jeden Buchstaben über deinem Finger vergrößert.",
        "Obere Leiste: Schnellkorrektur (an), Textbausteine (an), Verlauf der Zwischenablage (an) und Mikrofon mit Oben rechts, Links neben der Leertaste oder Rechts neben der Leertaste.",
        "Tippen: Auto-Großschreibung, Kurzbefehl „.“, Leertaste halten mit Cursor bewegen oder Diktat starten, Wortvorschläge, Autokorrektur, Lernen, wo du tippst, Trefferzonen, Wischen zum Tippen, Wischspur anzeigen, Textbausteine beim Tippen ersetzen, Getippte Wörter lernen und Behaltene Wörter zurücksetzen.",
        "Töne & Haptik: Tastentöne (ab Werk aus) spielt bei jeder Taste einen Klick, nur wenn das Handy normal klingelt. Haptik (an) ist eine kurze Vibration bei jeder Taste.",
        "Diktat: Nach dem Diktat senden und Leerzeichen nach dem Diktat.",
      ],
    },
    {
      title: "Profile und Umschreiben",
      paragraphs: [
        "Der Chip links in der Leiste zeigt das Profil für das nächste Diktat. Tippe darauf, um Diktat oder ein anderes Profil zu wählen; alle Profile erscheinen anstelle der Tasten, und deine Wahl wird auch zum aktiven Profil in der App. Kalendertermin-Profile bietet die Tastatur nicht an, gesperrte Profile öffnen die Premium-Seite.",
        "Ein Profil, das du unter Einstellungen → Profile einer App zuordnest, gilt in dieser App automatisch. Website-Profile wirken auch in der Tastatur, aber nur, solange die Diktier-Bubble an ist: Nur ihr Bedienungshilfedienst kann die Adressleiste des Browsers lesen.",
      ],
      steps: [
        {
          title: "Text markieren",
          description:
            "Markiere Text in einem beliebigen Feld. Aus dem Profil-Chip wird Umschreiben.",
        },
        {
          title: "Profil wählen",
          description:
            "Tippe auf Umschreiben und wähle ein Profil, das KI-Schreiben nutzt. Während der Arbeit zeigt die Tastatur „Wird umgeschrieben …“.",
        },
        {
          title: "Ergebnis übernehmen",
          description:
            "Der neue Text ersetzt die Markierung. Hat sich die Markierung inzwischen geändert, wird nichts eingefügt. Original holt den markierten Text zurück.",
        },
      ],
      callout: {
        title: "Braucht einen Schreibdienst",
        description:
          "Umschreiben nutzt den Schreibdienst, den du unter Einstellungen → KI-Schreiben eingerichtet hast. Mit jeder Tastatur kannst du auch Text markieren und im Auswahlmenü von Android TypeWhisper wählen.",
      },
    },
    {
      title: "Private Felder und das Android-Wörterbuch",
      bullets: [
        "Diktate in Passwortfeldern und Inkognito-Feldern landen nicht im Verlauf, und die Aufnahme wird nicht behalten. Die Taste für Letzte Transkriptionen ist dort ausgeblendet.",
        "In Passwortfeldern diktiert die Tastatur immer ohne Profil und bietet kein Umschreiben an.",
        "Was du tippst, wird auf deinem Handy verarbeitet. Nur Schnellkorrektur und Umschreiben senden Text an deinen KI-Schreibdienst: den markierten Text oder, bei der Schnellkorrektur ohne Markierung, den Absatz vor dem Cursor.",
        "Solange die TypeWhisper-Tastatur deine aktive Tastatur ist, tauscht TypeWhisper Wörter mit dem persönlichen Wörterbuch von Android aus, höchstens alle 10 Minuten beim Öffnen der Tastatur. Android teilt dieses Wörterbuch nur mit der aktiven Tastatur.",
        "Im Tab Wörterbuch zeigt Android-Wörterbuch das Ergebnis und bietet, solange die TypeWhisper-Tastatur aktiv ist, Jetzt abgleichen an. Wörter, die du in TypeWhisper löschst, kommen nicht zurück.",
      ],
    },
  ],
};
