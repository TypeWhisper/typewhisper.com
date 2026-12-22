import type { IosDocPage } from "@/data/ios-docs";

export const en: IosDocPage = {
  eyebrow: "Speech recognition",
  title: "Speech engines and models",
  description:
    "Choose an on-device or cloud speech engine on Android or dictate with your Mac, download and remove models, and set silence, model memory, fallback and translation options.",
  intro:
    "TypeWhisper can transcribe on your phone with downloaded models, send the recording to a cloud service with your own API key, or use the speech model of your paired Mac. Engines, models and their options live under Settings → Speech recognition.",
  sections: [
    {
      title: "Choose an engine",
      paragraphs: [
        "Open Settings → Speech recognition. On this device lists the engines that run on your phone, Cloud lists the services that need your own API key, and Your Mac holds the engine that transcribes on your paired Mac. Tap an engine to use it for dictation, the keyboard, the bubble and file transcription. Parakeet with the Parakeet Ultra model is selected after installation.",
        "If the engine still needs its model, its model page opens right away. For engines with a downloadable model, the arrow next to the engine opens the model page at any time. Without Premium, Nemotron Live and Your Mac show a lock instead.",
      ],
      bullets: [
        "Language: Automatic or one fixed language. Parakeet, Nemotron Live, SenseVoice and Cohere Transcribe recognize the language by themselves. Moonshine only writes English and GigaAM only Russian. The choice still applies to other engines and to files.",
        "A profile can use its own engine and language instead of the ones in settings. See Profiles and AI writing.",
      ],
      image: {
        path: "/screenshots/android/speech-settings.png",
        alt: "Speech recognition settings in TypeWhisper for Android with on-device and cloud engines",
        layout: "phone",
      },
    },
    {
      title: "On-device engines",
      paragraphs: [
        "These engines work offline once their model is downloaded. Sizes are the one-time download shown in the app.",
      ],
      bullets: [
        "Parakeet (on device): Parakeet Ultra (about 630 MB) or Parakeet (about 670 MB), 25 European languages. Fast and accurate, detects the language itself. The best starting point for most people. Ultra is the default: it was retrained by Moondream, makes fewer errors, also with an accent, and stays in the spoken language at the same speed. Parakeet is NVIDIA's original; when you speak freely in a language other than English, it sometimes writes parts in English.",
        "Cohere Transcribe (on device): Transcribe 2 Nano (about 504 MB, marked Recommended) or Transcribe 2 (about 1.5 GB) for 14 languages, with word timings. Detects the language itself. Transcribe 2 is the most accurate, but about four times slower than Nano, and suits fast phones with 8 GB of memory or more.",
        "Whisper (on device): 99 languages in five sizes. Whisper Tiny (about 104 MB) is the fastest and least accurate, Whisper Base (about 161 MB) suits short dictations, Whisper Small (about 375 MB) balances speed and accuracy, Whisper Large v3 Turbo (about 1 GB) is the most accurate and takes a few seconds per dictation. Whisper Distil Large v3 (about 984 MB) writes English only and is faster than Turbo. Whisper is slower than Parakeet.",
        "Canary (on device): Canary 180M Flash (about 207 MB) for English, German, Spanish and French. A third of Parakeet’s size and faster. It needs the dictation language; without one it uses your phone’s language, otherwise English.",
        "Nemotron Live (on device): shows the text while you speak (about 682 MB). Needs Premium.",
        "SenseVoice (on device): SenseVoice Small (about 240 MB) for Chinese, Cantonese, English, Japanese and Korean. Detects the language itself and is much faster than Whisper.",
        "Moonshine (on device): Moonshine Tiny (about 44 MB), English only. The smallest and a fast model, but less accurate than Parakeet and Whisper.",
        "GigaAM (on device): GigaAM v3 (about 232 MB) for Russian only, with punctuation.",
        "Android speech recognition: the recognizer built into Android, no download. Needs Android 13 or newer. Which languages work offline depends on the installed speech provider. Use Download selected offline language to install the language you picked.",
      ],
      callout: {
        title: "Live text",
        description:
          "Nemotron Live is the only on-device engine that writes while you speak. The cloud engines ElevenLabs, Soniox, Deepgram, AssemblyAI and Mistral do it with Live transcription, see Cloud engines. All other engines return the text after you stop. The dictation bubble can show a live preview with other on-device engines; see Show live text on the dictation bubble page.",
      },
    },
    {
      title: "From Parakeet to Parakeet Ultra",
      paragraphs: [
        "New installations start with Parakeet Ultra. If you installed TypeWhisper earlier and use the original Parakeet model, the app moves you to Ultra by itself: it downloads Ultra in the background on Wi-Fi or another unmetered network, switches to it when the download is complete and then deletes the original model, so the storage used stays about the same.",
        "Until then you keep dictating with the original model. Choosing a Parakeet model yourself on the model page or cancelling the download ends the move. You can download the original Parakeet again at any time.",
      ],
    },
    {
      title: "Download and remove models",
      steps: [
        {
          title: "Open the model page",
          description:
            "In Settings → Speech recognition, tap the arrow next to an on-device engine. Each model shows its size with “stored on this device”, or “Downloaded” once it is on your phone.",
        },
        {
          title: "Tap Download",
          description:
            "The download continues in the background and a notification shows the progress. Without a connection it waits until one is available. Cancel download keeps the downloaded parts, so Resume download continues where it stopped. After a failed download, tap Retry.",
        },
        {
          title: "Pick the model",
          description:
            "Parakeet, Whisper and Cohere Transcribe offer several models. Tap one to use it. Each model is downloaded separately.",
        },
        {
          title: "Remove a model you no longer need",
          description:
            "Tap the trash icon next to a downloaded model and confirm with Delete. You can download it again later.",
        },
      ],
      paragraphs: [
        "If you dictate with an engine whose model is missing, the Record screen offers Download model first. Large models can use mobile data, so start them on Wi-Fi if your data plan is limited.",
        "While a model on your phone transcribes, TypeWhisper shows for how many seconds it has been working. If a model takes at least 10 seconds and twice as long as the recording, the hint “The selected model is slow on this device. A smaller model transcribes faster.” appears with Choose model and Don't show again.",
      ],
    },
    {
      title: "Advanced settings",
      paragraphs: ["Settings → Speech recognition → Advanced holds five options:"],
      bullets: [
        "Skip silence: on by default. Trims silence before and after speaking and ignores recordings without speech, so no text gets invented. Nemotron Live receives the audio unfiltered.",
        "Stop after silence: Off (default), 1 s, 2 s, 3 s, 5 s or 10 s. Ends the dictation once you stay silent this long after speaking, then transcribes it as usual. It only counts after your first words and never ends a dictation while you hold the dictate key.",
        "Keep recording after stop: Off, 150 ms (default), 300 ms, 500 ms or 1000 ms, so a last word spoken while tapping stop is not cut off.",
        "Free model memory: Never, Right after dictating, after 2, 5, 10 (default) or 30 minutes, or After 1 hour. Applies to on-device models; the next dictation loads the model again.",
        "Fallback engine: None by default. The engine you pick here transcribes instead when the chosen engine fails, for example without network.",
      ],
    },
    {
      title: "Translation, Chinese characters and dictionary terms",
      bullets: [
        "Translate to English: a switch under Translation on the Whisper and Canary model pages, shared by both engines. Whisper Tiny, Base and Small turn any spoken language into English text, offline; Large v3 Turbo and Distil Large v3 always write what is spoken. Canary translates German, Spanish or French into English. Set Language to the language you speak.",
        "Chinese characters: in Settings → Text clean-up, choose As recognized, Simplified, Traditional, Traditional (Taiwan) or Traditional (Hong Kong). Chinese dictations are then written in one script; Japanese stays as it is.",
        "Dictionary terms with Parakeet: the Vocabulary boost (about 132 MB) helps Parakeet recognize your terms. It appears on the Parakeet model page and downloads when you add your first term while Parakeet is selected.",
        "Dictionary terms with other engines: most cloud engines receive your terms with the recording. Engines that cannot take terms get close misspellings fixed in the text afterwards.",
      ],
    },
    {
      title: "Cloud engines",
      paragraphs: [
        "Add the API key under Settings → Cloud providers. Each provider page shows Used for, and Test checks the key. Groq, OpenAI, Meta and Own server share one key between speech recognition and AI writing; Own server also shares its Server URL. Keys are stored encrypted on your phone.",
        "The pages of ElevenLabs, Soniox, Deepgram, AssemblyAI and Mistral have the switch Live transcription, on by default. It sends your voice while you speak, so the text appears live in the app, the keyboard and the bubble and is ready as soon as you stop. Some providers charge more for streaming. If the live connection drops, TypeWhisper keeps recording and transcribes the recording when you stop. Live transcription with a cloud engine needs no Premium.",
      ],
      bullets: [
        "Groq Whisper (cloud): whisper-large-v3-turbo.",
        "OpenAI (cloud): gpt-transcribe with your dictionary terms.",
        "ElevenLabs Scribe (cloud): Scribe v3 with your dictionary terms.",
        "Soniox (cloud): stt-async-v6 with your dictionary terms. Choose the region USA, European Union or Japan on the Soniox page.",
        "Meta Muse Voice (cloud): muse-voice-transcribe-1.0 with your dictionary terms.",
        "Reson8 (cloud): TypeWhisper fixes dictionary terms in its text afterwards.",
        "Deepgram (cloud): Nova-3 with word timings.",
        "AssemblyAI (cloud): AssemblyAI-STT-3.7 with your dictionary terms, many languages.",
        "Mistral (cloud): Voxtral Transcribe 3 with your dictionary terms, 58 languages.",
        "Cohere (cloud): Cohere Transcribe 2, 2 Nano or 03-2026 for 14 languages, with word timings. Pick the Model on the Cohere page. Transcribe 2 is the most accurate, detects the spoken language and leaves out filler words. 03-2026 is the previous model and needs one of its languages as the dictation language.",
        "Own server: a Whisper-compatible server on your network, such as faster-whisper or LocalAI. Enter Server URL and Speech model under Cloud providers → Own server.",
      ],
      callout: {
        title: "Where your audio goes",
        description:
          "With an on-device engine, the recording and its transcription stay on your phone. With a cloud engine, the recording goes to that provider under your account, together with your dictionary terms where the engine uses them. Android speech recognition only sends audio to its speech provider if you turn on Allow online fallback. A cloud engine chosen as Fallback engine receives the recording when the main engine fails. With Your Mac, the recording goes to your paired Mac over your local network.",
      },
    },
    {
      title: "Dictate with your Mac",
      paragraphs: [
        "With Premium, your phone can use the speech models, language models and workflows of your Mac over your local network. The Mac needs TypeWhisper with Premium and Remote Link turned on, and both devices must be in the same network. Set it up under Settings → Mac.",
      ],
      steps: [
        {
          title: "Open Pair Device on the Mac",
          description:
            "On the Mac, open TypeWhisper settings → Remote Link and click Pair Device.",
        },
        {
          title: "Pair the phone",
          description:
            "On the phone, open Settings → Mac. Under Pair a Mac, tap Scan QR Code and point the camera at the code in the Mac's pairing window. If your Mac shows no QR code, choose it from the list below and enter the code your phone shows on the Mac, then confirm on the phone.",
        },
        {
          title: "Choose what the Mac does",
          description:
            "Under Paired Mac, the status reads Ready. Tap Use next to Dictate with this Mac to make Your Mac the speech engine, and next to Write with this Mac to use it as AI writing service. Speech model on the Mac is set to As selected on the Mac; you can pick another model of the Mac there.",
        },
      ],
      bullets: [
        "Your Mac also appears as its own section in Settings → Speech recognition. Without a pairing it reads No Mac paired.",
        "The camera is only used to scan the pairing code. Android asks for the permission when you tap Scan QR Code.",
        "The Mac must be awake with TypeWhisper running. Otherwise the dictation fails with “Your Mac is not reachable.”, or the Fallback engine takes over if you set one. On Android 17, TypeWhisper also needs local network access.",
        "Writing with the Mac needs TypeWhisper for Mac 1.8 or later and Allow Writing with This Mac turned on in the Mac's TypeWhisper settings. See Profiles and AI writing.",
        "Unpair makes the phone forget the Mac and its key. To remove the phone on the Mac as well, open TypeWhisper settings → Remote Link there.",
      ],
    },
    {
      title: "Local Only",
      paragraphs: [
        "Settings → General → Privacy has the switch Local Only. It turns off cloud speech recognition and writing services that send text to a server. Audio and text stay on your phone and your local network. Your paired Mac counts as local. It handles them with the engine and language model selected on the Mac, and a cloud provider selected there still receives them.",
      ],
      bullets: [
        "Cloud engines and a speech server of your own are turned off and marked “Turned off on this device”. Android speech recognition no longer uses its online fallback.",
        "On-device engines and Your Mac keep working.",
        "If a cloud engine is still selected, dictation stops with a note that cloud speech recognition is turned off on this device. Choose an on-device engine under Settings → Speech recognition, or turn Local Only off again.",
        "An organization can set the same rules for managed phones. The switch then shows “Your organization manages this setting.”",
      ],
    },
  ],
};

