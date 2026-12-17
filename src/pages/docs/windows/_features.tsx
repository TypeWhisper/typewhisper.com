import { ArrowRight } from "lucide-react";
import {
  DocsFigure,
  DocsSection,
  DocsTerms,
  type DocsItem,
} from "@/components/docs/prose";
import { localePath, screenshotPath, type Locale } from "@/i18n/index";

export function windowsFeaturesHead(locale: Locale) {
  return locale === "de"
    ? {
        heading: "Funktionen",
        lede: "Die wichtigsten Funktionen für tägliches Diktieren, Aufnehmen und Weiterverarbeiten unter Windows.",
      }
    : {
        heading: "Features",
        lede: "The essential features for everyday dictation, recording, and text processing on Windows.",
      };
}

export default function DocsWindowsFeatures({ locale = "en" }: { locale?: Locale }) {
  const isDe = locale === "de";

  const dailyFeatures: DocsItem[] = isDe
    ? [
        { title: "Systemweites Diktat", description: "Starte eine Aufnahme aus jeder App und füge das Ergebnis direkt in das aktive Textfeld ein." },
        { title: "Nach der Aufnahme", description: "Unter Einstellungen > Diktat > Nach der Aufnahme legst du fest, was mit dem fertigen Text geschieht: „Direkt einfügen“, „Zuerst prüfen“ oder, ab TypeWhisper 1.3, „In die Zwischenablage kopieren“. Dann liegt der Text ohne Prüffenster in der Zwischenablage, und das Overlay nennt Ctrl+V zum Einfügen. „Zwischenablage-Inhalt beibehalten“, ebenfalls neu in 1.3 und standardmäßig eingeschaltet, stellt nach dem Einfügen deine vorherige Zwischenablage wieder her. Schalte die Option aus, damit der diktierte Text in der Zwischenablage bleibt." },
        { title: "Flexible Tastenkürzel", description: "Nutze Hybrid, Umschalten oder Gedrückthalten; zusätzliche Kürzel öffnen Verlauf, Workflow-Palette oder das letzte Ergebnis. Ohne Ctrl, Alt oder Shift funktionieren F1 bis F24, Insert, Pause sowie Medien-, Lautstärke-, Browser- und Starttasten, praktisch für Push-to-Talk auf Laptops, deren F-Tasten Fn brauchen. Ab TypeWhisper 1.3 funktionieren auch die mittlere Maustaste und die Maustasten Zurück und Vorwärts als Tastenkürzel, allein oder mit Zusatztasten: Klicke beim Aufzeichnen unter Einstellungen > Tastenkürzel mit dieser Maustaste auf das Feld." },
        { title: "Geordnete Sprachhinweise", description: "Begrenze die automatische Erkennung auf mehrere Sprachen und ordne die Hinweise nach ihrer erwarteten Priorität." },
        { title: "Aufnahme-Overlays", description: "Sieh Aufnahmestatus, Dauer, aktiven Workflow und – bei unterstützten Engines – Live-Teilergebnisse." },
        { title: "Verlauf", description: "Suche frühere Transkriptionen, kopiere Text erneut und prüfe verwendete Engine, Modell und Dauer. Ab TypeWhisper 1.3 zeigen die Details eines Eintrags außerdem „Transkriptionsdauer“, das „LLM“ eines Workflows mit Anbieter und Modell und die „LLM-Dauer“. Ältere Einträge und Einträge von anderen Geräten haben diese Werte nicht." },
      ]
    : [
        { title: "System-wide dictation", description: "Start recording from any app and insert the result directly into the active text field." },
        { title: "After recording", description: "Under Settings > Dictation > After recording, choose what happens with the finished text: Insert directly, Review first, or, from TypeWhisper 1.3, Copy to clipboard. The text then goes to the clipboard without a review window, and the overlay tells you to press Ctrl+V. Preserve clipboard content, also new in 1.3 and on by default, restores your previous clipboard after TypeWhisper inserts text. Turn it off to keep the dictated text on the clipboard." },
        { title: "Flexible hotkeys", description: "Use Hybrid, Toggle, or Hold mode; additional shortcuts open history, the workflow palette, or the last result. Without Ctrl, Alt, or Shift, a shortcut can use F1 to F24, Insert, Pause, or a media, volume, browser, or launch key, which helps with push-to-talk on laptops whose F-keys need Fn. From TypeWhisper 1.3, the middle, back, and forward mouse buttons work as shortcuts too, alone or with modifiers: while you record a shortcut under Settings > Shortcuts, click the field with that mouse button." },
        { title: "Ordered language hints", description: "Restrict automatic detection to several languages and order the hints by expected priority." },
        { title: "Recording overlays", description: "See recording state, duration, the active workflow, and live partial results when the engine supports them." },
        { title: "History", description: "Search previous transcriptions, copy text again, and review the engine, model, and duration. From TypeWhisper 1.3, the Details of an entry also show Transcription Time, the LLM a workflow used with its provider and model, and LLM Time. Older entries and entries from other devices do not have these values." },
      ];

  const writingFeatures: DocsItem[] = isDe
    ? [
        { title: "Wörterbuch", description: "Gib Fachbegriffe als Hinweise an unterstützte Engines weiter und korrigiere wiederkehrende Erkennungsfehler." },
        { title: "Snippets", description: "Ersetze gesprochene oder geschriebene Kürzel durch vorbereiteten Text und dynamische Platzhalter." },
        { title: "Aus Korrekturen lernen · Premium", description: "Lass eindeutige manuelle Korrekturen nach dem Einfügen als neue Wörterbuchkorrekturen lernen. Bis Windows 1.0.9 heißt die Funktion in der App „Automatisches Korrekturlernen“. Ab TypeWhisper 1.3 beobachtet sie ein Feld nach einem Diktat höchstens 30 Sekunden und lernt auch in Chatfeldern, die Enter absendet und leert." },
        { title: "Wörterbuch & Snippets synchronisieren · Premium", description: "Halte Wörterbuch und Snippets über einen gemeinsamen Cloud-Ordner auf deinen Geräten synchron, zum Beispiel in iCloud Drive, OneDrive oder Dropbox. Bis Windows 1.0.9 heißt die Funktion in der App „Cloud Folder Sync“. Ab TypeWhisper 1.3 kommen empfangene Korrekturen mit regulärem Ausdruck oder Zeilenumbruch und Snippets mit {clipboard} oder Zeilenumbruch ausgeschaltet an, bis du sie unter Wörterbuch oder Snippets einschaltest. Einträge, die du mit demselben Inhalt schon verwendest, bleiben eingeschaltet." },
      ]
    : [
        { title: "Dictionary", description: "Pass specialist terms to supported engines as hints and correct recurring recognition mistakes." },
        { title: "Snippets", description: "Expand spoken or typed triggers into prepared text and dynamic placeholders." },
        { title: "Learn from Corrections · Premium", description: "Turn clear manual edits made after insertion into new dictionary corrections. Up to Windows 1.0.9, the app calls this feature \"Automatic correction learning\". From TypeWhisper 1.3, it watches a field for at most 30 seconds after a dictation and also learns in chat fields that Enter sends and empties." },
        { title: "Sync Dictionary & Snippets · Premium", description: "Keep dictionary entries and snippets in sync across your devices through a shared cloud folder, for example in iCloud Drive, OneDrive, or Dropbox. Up to Windows 1.0.9, the app calls this feature \"Cloud Folder Sync\". From TypeWhisper 1.3, received corrections that use a regular expression or a line break, and snippets with {clipboard} or a line break, arrive turned off until you turn them on in Dictionary or Snippets. Entries you already use with the same content stay on." },
      ];

  return (
    <>
      <DocsSection
        id="dictation-and-hotkeys"
        title={isDe ? "Diktieren und Tastenkürzel" : "Dictation and hotkeys"}
      >
        <DocsTerms items={dailyFeatures} />
        <DocsFigure
          kind="framed"
          src={screenshotPath(locale, "/screenshots/windows/dictation.png")}
          alt={isDe ? "Diktateinstellungen von TypeWhisper für Windows" : "TypeWhisper dictation settings for Windows"}
          loading="eager"
        />
        <DocsFigure
          kind="framed"
          src={screenshotPath(locale, "/screenshots/windows/shortcuts.png")}
          alt={isDe ? "Tastenkürzel von TypeWhisper für Windows" : "TypeWhisper hotkeys for Windows"}
        />
      </DocsSection>

      <DocsSection
        id="ask-history"
        title={isDe ? "Fragen zum Verlauf · Premium" : "Ask History · Premium"}
      >
        <p>
          {isDe
            ? "Ab TypeWhisper 1.3 beantwortet „Fragen zum Verlauf“ Fragen zu allem, was du diktiert und aufgenommen hast, und jede Antwort nennt ihre Quellen. Die Funktion braucht eine kommerzielle Lizenz oder ein Premium-Konto. Öffne „Fragen zum Verlauf …“ über das Tray-Menü oder lege unter Einstellungen > Tastenkürzel Kürzel für „Kurzbefehl für Fragen zum Verlauf“ und „Fragen zum Verlauf per Sprache“ fest. Im Fenster nimmt die Mikrofon-Schaltfläche oder Strg+M eine gesprochene Frage auf."
            : "From TypeWhisper 1.3, Ask History answers questions about everything you dictated and recorded, and every answer names its sources. It needs a commercial license or a Premium account. Open Ask History… from the tray menu, or assign shortcuts to Ask History shortcut and Ask History by voice under Settings > Shortcuts. In the panel, the microphone button or Ctrl+M takes a spoken question."}
        </p>
        <p>
          {isDe
            ? "Im Verlauf fragt „Fragen zu dieser Aufnahme“ nur zu einem Eintrag und „Fragen zu diesen Aufnahmen“ zu bis zu 50 ausgewählten Einträgen. Gespräche werden gespeichert und stehen in der Seitenleiste des Verlaufs unter „Fragen zum Verlauf“. Dort setzt du sie fort, beginnst ein neues oder löschst sie."
            : "In History, Ask About This Recording asks about a single entry, and Ask About These Recordings about up to 50 selected entries. Conversations are saved and listed under Ask History in the History sidebar, where you continue them, start a new one, or delete them."}
        </p>
        <p>
          {isDe
            ? "Die Antworten schreibt das Standard-LLM deiner Workflows. Mit einem Modell auf diesem PC bleibt dein Verlauf auf ihm; die Einstellungen empfehlen das Plugin Local LLM mit Gemma 4 E4B (etwa 5 GB, braucht einen schnellen PC) oder auf langsameren PCs Gemma 4 E2B (etwa 3 GB). Bevor „Fragen zum Verlauf“ zum ersten Mal Auszüge an einen Cloud-Anbieter sendet, fragt es nach. Gesendet werden dann deine Frage, die früheren Fragen und Antworten des Gesprächs und die passenden Stellen aus dem Verlauf, aber kein Audio. Ohne Sprachmodell zeigt „Fragen zum Verlauf“ die Stellen, die zu deiner Frage passen."
            : "Answers are written by the default LLM of your workflows. With a model on this PC, your History stays on it; the settings recommend the Local LLM plugin with Gemma 4 E4B (about 5 GB, needs a fast PC), or Gemma 4 E2B (about 3 GB) on slower PCs. Before Ask History sends excerpts to a cloud provider for the first time, it asks. It then sends your question, the earlier questions and answers of the conversation, and the matching passages from your History, but no audio. Without a language model, Ask History shows the passages that match your question."}
        </p>
        <p>
          {isDe
            ? "„Fragen zum Verlauf“ legt in deinem Profilordner einen Suchindex deines Verlaufs an und aktualisiert ihn, wenn du das Fenster öffnest. Die Einstellungen stehen auf der Premium-Seite unter „Fragen zum Verlauf“. Schaltest du dort „Fragen zu deinem Verlauf stellen“ aus, löscht TypeWhisper den Index und die gespeicherten Gespräche. Organisationen schalten die Funktion mit der Richtlinie "
            : "Ask History keeps a search index of your History in your profile folder and brings it up to date when you open the panel. Its settings are on the Premium page under Ask History. Turning off Ask questions about your History there deletes the index and the saved conversations. Organizations turn the feature off with the "}
          <a href={localePath(locale, "/docs/windows/managed-settings#reference-data")}>
            <code>AllowHistoryAsk</code>
          </a>
          {isDe ? " ab." : " policy."}
        </p>
      </DocsSection>

      <DocsSection
        id="world-of-warcraft"
        title={isDe ? "Spielchat und World of Warcraft" : "Game chat and World of Warcraft"}
      >
        <p>
          {isDe
            ? "Ab TypeWhisper 1.3 diktierst du mit dem Plugin Games in den Chat von Spielen. Installiere es unter Einstellungen > Plugins entdecken; danach steht es als Games in der Seitenleiste der Einstellungen. Seine Seite listet links die Spiele: World of Warcraft ist dabei, weitere fügst du mit + hinzu. TypeWhisper 1.2.2 hat nur World of Warcraft unterstützt, mit dem Schalter „In den World-of-Warcraft-Chat diktieren“ unter Einstellungen > Erweitert. Hast du ihn genutzt, installiere nach dem Update das Plugin Games: Sein World-of-Warcraft-Eintrag ist danach eingeschaltet, einen selbst gewählten Spielordner wählst du erneut, und das Add-on im Spiel bleibt installiert. Bis dahin behandelt TypeWhisper das Spiel wie jede andere App."
            : "From TypeWhisper 1.3, the Games plugin dictates into game chats. Install it under Settings > Discover plugins; it then appears as Games in the Settings sidebar. Its page lists the games on the left: World of Warcraft comes with the plugin, and you add others with +. TypeWhisper 1.2.2 supported World of Warcraft only, with the Dictate into the World of Warcraft chat switch under Settings > Advanced. If you used it, install the Games plugin after the update: its World of Warcraft entry is then on, you choose a game folder again if you had set one, and the add-on in the game stays installed. Until then, TypeWhisper treats the game like any other app."}
        </p>
        <p>
          {isDe
            ? "Für World of Warcraft wählst du auf der Seite des Plugins „Add-on installieren“. Das Plugin findet das Spiel über Battle.net und installiert das TypeWhisper-Add-on in jede Version auf dem PC: Retail, Classic und Forever. Findet es das Spiel nicht, wählst du unter „World-of-Warcraft-Ordner“ den Spielordner selbst aus."
            : "For World of Warcraft, select Install add-on on the plugin's page. The plugin finds the game through Battle.net and installs the TypeWhisper add-on into every version on the PC: Retail, Classic, and Forever. If it does not find the game, choose the game folder yourself under World of Warcraft folder."}
        </p>
        <p>
          {isDe
            ? "Ist das Spiel im Vordergrund, öffnet dein Diktat-Tastenkürzel den Chat, fügt den Text ein und sendet ihn. Ein bereits offener Chat bleibt mit seinem Text offen. Langer Text geht als mehrere Nachrichten mit höchstens 255 Bytes hinaus, und eine Nachricht beginnt nie mit einem Schrägstrich, sodass ein Diktat keinen Spielbefehl ausführen kann. Im Spiel zeigt das Add-on dein Diktat als Zauberbalken: eine Wellenform, während du sprichst, und einen Balken, der sich füllt, während TypeWhisper transkribiert."
            : "While the game is in front, your dictation shortcut opens the chat, inserts the text, and sends it. A chat that is already open stays open with its text. Long text goes out as several messages of up to 255 bytes, and a message never starts with a slash, so a dictation cannot run a game command. In the game, the add-on shows your dictation as a cast bar: a waveform while you speak, and a bar that fills while TypeWhisper transcribes."}
        </p>
        <p>
          {isDe
            ? "Senden, den Zauberbalken und eine optionale Übersetzung deiner Nachrichten stellst du im Spiel auf der Seite des Add-ons ein: Gib /tw ein. Die Übersetzung nutzt das Standard-LLM deiner Workflows. TypeWhisper liest diese Einstellungen, wenn du /reload eingibst oder dich abmeldest. Um auf ein Flüstern zu antworten, drück die Antworttaste des Spiels und diktiere dann."
            : "Sending, the cast bar, and an optional translation of your messages are set on the add-on's page in the game: type /tw. Translation uses the default LLM of your workflows. TypeWhisper reads these settings when you type /reload or log out. To answer a whisper, press the game's reply key, then dictate."}
        </p>
        <p>
          {isDe
            ? "Für ein anderes Spiel wählst du +, startest das Spiel und stellst ein: „Programmname“, „Chat öffnen mit“ (die Taste, mit der das Spiel seinen Chat öffnet), „Mit Enter senden“, „Längste Nachricht“ und „Meine Nachrichten übersetzen in“. Ohne Add-on erkennt TypeWhisper nicht, ob der Chat offen ist, und die Taste würde einen offenen Chat schließen. Starte das Diktat dort also mit geschlossenem Chat. Jedes Spiel lässt sich ausschalten, ohne es zu entfernen; TypeWhisper fügt dann wie in jede andere App ein."
            : "For another game, select +, start the game, and set Program name, Open the chat with (the key the game opens its chat with), Send with Enter, Longest message, and Translate my messages into. Without an add-on, TypeWhisper cannot tell whether the chat is open, and the key would close an open chat, so start dictating there with the chat closed. Each game can be turned off without removing it; TypeWhisper then pastes into it as into any other app."}
        </p>
        <p>
          {isDe ? "Alle Einstellungen beschreibt die Add-on-Seite " : "For all settings, see the add-on page "}
          <a href={localePath(locale, "/addons/games")}>Games</a>.
        </p>
      </DocsSection>

      <DocsSection
        id="statistics"
        title={isDe ? "Statistiken" : "Statistics"}
      >
        <p>
          {isDe
            ? "Die Statistiken fassen deine gespeicherten Diktate zusammen: Tage mit Einträgen, gespeicherte Einträge, erfasste Apps und Modelle, Wörter und aufgenommene Minuten. Ein Diagramm zeigt die Aktivität pro Tag, darunter stehen die meistgenutzten Apps und Modelle."
            : "Statistics summarize your saved dictations: days with entries, saved entries, recorded apps and models, words, and recorded minutes. A chart shows activity per day, followed by the apps and models you use most."}
        </p>
        <p>
          {isDe
            ? "Wähle eine Woche, einen Monat, den gesamten Verlauf oder einen eigenen Zeitraum. Die Zahlen entstehen lokal aus deinem Verlauf; gelöschte oder nach der Aufbewahrungsfrist entfernte Einträge zählen nicht mehr mit."
            : "Choose a week, a month, all history, or a custom range. The numbers are computed locally from your history, so deleted entries and entries removed by history retention no longer count."}
        </p>
        <DocsFigure
          kind="framed"
          src={screenshotPath(locale, "/screenshots/windows/statistics.png")}
          alt={isDe ? "Statistiken mit Aktivität, Top-Apps und Modellen in TypeWhisper für Windows" : "TypeWhisper statistics for Windows with activity, top apps, and models"}
        />
      </DocsSection>

      <DocsSection
        id="dictionary-and-snippets"
        title={isDe ? "Wörterbuch und Snippets" : "Dictionary and snippets"}
      >
        <DocsTerms items={writingFeatures} />
        <DocsFigure
          kind="framed"
          src={screenshotPath(locale, "/screenshots/windows/dictionary.png")}
          alt={isDe ? "Wörterbuch mit Begriffen und Korrekturen in TypeWhisper" : "TypeWhisper dictionary with terms and corrections"}
        />
      </DocsSection>

      <DocsSection
        id="files-and-recorder"
        title={isDe ? "Dateien und Recorder" : "Files and recorder"}
      >
        <p>
          {isDe
            ? "Die Datei-Transkription verarbeitet Audio- und Videodateien als Queue. Ab TypeWhisper 1.3 zeigt sie mit Premium auch, wer was gesagt hat. Der Recorder nimmt Mikrofon und Systemaudio für längere Sitzungen auf und kann das Ergebnis anschließend transkribieren. Während einer Aufnahme wird das Tray-Symbol ab TypeWhisper 1.3 zu einem roten Aufnahmeknopf, und sein Tooltip nennt die Quellen."
            : "File transcription processes audio and video files as a queue. From TypeWhisper 1.3, it also shows who said what with Premium. The recorder captures microphone and system audio for longer sessions and can transcribe the result afterward. From TypeWhisper 1.3, the tray icon turns into a red record button while a recording runs, and its tooltip names the sources."}
        </p>
        <a href={localePath(locale, "/docs/windows/file-transcription")} className="site-link">
          {isDe ? "Datei-Transkription im Detail" : "File transcription in detail"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
        <DocsFigure
          kind="framed"
          src={screenshotPath(locale, "/screenshots/windows/recorder.png")}
          alt={isDe ? "Recorder für Mikrofon und Systemaudio in TypeWhisper" : "TypeWhisper recorder for microphone and system audio"}
        />
      </DocsSection>

      <DocsSection
        id="models-and-acceleration"
        title={isDe ? "Modelle und Beschleunigung" : "Models and acceleration"}
      >
        <p>
          {isDe
            ? "Transkriptions-Engines und Modelle werden als Erweiterungen installiert. Lokale Engines arbeiten offline; Cloud-Engines senden Audio an den gewählten Anbieter. Unterstützte lokale Modelle können automatisch, auf der CPU oder je nach Modell mit NVIDIA CUDA, Vulkan beziehungsweise AMD ROCm geladen werden. Eine Änderung der Beschleunigung kann einen Neustart erfordern."
            : "Transcription engines and models are installed as extensions. Local engines work offline; cloud engines send audio to the selected provider. Supported local models can load automatically, on the CPU, or, depending on the model, with NVIDIA CUDA, Vulkan, or AMD ROCm. Changing acceleration can require a restart."}
        </p>
        <p>
          {isDe
            ? "Welche Modelle, Provider und Aktionen aktuell verfügbar sind, ändert sich unabhängig von der App-Version."
            : "The currently available models, providers, and actions can change independently of the app version."}
        </p>
      </DocsSection>

      <DocsSection
        id="integrations-and-workflows"
        title={isDe ? "Plugins und Workflows" : "Plugins and workflows"}
      >
        <p>
          {isDe
            ? "Unter Einstellungen > Plugins entdecken ergänzt du lokale und Cloud-Engines, KI-Anbieter, Action-Plugins, Speicher und Hilfsfunktionen. Jedes installierte Plugin erhält eine eigene Seite in der Seitenleiste der Einstellungen, die sich direkt nach der Installation öffnet. Die Seite zeigt Status und Einstellungen des Plugins, etwa den API-Schlüssel oder die Modelle. Dort kannst du das Plugin deaktivieren oder deinstallieren und es aktualisieren, sobald eine neue Version bereitsteht. Beim Deinstallieren bleiben API-Schlüssel, Einstellungen und heruntergeladene Modelle erhalten. Jedes heruntergeladene lokale Modell hat in seiner Zeile die Schaltfläche „Entfernen“, ab TypeWhisper 1.3 auch das ausgewählte: TypeWhisper entlädt es dann zuerst und fragt vorher nach, weil das Plugin danach ohne nutzbares Modell ist, bis du ein anderes wählst oder herunterlädst."
            : "Under Settings > Discover plugins, you add local and cloud engines, AI providers, action plugins, memory, and utilities. Every installed plugin gets its own page in the Settings sidebar, which opens right after the installation. The page shows the plugin's status and settings, such as the API key or models. There you can disable or uninstall the plugin, and update it when a new version is available. Uninstalling keeps the API key, preferences, and downloaded models. Every downloaded local model has a Remove button in its row, from TypeWhisper 1.3 also the selected one: TypeWhisper then unloads it first and asks before it does, because the plugin has no usable model afterward until you choose or download another one."}
        </p>
        <p>
          {isDe
            ? "Plugins werden getrennt von der App aktualisiert. Standardmäßig prüft TypeWhisper einmal täglich, lädt neue Versionen im Hintergrund herunter und verwendet sie nach dem nächsten Neustart. Abschalten kannst du das unter Einstellungen > Konto & Info > Plugins automatisch aktualisieren. TypeWhisper 1.3 liest einen neuen Plugin-Katalog: Plugin-Versionen, die seit 1.3 erscheinen, setzen TypeWhisper 1.3 voraus, und TypeWhisper 1.2 behält die Versionen, die es hat."
            : "Plugins update separately from the app. By default, TypeWhisper checks once a day, downloads new versions in the background, and uses them after the next restart. You can turn this off under Settings > Account & about > Update plugins automatically. TypeWhisper 1.3 reads a new plugin catalog: plugin versions released since 1.3 require TypeWhisper 1.3, and TypeWhisper 1.2 keeps the versions it has."}
        </p>
        <p>
          {isDe
            ? "Workflows verbinden diese Bausteine mit Apps, Websites, Tastenkürzeln oder einem globalen Fallback."
            : "Workflows connect these building blocks to apps, websites, hotkeys, or a global fallback."}
        </p>
        <p className="docs-links">
          <a href={localePath(locale, "/addons")} className="site-link">
            {isDe ? "Aktueller Add-on-Katalog" : "Current add-on catalog"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a href={localePath(locale, "/docs/windows/workflows")} className="site-link">
            {isDe ? "Workflows einrichten" : "Configure workflows"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </p>
        <DocsFigure
          kind="framed"
          src={screenshotPath(locale, "/screenshots/windows/integrations-marketplace.png")}
          alt={isDe ? "Plugins entdecken in den TypeWhisper-Einstellungen unter Windows" : "Discover plugins in the TypeWhisper settings on Windows"}
        />
        <DocsFigure
          kind="framed"
          src={screenshotPath(locale, "/screenshots/windows/integrations-installed.png")}
          alt={isDe ? "Plugin-Seite von NVIDIA Parakeet mit lokalen Modellen in TypeWhisper für Windows" : "NVIDIA Parakeet plugin page with local models in TypeWhisper for Windows"}
        />
      </DocsSection>
    </>
  );
}
