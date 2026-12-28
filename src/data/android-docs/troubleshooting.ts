import type { IosDocPage } from "@/data/ios-docs";

export const en: IosDocPage = {
  eyebrow: "Solve common problems",
  title: "Troubleshooting on Android",
  description:
    "Fix a silent microphone, stuck model downloads, slow models, a missing keyboard or dictation bubble, cloud and Mac errors and background limits in TypeWhisper for Android.",
  intro:
    "Start with what failed: a recording in the app, the keyboard, the dictation bubble or a cloud service. Each depends on something different, and TypeWhisper usually tells you what is missing.",
  sections: [
    {
      title: "The microphone records nothing",
      bullets: [
        "“Allow microphone access in the TypeWhisper app.” means the permission is missing. Open Settings → General and tap Allow microphone access. If you denied it before, the row reads Open microphone settings; turn on Microphone there (Android Settings → Apps → TypeWhisper → Permissions → Microphone).",
        "“The microphone delivers no sound. Is access blocked, or is another app using it?” appears while recording when the microphone sends complete silence. Check that microphone access is not blocked in Quick Settings, end any call and close other apps that use the microphone.",
        "If a recording ends that way, TypeWhisper shows “The microphone delivered no sound.” instead of a transcription and does not send anything to the speech engine.",
        "“No speech heard yet. Speak closer to the microphone.” means the microphone works but hears no voice. Speak closer to the phone. If you dictate softly, turn on Whisper mode in Settings → General.",
        "“No speech detected.” after you stop means the recording contained no speech. With Skip silence turned on in Settings → Speech recognition → Advanced, recordings without speech are ignored so that no text gets invented.",
        "“Nothing heard through “…” (Bluetooth).” means the Bluetooth headset chosen as microphone delivered no voice. Open Settings → General → Microphone and choose Automatic or Phone microphone, or check the headset.",
        "A Bluetooth headset does not record by itself. TypeWhisper uses the phone, or a wired or USB headset; to record through a Bluetooth headset, choose it under Settings → General → Microphone. This needs Android 12 or newer.",
      ],
    },
    {
      title: "The speech model does not download or loads slowly",
      bullets: [
        "Model downloads run in the background and show their progress in a notification. “Queued. Starts when a connection is available.” means TypeWhisper is waiting for an internet connection.",
        "“Waiting to retry. Resumes automatically.” appears after an interrupted download. Wait, or tap Retry now.",
        "After Cancel download, the parts already downloaded are kept. Tap Resume download to continue where it stopped.",
        "“Download failed: …” shows the reason. Tap Retry on a stable connection and make sure the phone has enough free storage. Parakeet Ultra needs about 630 MB.",
        "To free storage, open Settings → Speech recognition, tap the arrow next to an engine and delete models you do not use. You can download them again later.",
        "“Download the speech model in TypeWhisper settings.” in the app, or “Speech model needed” in the keyboard, means the selected engine's model is not on the phone yet. Tap Download model right in the keyboard, or download it in settings.",
        "With Android speech recognition, “This offline language is not installed.” means Android lacks the language. Select the engine in Settings → Speech recognition and tap Download selected offline language, or choose another engine.",
        "By default, on-device models are freed from memory when you have not dictated for 10 minutes. This also happens when Android runs low on memory. The next dictation then takes a few seconds longer while the model loads. To change the delay, open Settings → Speech recognition → Advanced → Free model memory.",
        "“The selected model is slow on this device. A smaller model transcribes faster.” appears when a transcription took at least 10 seconds and twice as long as the recording. Tap Choose model and pick a smaller one, for example Transcribe 2 Nano instead of Transcribe 2, or a smaller Whisper model. Don't show again hides the hint for this model.",
        "“The speech model stopped responding. Try again, or choose another model. If it keeps happening, restart TypeWhisper.” TypeWhisper ended a transcription that took far too long. The recording is kept in Recoverable recordings in History, except for dictations in password and incognito fields. If part of it was already transcribed, that part is inserted with “The speech model stopped responding, so only the first part of the recording was transcribed.”",
        "“This model needs one of its languages as the dictation language.” appears with Cohere Transcribe 03-2026 while Language is set to Automatic or to a language the model does not know. Choose one of its languages under Settings → Speech recognition, or switch to Cohere Transcribe 2 or 2 Nano on the Cohere page.",
      ],
      image: {
        path: "/screenshots/android/speech-settings.png",
        alt: "Engine and model selection in TypeWhisper's speech recognition settings",
        layout: "phone",
      },
    },
    {
      title: "The TypeWhisper keyboard does not appear",
      bullets: [
        "Open Settings → Keyboard and tap Enable TypeWhisper Keyboard. Android opens its input settings, where you turn on TypeWhisper Keyboard.",
        "Then tap Switch keyboard on the same page and choose TypeWhisper as the active keyboard. On the TypeWhisper keyboard itself, the keyboard key left of the space bar switches to your next keyboard; press and hold it to pick one.",
        "If the keyboard shows an error that needs setup, such as a missing model or API key, tap the message to open the app.",
        "“Your dictation is ready. Choose where to insert it.” appears when the text field changed while the dictation was processed. Tap Insert here in the field you want, or Dismiss.",
        "In password and incognito fields, dictation works, but nothing is saved to History or kept for recovery. In password fields, profiles are not applied.",
        "If the keyboard shows only one row with the microphone, Show in Settings → Keyboard is set to Tools only, or a hardware keyboard is connected and Tools only with hardware keyboard is on. Choose Full keyboard or turn the switch off.",
        "No suggestions, swipe typing or auto-correction: check the switches under Typing in Settings → Keyboard. They are off by design in password, email address, web address, number and phone fields and where an app turns suggestions off. Word lists exist for English and German.",
        "If auto-correction keeps changing a word you want, tap your word in quotes in the bar above the keys; it is then no longer corrected. Delete right after a correction brings your word back, and after the second time within a month the word also stays as typed. Adding it to your Dictionary has the same effect.",
      ],
    },
    {
      title: "The dictation bubble does not show",
      paragraphs: [
        "Open Settings → Dictation bubble and check that Show dictation bubble is on. The page then tells you what is missing, for example “Enable TypeWhisper in Android’s accessibility settings.” Tap Open accessibility settings and turn on Dictation bubble. If it says the accessibility service is disconnected, turn Dictation bubble off and on again in Android's accessibility settings. When everything works, it reads “Ready. Open a text field in another app to dictate.”",
      ],
      bullets: [
        "The bubble needs microphone access. If it is missing, the same page shows Allow microphone. If you denied it before, the button reads Open microphone settings.",
        "The bubble only appears when you tap into an editable text field in another app. It does not show inside TypeWhisper, on the lock screen, or while a dictation from the app or the keyboard is running.",
        "Password fields and fields marked as sensitive are excluded. Some fields cannot accept text from the bubble: then you see “This field could not accept the dictation. Try another text field.”",
        "On Android 14 and newer, the bubble does not appear in the compose window of current Gmail versions, because Gmail blocks it there. Use the TypeWhisper keyboard instead.",
        "If the field changed while the dictation was processed, the text waits. Tap the paste button in a text field to insert it, or × to discard it.",
        "If TypeWhisper is turned off in Android's accessibility settings, the bubble disappears. Tap Allow bubble notifications on the bubble page: you then get the notification “Dictation bubble is off”, and Reactivate opens the accessibility settings. Android cannot deliver this notice if the app was force-stopped.",
        "Dictations in incognito fields, and in fields whose privacy mode Android cannot identify (including all fields on Android 12 and older), are inserted but not saved to History.",
      ],
    },
    {
      title: "A cloud service or AI writing fails",
      bullets: [
        "“Set up the selected speech service in TypeWhisper settings.” means the API key is missing. Open Settings → Cloud providers, choose the provider, paste the key, tap Save and then Test.",
        "“The API key was rejected.” Check that you copied the whole key and that your account with the provider is active.",
        "“Too many requests. Try again in a moment.” The provider is limiting your requests. Wait a little and dictate again.",
        "“The speech service has no credits left. Check your plan with the provider or choose another engine.” Your account with the provider is out of credit or over its quota.",
        "“Live transcription stopped. Your audio is still being recorded and will be transcribed when you stop.” The live connection to the cloud engine dropped. Keep speaking; the text arrives after you stop. If this happens often, turn off Live transcription on the provider's page under Settings → Cloud providers.",
        "A cloud engine marked “Turned off on this device” cannot be chosen because Local Only is on or your organization turned off cloud speech recognition. Turn off Local Only under Settings → General → Privacy, or choose an on-device engine.",
        "“Inserted without the profile: Local Only or your organization turns off its writing service.” With Local Only, only TypeWhisper on Mac and an own server on your local network may rewrite dictations.",
        "“No connection to the transcription service.” Check your network. To keep dictating without a connection, choose an on-device Fallback engine in Settings → Speech recognition → Advanced.",
        "“Inserted without the profile: set up AI writing in TypeWhisper settings.” Open Settings → AI writing and tap Set up step by step. If the service is set up but fails, TypeWhisper inserts the plain dictation instead.",
        "Failed dictations are kept on the phone for 24 hours. If Settings → General → Keep recordings is not set to Delete after transcription, the last three successful ones are kept too. When there is something to recover, Recoverable recordings appears at the top of History, where you can transcribe it again, also with another engine. Dictations in password and incognito fields are not kept.",
      ],
    },
    {
      title: "Your Mac is not reachable",
      bullets: [
        "“Your Mac is not reachable.” Make sure the Mac is awake, TypeWhisper is running on it with Remote Link turned on and both devices use the same network. On Android 17, TypeWhisper also needs local network access; Settings → Mac shows a note when it is missing.",
        "“Pair a Mac under Settings → Mac first.” appears when Your Mac is the engine or TypeWhisper on Mac the writing service but no Mac is paired.",
        "Your Mac does not show up in the list under Pair a Mac: click Pair Device in TypeWhisper settings → Remote Link on the Mac first. If the Mac shows a QR code, tap Scan QR Code instead.",
        "“Connected, but no speech model is ready on the Mac” means the Mac has no speech model loaded. Choose or download one in TypeWhisper on the Mac.",
        "“Update to TypeWhisper for Mac 1.8 or later to write with it.” and “On your Mac, turn on Allow Writing with This Mac in TypeWhisper settings.” name what the Mac still needs for AI writing.",
        "If you removed the phone on the Mac, tap Unpair in Settings → Mac and pair again.",
        "Your Mac shows a lock: using the Mac from the phone needs Premium on the phone, and TypeWhisper on the Mac needs Premium too.",
      ],
    },
    {
      title: "Background work stops on some phones",
      paragraphs: [
        "Some manufacturers stop apps in the background more strictly than standard Android. On Honor phones with MagicOS, for example, TypeWhisper can only check watched folders in the background when it is allowed to start by itself.",
      ],
      bullets: [
        "On Honor and Huawei phones, once you have added a watched folder, the Watched folders section on the File transcription screen shows a hint with Open App launch. Set TypeWhisper to manage manually there and keep Auto-launch and Run in background on.",
        "On other phones, if new files only show up when you open the app, allow TypeWhisper to start in the background in the phone's battery settings.",
        "Dictations you start in the app keep running in the background with an ongoing notification. Allow notifications so that you see it.",
      ],
      callout: {
        title: "Still stuck?",
        description:
          "Open Settings → Send feedback, describe what went wrong and choose what to include: App and Android version and, if available, Writing service and model and Recent errors. Send by email opens your mail app with a message to hello@typewhisper.com. API keys, server addresses and your recordings are never included.",
      },
    },
  ],
};