export const de: IosDocPage = {
  eyebrow: "Spracherkennung",
  title: "Sprach-Engines und Modelle",
  description:
    "Wähle unter Android eine Sprach-Engine auf dem Gerät oder in der Cloud oder diktiere mit deinem Mac, lade Modelle und lösche sie wieder, stelle Stille, Modellspeicher, Ersatz-Engine und Übersetzung ein.",
  intro:
    "TypeWhisper transkribiert mit heruntergeladenen Modellen direkt auf deinem Handy, schickt die Aufnahme mit deinem eigenen API-Schlüssel an einen Cloud-Dienst oder nutzt das Sprachmodell deines gekoppelten Macs. Engines, Modelle und ihre Optionen findest du unter Einstellungen → Spracherkennung.",
  sections: [
    {
      title: "Engine wählen",
      paragraphs: [
        "Öffne Einstellungen → Spracherkennung. Unter Auf diesem Gerät stehen die Engines, die auf deinem Handy laufen, unter Cloud die Dienste, für die du einen eigenen API-Schlüssel brauchst, und unter Dein Mac die Engine, die auf deinem gekoppelten Mac transkribiert. Tippe auf eine Engine, um sie für Diktat, Tastatur, Bubble und Dateien zu nutzen. Nach der Installation ist Parakeet mit dem Modell Parakeet Ultra ausgewählt.",
        "Fehlt der Engine noch ihr Modell, öffnet sich direkt ihre Modellseite. Bei Engines mit ladbarem Modell kommst du über den Pfeil daneben jederzeit dorthin. Ohne Premium zeigen Nemotron Live und Dein Mac stattdessen ein Schloss.",
      ],
      bullets: [
        "Sprache: Automatisch oder eine feste Sprache. Parakeet, Nemotron Live, SenseVoice und Cohere Transcribe erkennen die Sprache selbst. Moonshine schreibt nur Englisch, GigaAM nur Russisch. Die Wahl gilt trotzdem für andere Engines und für Dateien.",
        "Ein Profil kann statt der Einstellungen eine eigene Engine und Sprache nutzen. Mehr dazu unter Profile und KI-Schreiben.",
      ],
      image: {
        path: "/screenshots/android/speech-settings.png",
        alt: "Einstellungen zur Spracherkennung in TypeWhisper für Android mit Engines auf dem Gerät und in der Cloud",
        layout: "phone",
      },
    },
    {
      title: "Engines auf dem Gerät",
      paragraphs: [
        "Diese Engines funktionieren offline, sobald ihr Modell geladen ist. Die Größen entsprechen dem einmaligen Download, den die App anzeigt.",
      ],
      bullets: [
        "Parakeet (auf dem Gerät): Parakeet Ultra (etwa 630 MB) oder Parakeet (etwa 670 MB), 25 europäische Sprachen. Schnell und genau, erkennt die Sprache selbst. Für die meisten der beste Einstieg. Ultra ist der Standard: von Moondream nachtrainiert, macht es weniger Fehler, auch mit Akzent, und bleibt bei gleichem Tempo in der gesprochenen Sprache. Parakeet ist das Original von NVIDIA; bei freier Rede in einer anderen Sprache als Englisch schreibt es manchmal Teile auf Englisch.",
        "Cohere Transcribe (auf dem Gerät): Transcribe 2 Nano (etwa 504 MB, als Empfohlen markiert) oder Transcribe 2 (etwa 1,5 GB) für 14 Sprachen, mit Wortzeiten. Erkennt die Sprache selbst. Transcribe 2 ist am genauesten, aber etwa viermal langsamer als Nano und passt zu schnellen Handys mit mindestens 8 GB Arbeitsspeicher.",
        "Whisper (auf dem Gerät): 99 Sprachen in fünf Größen. Whisper Tiny (etwa 104 MB) ist am schnellsten und am ungenauesten, Whisper Base (etwa 161 MB) passt für kurze Diktate, Whisper Small (etwa 375 MB) ist ein guter Kompromiss, Whisper Large v3 Turbo (etwa 1 GB) ist am genauesten und braucht ein paar Sekunden pro Diktat. Whisper Distil Large v3 (etwa 984 MB) schreibt nur Englisch und ist schneller als Turbo. Whisper ist langsamer als Parakeet.",
        "Canary (auf dem Gerät): Canary 180M Flash (etwa 207 MB) für Englisch, Deutsch, Spanisch und Französisch. Ein Drittel so groß wie Parakeet und schneller. Canary braucht die Diktiersprache; ohne sie nimmt Canary die Sprache deines Handys, sonst Englisch.",
        "Nemotron Live (auf dem Gerät): zeigt den Text schon, während du sprichst (etwa 682 MB). Braucht Premium.",
        "SenseVoice (auf dem Gerät): SenseVoice Small (etwa 240 MB) für Chinesisch, Kantonesisch, Englisch, Japanisch und Koreanisch. Erkennt die Sprache selbst und ist viel schneller als Whisper.",
        "Moonshine (auf dem Gerät): Moonshine Tiny (etwa 44 MB), nur Englisch. Das kleinste Modell und schnell, aber ungenauer als Parakeet und Whisper.",
        "GigaAM (auf dem Gerät): GigaAM v3 (etwa 232 MB), nur für Russisch, mit Satzzeichen.",
        "Android-Spracherkennung: die in Android eingebaute Erkennung, ohne Download. Braucht Android 13 oder neuer. Welche Sprachen offline gehen, hängt vom installierten Sprachanbieter ab. Mit Ausgewählte Offline-Sprache laden installierst du die gewählte Sprache.",
      ],
      callout: {
        title: "Live-Text",
        description:
          "Auf dem Gerät schreibt nur Nemotron Live mit, während du sprichst. Die Cloud-Engines ElevenLabs, Soniox, Deepgram, AssemblyAI und Mistral tun das mit Live-Transkription, siehe Cloud-Engines. Alle anderen Engines liefern den Text, nachdem du gestoppt hast. Die Diktier-Bubble kann mit anderen Engines auf dem Gerät eine Live-Vorschau zeigen, siehe Live-Text anzeigen auf der Seite zur Diktier-Bubble.",
      },
    },
    {
      title: "Von Parakeet zu Parakeet Ultra",
      paragraphs: [
        "Neue Installationen starten mit Parakeet Ultra. Hast du TypeWhisper früher installiert und nutzt das ursprüngliche Parakeet-Modell, stellt dich die App von selbst auf Ultra um: Sie lädt Ultra im Hintergrund im WLAN oder in einem anderen Netz ohne Volumengrenze, wechselt nach dem vollständigen Download dorthin und löscht danach das ursprüngliche Modell. Der belegte Speicher bleibt so etwa gleich.",
        "Bis dahin diktierst du weiter mit dem ursprünglichen Modell. Wählst du auf der Modellseite selbst ein Parakeet-Modell oder brichst den Download ab, endet die Umstellung. Das ursprüngliche Parakeet kannst du jederzeit wieder herunterladen.",
      ],
    },
    {
      title: "Modelle laden und löschen",
      steps: [
        {
          title: "Modellseite öffnen",
          description:
            "Tippe unter Einstellungen → Spracherkennung auf den Pfeil neben einer Engine auf dem Gerät. Jedes Modell zeigt seine Größe mit „auf diesem Gerät gespeichert“, nach dem Download „Heruntergeladen“.",
        },
        {
          title: "Auf Herunterladen tippen",
          description:
            "Der Download läuft im Hintergrund weiter, eine Benachrichtigung zeigt den Fortschritt. Ohne Verbindung wartet er, bis wieder eine da ist. Download abbrechen behält die geladenen Teile, mit Download fortsetzen geht es dort weiter. Ist ein Download fehlgeschlagen, tippe auf Erneut versuchen.",
        },
        {
          title: "Modell auswählen",
          description:
            "Parakeet, Whisper und Cohere Transcribe bieten mehrere Modelle. Tippe auf eines, um es zu nutzen. Jedes Modell wird einzeln geladen.",
        },
        {
          title: "Nicht mehr gebrauchte Modelle löschen",
          description:
            "Tippe neben einem geladenen Modell auf den Papierkorb und bestätige mit Löschen. Du kannst es später erneut herunterladen.",
        },
      ],
      paragraphs: [
        "Diktierst du mit einer Engine, deren Modell fehlt, bietet dir der Aufnahme-Bildschirm zuerst Modell herunterladen an. Große Modelle laden auch über mobile Daten. Starte sie besser im WLAN, wenn dein Datenvolumen knapp ist.",
        "Solange ein Modell auf dem Handy transkribiert, zeigt TypeWhisper, seit wie vielen Sekunden es arbeitet. Braucht ein Modell mindestens 10 Sekunden und doppelt so lange wie die Aufnahme, erscheint der Hinweis „Das gewählte Modell ist auf diesem Gerät langsam. Ein kleineres Modell transkribiert schneller.“ mit Modell wählen und Nicht mehr anzeigen.",
      ],
    },
    {
      title: "Erweiterte Einstellungen",
      paragraphs: ["Unter Einstellungen → Spracherkennung → Erweitert findest du fünf Optionen:"],
      bullets: [
        "Stille überspringen: standardmäßig an. Schneidet Stille vor und nach dem Sprechen ab und verwirft Aufnahmen ohne Sprache, damit kein Text erfunden wird. Nemotron Live bekommt das Audio ungefiltert.",
        "Nach Stille beenden: Aus (Standard), 1 s, 2 s, 3 s, 5 s oder 10 s. Beendet das Diktat, wenn du nach dem Sprechen so lange still bist, und transkribiert es wie gewohnt. Die Zeit zählt erst nach deinen ersten Worten, und solange du die Diktiertaste hältst, endet kein Diktat.",
        "Nach dem Stopp weiter aufnehmen: Aus, 150 ms (Standard), 300 ms, 500 ms oder 1000 ms, damit das letzte Wort beim Tippen auf Stopp nicht abgeschnitten wird.",
        "Modellspeicher freigeben: Nie, Direkt nach dem Diktat, nach 2, 5, 10 (Standard) oder 30 Minuten oder Nach 1 Stunde. Gilt für Modelle auf dem Gerät; das nächste Diktat lädt das Modell wieder.",
        "Ersatz-Engine: standardmäßig Keine. Die hier gewählte Engine springt ein, wenn die eigentliche Engine fehlschlägt, zum Beispiel ohne Netz.",
      ],
    },
    {
      title: "Übersetzung, chinesische Schriftzeichen und Wörterbuch-Begriffe",
      bullets: [
        "Ins Englische übersetzen: ein Schalter unter Übersetzung auf den Modellseiten von Whisper und Canary, der für beide gilt. Whisper Tiny, Base und Small machen aus jeder gesprochenen Sprache englischen Text, offline; Large v3 Turbo und Distil Large v3 schreiben immer, was gesprochen wird. Canary übersetzt Deutsch, Spanisch oder Französisch ins Englische. Stelle unter Sprache die Sprache ein, in der du sprichst.",
        "Chinesische Schriftzeichen: Wähle unter Einstellungen → Textaufbereitung Wie erkannt, Vereinfacht, Traditionell, Traditionell (Taiwan) oder Traditionell (Hongkong). Chinesische Diktate stehen dann in einer Schrift; Japanisch bleibt unverändert.",
        "Wörterbuch-Begriffe mit Parakeet: Der Vokabular-Boost (etwa 132 MB) hilft Parakeet, deine Begriffe zu erkennen. Er steht auf der Modellseite von Parakeet und wird geladen, sobald du bei ausgewähltem Parakeet deinen ersten Begriff anlegst.",
        "Wörterbuch-Begriffe mit anderen Engines: Die meisten Cloud-Engines bekommen deine Begriffe zusammen mit der Aufnahme. Bei Engines, die keine Begriffe annehmen, korrigiert TypeWhisper ähnlich geschriebene Wörter danach im Text.",
      ],
    },
    {
      title: "Cloud-Engines",
      paragraphs: [
        "Den API-Schlüssel trägst du unter Einstellungen → Cloud-Anbieter ein. Jede Anbieterseite zeigt, wofür der Schlüssel genutzt wird, und Testen prüft ihn. Groq, OpenAI, Meta und Eigener Server nutzen einen Schlüssel für Spracherkennung und KI-Schreiben; der eigene Server teilt auch seine Server-URL. Schlüssel liegen verschlüsselt auf deinem Handy.",
        "Die Seiten von ElevenLabs, Soniox, Deepgram, AssemblyAI und Mistral haben den Schalter Live-Transkription, der ab Werk an ist. Er überträgt deine Stimme schon, während du sprichst: Der Text erscheint live in der App, der Tastatur und der Bubble und steht direkt nach dem Stoppen bereit. Manche Anbieter berechnen fürs Streaming mehr. Bricht die Live-Verbindung ab, nimmt TypeWhisper weiter auf und transkribiert die Aufnahme, wenn du stoppst. Live-Transkription mit einer Cloud-Engine braucht kein Premium.",
      ],
      bullets: [
        "Groq Whisper (Cloud): whisper-large-v3-turbo.",
        "OpenAI (Cloud): gpt-transcribe mit deinen Wörterbuch-Begriffen.",
        "ElevenLabs Scribe (Cloud): Scribe v3 mit deinen Wörterbuch-Begriffen.",
        "Soniox (Cloud): stt-async-v6 mit deinen Wörterbuch-Begriffen. Die Region USA, Europäische Union oder Japan wählst du auf der Soniox-Seite.",
        "Meta Muse Voice (Cloud): muse-voice-transcribe-1.0 mit deinen Wörterbuch-Begriffen.",
        "Reson8 (Cloud): TypeWhisper korrigiert Wörterbuch-Begriffe danach im Text.",
        "Deepgram (Cloud): Nova-3 mit Wort-Zeitstempeln.",
        "AssemblyAI (Cloud): AssemblyAI-STT-3.7 mit deinen Wörterbuch-Begriffen, viele Sprachen.",
        "Mistral (Cloud): Voxtral Transcribe 3 mit deinen Wörterbuch-Begriffen, 58 Sprachen.",
        "Cohere (Cloud): Cohere Transcribe 2, 2 Nano oder 03-2026 für 14 Sprachen, mit Wortzeiten. Das Modell wählst du auf der Cohere-Seite. Transcribe 2 ist am genauesten, erkennt die gesprochene Sprache und lässt Füllwörter weg. 03-2026 ist das Vorgängermodell und braucht eine seiner Sprachen als Diktiersprache.",
        "Eigener Server: ein Whisper-kompatibler Server im eigenen Netz, etwa faster-whisper oder LocalAI. Server-URL und Sprachmodell trägst du unter Cloud-Anbieter → Eigener Server ein.",
      ],
      callout: {
        title: "Wohin dein Audio geht",
        description:
          "Mit einer Engine auf dem Gerät bleiben Aufnahme und Transkription auf deinem Handy. Mit einer Cloud-Engine geht die Aufnahme über dein Konto an diesen Anbieter, bei Engines, die sie nutzen, zusammen mit deinen Wörterbuch-Begriffen. Die Android-Spracherkennung schickt Audio nur dann an ihren Sprachanbieter, wenn du Online-Fallback erlauben einschaltest. Ist eine Cloud-Engine als Ersatz-Engine gewählt, bekommt sie die Aufnahme, wenn die eigentliche Engine fehlschlägt. Mit Dein Mac geht die Aufnahme über dein lokales Netzwerk an deinen gekoppelten Mac.",
      },
    },
    {
      title: "Mit deinem Mac diktieren",
      paragraphs: [
        "Mit Premium nutzt dein Handy die Spracherkennung, die Sprachmodelle und die Workflows deines Macs über dein lokales Netzwerk. Auf dem Mac braucht TypeWhisper dafür Premium und eingeschaltetes Remote Link, und beide Geräte müssen im selben Netzwerk sein. Eingerichtet wird das unter Einstellungen → Mac.",
      ],
      steps: [
        {
          title: "Auf dem Mac „Gerät koppeln“ öffnen",
          description:
            "Öffne auf dem Mac die TypeWhisper-Einstellungen → Remote Link und klicke auf „Gerät koppeln“.",
        },
        {
          title: "Handy koppeln",
          description:
            "Öffne auf dem Handy Einstellungen → Mac. Tippe unter Mac koppeln auf QR-Code scannen und richte die Kamera auf den Code im Kopplungsfenster deines Macs. Zeigt dein Mac keinen QR-Code, wähle ihn in der Liste darunter aus, gib den Code, den dein Handy zeigt, auf dem Mac ein und bestätige dann auf dem Handy.",
        },
        {
          title: "Festlegen, was der Mac übernimmt",
          description:
            "Unter Gekoppelter Mac steht der Status Bereit. Tippe neben Mit diesem Mac diktieren auf Nutzen, um Dein Mac als Sprach-Engine zu verwenden, und neben Mit diesem Mac schreiben, um ihn als KI-Schreibdienst zu nutzen. Sprachmodell auf dem Mac steht auf Wie auf dem Mac gewählt; dort kannst du ein anderes Modell des Macs wählen.",
        },
      ],
      bullets: [
        "Dein Mac steht auch als eigener Abschnitt unter Einstellungen → Spracherkennung. Ohne Kopplung steht dort Kein Mac gekoppelt.",
        "Die Kamera wird nur zum Scannen des Kopplungscodes genutzt. Android fragt nach der Berechtigung, wenn du auf QR-Code scannen tippst.",
        "Der Mac muss wach sein, und TypeWhisper muss darauf laufen. Sonst scheitert das Diktat mit „Dein Mac ist nicht erreichbar.“, oder die Ersatz-Engine springt ein, wenn du eine gewählt hast. Unter Android 17 braucht TypeWhisper außerdem Zugriff auf das lokale Netzwerk.",
        "Schreiben mit dem Mac braucht TypeWhisper für Mac 1.8 oder neuer und „Schreiben mit diesem Mac erlauben“ in den TypeWhisper-Einstellungen des Macs. Mehr dazu unter Profile und KI-Schreiben.",
        "Mit Entkoppeln vergisst das Handy den Mac und seinen Schlüssel. Um das Handy auch auf dem Mac zu entfernen, öffne dort die TypeWhisper-Einstellungen → Remote Link.",
      ],
    },
    {
      title: "Nur lokal",
      paragraphs: [
        "Unter Einstellungen → Allgemein → Datenschutz findest du den Schalter Nur lokal. Er schaltet die Spracherkennung in der Cloud und Schreibdienste aus, die Text an einen Server senden. Audio und Text bleiben auf deinem Handy und in deinem lokalen Netzwerk. Dein gekoppelter Mac zählt als lokal. Er verarbeitet sie mit der Engine und dem Sprachmodell, die auf dem Mac ausgewählt sind, und ein dort gewählter Cloud-Anbieter erhält sie weiterhin.",
      ],
      bullets: [
        "Cloud-Engines und ein eigener Sprachserver sind ausgeschaltet und mit „Auf diesem Gerät ausgeschaltet“ markiert. Die Android-Spracherkennung nutzt ihren Online-Fallback nicht mehr.",
        "Engines auf dem Gerät und Dein Mac funktionieren weiter.",
        "Ist noch eine Cloud-Engine ausgewählt, endet das Diktat mit dem Hinweis, dass die Spracherkennung in der Cloud auf diesem Gerät ausgeschaltet ist. Wähle dann unter Einstellungen → Spracherkennung eine Engine auf diesem Gerät oder schalte Nur lokal wieder aus.",
        "Eine Organisation kann dieselben Regeln für verwaltete Handys vorgeben. Der Schalter zeigt dann „Deine Organisation verwaltet diese Einstellung.“",
      ],
    },
  ],
};