export const de: IosDocPage = {
  eyebrow: "Häufige Probleme lösen",
  title: "Fehlerbehebung unter Android",
  description:
    "Hilfe bei stummem Mikrofon, hängenden Modell-Downloads, langsamen Modellen, fehlender Tastatur oder Bubble, Fehlern mit Clouddiensten und dem Mac und Hintergrundgrenzen unter Android.",
  intro:
    "Beginne bei dem, was nicht geklappt hat: eine Aufnahme in der App, die Tastatur, die Diktier-Bubble oder ein Clouddienst. Jedes davon hängt an etwas anderem, und meist sagt dir TypeWhisper, was fehlt.",
  sections: [
    {
      title: "Das Mikrofon nimmt nichts auf",
      bullets: [
        "„Erlaube den Mikrofonzugriff in der TypeWhisper-App.“ heißt, dass die Berechtigung fehlt. Öffne Einstellungen → Allgemein und tippe auf Mikrofonzugriff erlauben. Hast du sie schon einmal abgelehnt, heißt die Zeile Mikrofoneinstellungen öffnen; schalte dort Mikrofon ein (Android-Einstellungen → Apps → TypeWhisper → Berechtigungen → Mikrofon).",
        "„Das Mikrofon liefert keinen Ton. Ist der Zugriff blockiert oder nutzt es gerade eine andere App?“ erscheint während der Aufnahme, wenn das Mikrofon völlige Stille liefert. Prüfe, ob der Mikrofonzugriff in den Schnelleinstellungen blockiert ist, beende laufende Anrufe und schließe andere Apps, die das Mikrofon nutzen.",
        "Endet eine Aufnahme so, zeigt TypeWhisper statt eines Textes „Das Mikrofon hat keinen Ton geliefert.“ und schickt nichts an die Spracherkennung.",
        "„Noch keine Sprache zu hören. Sprich näher am Mikrofon.“ heißt: Das Mikrofon funktioniert, hört aber keine Stimme. Sprich näher am Handy. Wenn du leise diktierst, schalte unter Einstellungen → Allgemein den Flüstermodus ein.",
        "„Keine Sprache erkannt.“ nach dem Stopp heißt, dass die Aufnahme keine Sprache enthielt. Ist unter Einstellungen → Spracherkennung → Erweitert Stille überspringen an, verwirft TypeWhisper Aufnahmen ohne Sprache, damit kein Text erfunden wird.",
        "„Über „…“ (Bluetooth) war nichts zu hören.“ heißt, dass das als Mikrofon gewählte Bluetooth-Headset keine Stimme geliefert hat. Öffne Einstellungen → Allgemein → Mikrofon und wähle Automatisch oder Mikrofon des Telefons, oder prüfe das Headset.",
        "Ein Bluetooth-Headset nimmt nicht von selbst auf. TypeWhisper nutzt das Handy oder ein Headset an Kabel oder USB; für die Aufnahme über ein Bluetooth-Headset wählst du es unter Einstellungen → Allgemein → Mikrofon aus. Das braucht Android 12 oder neuer.",
      ],
    },
    {
      title: "Das Sprachmodell lädt nicht oder startet langsam",
      bullets: [
        "Modelle werden im Hintergrund geladen, den Fortschritt zeigt eine Benachrichtigung. „Vorgemerkt. Startet, sobald eine Verbindung verfügbar ist.“ heißt, dass TypeWhisper auf eine Internetverbindung wartet.",
        "„Wartet auf einen neuen Versuch. Wird automatisch fortgesetzt.“ erscheint nach einem unterbrochenen Download. Warte kurz oder tippe auf Jetzt wiederholen.",
        "Nach Download abbrechen bleiben die schon geladenen Teile erhalten. Mit Download fortsetzen geht es dort weiter, wo der Download aufgehört hat.",
        "„Download fehlgeschlagen: …“ nennt den Grund. Tippe bei stabiler Verbindung auf Erneut versuchen und prüfe, ob genug Speicher frei ist. Parakeet Ultra braucht etwa 630 MB.",
        "Um Speicher freizugeben, öffne Einstellungen → Spracherkennung, tippe auf den Pfeil neben einer Engine und lösche Modelle, die du nicht brauchst. Du kannst sie später wieder laden.",
        "„Lade das Sprachmodell in den TypeWhisper-Einstellungen herunter.“ in der App oder „Sprachmodell nötig“ in der Tastatur heißt, dass das Modell der gewählten Engine noch nicht auf dem Handy ist. Tippe direkt in der Tastatur auf Modell herunterladen oder lade es in den Einstellungen.",
        "Mit der Android-Spracherkennung heißt „Diese Offline-Sprache ist nicht installiert.“, dass die Sprache in Android nicht installiert ist. Wähle die Engine unter Einstellungen → Spracherkennung und tippe auf Ausgewählte Offline-Sprache laden, oder wähle eine andere Engine.",
        "Modelle auf dem Gerät werden standardmäßig aus dem Arbeitsspeicher entfernt, wenn du 10 Minuten nicht diktiert hast. Das passiert auch, wenn Android der Speicher knapp wird. Das nächste Diktat dauert dann ein paar Sekunden länger, weil das Modell neu geladen wird. Die Wartezeit änderst du unter Einstellungen → Spracherkennung → Erweitert → Modellspeicher freigeben.",
        "„Das gewählte Modell ist auf diesem Gerät langsam. Ein kleineres Modell transkribiert schneller.“ erscheint, wenn eine Transkription mindestens 10 Sekunden und doppelt so lange wie die Aufnahme gedauert hat. Tippe auf Modell wählen und nimm ein kleineres, zum Beispiel Transcribe 2 Nano statt Transcribe 2 oder ein kleineres Whisper-Modell. Nicht mehr anzeigen blendet den Hinweis für dieses Modell aus.",
        "„Das Sprachmodell reagiert nicht mehr. Versuche es erneut oder wähle ein anderes Modell. Passiert das öfter, starte TypeWhisper neu.“ TypeWhisper hat eine Transkription beendet, die viel zu lange gedauert hat. Die Aufnahme bleibt im Verlauf unter Wiederherstellbare Aufnahmen, außer bei Diktaten in Passwort- und Inkognitofeldern. War ein Teil schon transkribiert, wird er eingefügt, mit dem Hinweis „Das Sprachmodell hat nicht mehr reagiert, deshalb wurde nur der erste Teil der Aufnahme transkribiert.“",
        "„Dieses Modell braucht eine seiner Sprachen als Diktiersprache.“ erscheint mit Cohere Transcribe 03-2026, solange Sprache auf Automatisch oder auf einer Sprache steht, die das Modell nicht kennt. Wähle unter Einstellungen → Spracherkennung eine seiner Sprachen oder wechsle auf der Cohere-Seite zu Cohere Transcribe 2 oder 2 Nano.",
      ],
      image: {
        path: "/screenshots/android/speech-settings.png",
        alt: "Auswahl von Engine und Modell in den Einstellungen zur Spracherkennung",
        layout: "phone",
      },
    },
    {
      title: "Die TypeWhisper-Tastatur erscheint nicht",
      bullets: [
        "Öffne Einstellungen → Tastatur und tippe auf TypeWhisper-Tastatur aktivieren. Android öffnet seine Eingabe-Einstellungen, dort schaltest du die TypeWhisper-Tastatur ein.",
        "Tippe danach auf derselben Seite auf Tastatur wechseln und wähle TypeWhisper als aktive Tastatur. Auf der TypeWhisper-Tastatur selbst wechselst du mit der Tastaturtaste links neben der Leertaste zur nächsten Tastatur; hältst du sie gedrückt, wählst du eine aus.",
        "Zeigt die Tastatur einen Fehler, der eine Einrichtung braucht, etwa ein fehlendes Modell oder einen fehlenden API-Schlüssel, tippe auf die Meldung, um die App zu öffnen.",
        "„Dein Diktat ist fertig. Wähle, wo du es einfügen möchtest.“ erscheint, wenn sich das Textfeld während der Verarbeitung geändert hat. Tippe im gewünschten Feld auf Hier einfügen oder auf Verwerfen.",
        "In Passwort- und Inkognitofeldern funktioniert das Diktieren, im Verlauf wird aber nichts gespeichert und nichts zur Wiederherstellung aufbewahrt. In Passwortfeldern werden keine Profile angewendet.",
        "Zeigt die Tastatur nur eine Reihe mit dem Mikrofon, steht Anzeigen unter Einstellungen → Tastatur auf Nur Werkzeuge, oder eine Hardware-Tastatur ist verbunden und Nur Werkzeuge mit Hardware-Tastatur ist an. Wähle Volle Tastatur oder schalte den Schalter aus.",
        "Keine Vorschläge, kein Wischen, keine Autokorrektur: Prüfe die Schalter unter Tippen in Einstellungen → Tastatur. In Passwort-, E-Mail-Adress-, Webadress-, Zahlen- und Telefonfeldern und dort, wo eine App Vorschläge abschaltet, sind sie absichtlich aus. Wortlisten gibt es für Deutsch und Englisch.",
        "Ändert die Autokorrektur immer wieder ein Wort, das du so willst, tippe in der Leiste über den Tasten auf dein Wort in Anführungszeichen; es wird dann nicht mehr korrigiert. Löschen direkt nach einer Korrektur holt dein Wort zurück, und nach dem zweiten Mal innerhalb eines Monats bleibt es ebenfalls, wie du es getippt hast. Ein Eintrag im Wörterbuch hat dieselbe Wirkung.",
      ],
    },
    {
      title: "Die Diktier-Bubble erscheint nicht",
      paragraphs: [
        "Öffne Einstellungen → Diktier-Bubble und prüfe, ob Diktier-Bubble anzeigen an ist. Die Seite sagt dir dann, was fehlt, zum Beispiel „Aktiviere TypeWhisper in den Android-Bedienungshilfen.“ Tippe auf Bedienungshilfen öffnen und schalte Diktier-Bubble ein. Steht dort, dass der Bedienungshilfedienst nicht verbunden ist, schalte Diktier-Bubble in den Android-Bedienungshilfen aus und wieder ein. Klappt alles, steht dort „Bereit. Öffne ein Textfeld in einer anderen App zum Diktieren.“",
      ],
      bullets: [
        "Die Bubble braucht den Mikrofonzugriff. Fehlt er, zeigt dieselbe Seite Mikrofon erlauben. Hast du ihn vorher abgelehnt, heißt die Schaltfläche Mikrofoneinstellungen öffnen.",
        "Die Bubble erscheint nur, wenn du in ein bearbeitbares Textfeld einer anderen App tippst. Sie erscheint nicht in TypeWhisper selbst, nicht auf dem Sperrbildschirm und nicht, während ein Diktat aus der App oder der Tastatur läuft.",
        "Passwortfelder und als sensibel markierte Felder sind ausgeschlossen. Manche Felder nehmen keinen Text von der Bubble an; dann siehst du „Dieses Feld konnte das Diktat nicht annehmen. Versuche ein anderes Textfeld.“",
        "Ab Android 14 erscheint die Bubble im Schreibfenster aktueller Gmail-Versionen nicht, weil Gmail sie dort sperrt. Nimm dort die TypeWhisper-Tastatur.",
        "Hat sich das Feld während der Verarbeitung geändert, wartet der Text. Tippe in einem Textfeld auf die Einfügen-Schaltfläche, um ihn zu übernehmen, oder auf ×, um ihn zu verwerfen.",
        "Wird TypeWhisper in den Android-Bedienungshilfen ausgeschaltet, verschwindet die Bubble. Tippe auf der Bubble-Seite auf Bubble-Benachrichtigungen erlauben: Dann bekommst du die Benachrichtigung „Diktier-Bubble ist deaktiviert“, und Wieder aktivieren öffnet die Bedienungshilfen. Wurde die App zwangsweise beendet, kann Android diesen Hinweis nicht zustellen.",
        "Diktate in Inkognitofeldern und in Feldern, deren Eingabemodus Android nicht zuordnen kann (unter Android 12 und älter gilt das für alle Felder), werden eingefügt, aber nicht im Verlauf gespeichert.",
      ],
    },
    {
      title: "Clouddienst oder KI-Schreiben schlägt fehl",
      bullets: [
        "„Richte den gewählten Sprachdienst in den TypeWhisper-Einstellungen ein.“ heißt, dass der API-Schlüssel fehlt. Öffne Einstellungen → Cloud-Anbieter, wähle den Anbieter, füge den Schlüssel ein, tippe auf Speichern und dann auf Testen.",
        "„Der API-Schlüssel wurde abgelehnt.“ Prüfe, ob du den ganzen Schlüssel kopiert hast und ob dein Konto beim Anbieter aktiv ist.",
        "„Zu viele Anfragen. Versuch es gleich noch einmal.“ Der Anbieter bremst deine Anfragen. Warte kurz und diktiere erneut.",
        "„Beim Sprachdienst ist kein Guthaben mehr übrig. Prüf deinen Tarif beim Anbieter oder wähl eine andere Engine.“ Dein Konto beim Anbieter hat kein Guthaben mehr oder sein Kontingent ist aufgebraucht.",
        "„Die Live-Transkription wurde unterbrochen. Dein Audio wird weiter aufgenommen und nach dem Stoppen transkribiert.“ Die Live-Verbindung zur Cloud-Engine ist abgebrochen. Sprich weiter; der Text kommt nach dem Stoppen. Passiert das oft, schalte Live-Transkription auf der Seite des Anbieters unter Einstellungen → Cloud-Anbieter aus.",
        "Eine Cloud-Engine mit dem Hinweis „Auf diesem Gerät ausgeschaltet“ lässt sich nicht wählen, weil Nur lokal an ist oder deine Organisation die Spracherkennung in der Cloud ausgeschaltet hat. Schalte Nur lokal unter Einstellungen → Allgemein → Datenschutz aus oder wähle eine Engine auf dem Gerät.",
        "„Ohne Profil eingefügt: „Nur lokal“ oder deine Organisation schaltet seinen Schreibdienst aus.“ Mit Nur lokal dürfen nur TypeWhisper auf dem Mac und ein eigener Server in deinem lokalen Netzwerk Diktate umschreiben.",
        "„Keine Verbindung zum Transkriptionsdienst.“ Prüfe deine Netzverbindung. Damit du auch ohne Verbindung diktieren kannst, wähle unter Einstellungen → Spracherkennung → Erweitert eine Ersatz-Engine auf dem Gerät.",
        "„Ohne Profil eingefügt: Richte das KI-Schreiben in den TypeWhisper-Einstellungen ein.“ Öffne Einstellungen → KI-Schreiben und tippe auf Schritt für Schritt einrichten. Ist der Dienst eingerichtet, schlägt aber fehl, fügt TypeWhisper das reine Diktat ein.",
        "Fehlgeschlagene Diktate bleiben 24 Stunden auf dem Handy. Steht Einstellungen → Allgemein → Aufnahmen behalten nicht auf Nach der Transkription löschen, bleiben auch die letzten drei erfolgreichen erhalten. Gibt es etwas wiederherzustellen, erscheint oben im Verlauf Wiederherstellbare Aufnahmen; dort kannst du es erneut transkribieren, auch mit einer anderen Engine. Diktate in Passwort- und Inkognitofeldern werden nicht aufbewahrt.",
      ],
    },
    {
      title: "Dein Mac ist nicht erreichbar",
      bullets: [
        "„Dein Mac ist nicht erreichbar.“ Achte darauf, dass der Mac wach ist, TypeWhisper darauf mit eingeschaltetem Remote Link läuft und beide Geräte im selben Netzwerk sind. Unter Android 17 braucht TypeWhisper außerdem Zugriff auf das lokale Netzwerk; Einstellungen → Mac zeigt einen Hinweis, wenn er fehlt.",
        "„Kopple zuerst unter Einstellungen → Mac einen Mac.“ erscheint, wenn Dein Mac die Engine oder TypeWhisper auf dem Mac der Schreibdienst ist, aber kein Mac gekoppelt ist.",
        "Dein Mac fehlt in der Liste unter Mac koppeln: Klicke zuerst auf dem Mac in den TypeWhisper-Einstellungen → Remote Link auf „Gerät koppeln“. Zeigt der Mac einen QR-Code, tippe stattdessen auf QR-Code scannen.",
        "„Verbunden, aber auf dem Mac ist kein Sprachmodell bereit“ heißt, dass auf dem Mac kein Sprachmodell geladen ist. Wähle oder lade eines in TypeWhisper auf dem Mac.",
        "„Aktualisiere auf TypeWhisper für Mac 1.8 oder neuer, um damit zu schreiben.“ und „Schalte auf deinem Mac in den TypeWhisper-Einstellungen „Schreiben mit diesem Mac erlauben“ ein.“ nennen, was dem Mac für das KI-Schreiben noch fehlt.",
        "Hast du das Handy auf dem Mac entfernt, tippe unter Einstellungen → Mac auf Entkoppeln und kopple neu.",
        "Dein Mac zeigt ein Schloss: Den Mac vom Handy aus zu nutzen, braucht Premium auf dem Handy, und auch TypeWhisper auf dem Mac braucht Premium.",
      ],
    },
    {
      title: "Hintergrundaufgaben stoppen auf manchen Handys",
      paragraphs: [
        "Manche Hersteller beenden Apps im Hintergrund strenger als das normale Android. Auf Honor-Handys mit MagicOS zum Beispiel kann TypeWhisper überwachte Ordner im Hintergrund nur prüfen, wenn die App selbst starten darf.",
      ],
      bullets: [
        "Auf Honor- und Huawei-Handys zeigt der Bereich Überwachte Ordner auf dem Bildschirm Dateien transkribieren einen Hinweis mit App-Start öffnen, sobald du einen Ordner hinzugefügt hast. Stelle TypeWhisper dort auf manuell verwalten und lass Auto-Start und Im Hintergrund ausführen an.",
        "Kommen auf anderen Handys neue Dateien erst beim Öffnen der App an, erlaube TypeWhisper in den Akku-Einstellungen des Handys den Start im Hintergrund.",
        "Diktate, die du in der App startest, laufen mit einer dauerhaften Benachrichtigung im Hintergrund weiter. Erlaube Benachrichtigungen, damit du sie siehst.",
      ],
      callout: {
        title: "Noch nicht gelöst?",
        description:
          "Öffne Einstellungen → Feedback senden, beschreibe, was schiefgelaufen ist, und wähle, was mitgesendet wird: App- und Android-Version und, falls vorhanden, Schreibdienst und Modell sowie Letzte Fehler. Per E-Mail senden öffnet deine Mail-App mit einer Nachricht an hello@typewhisper.com. API-Schlüssel, Serveradressen und Aufnahmen werden nie mitgesendet.",
      },
    },
  ],
};
