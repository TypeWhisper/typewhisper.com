import { ArrowRight } from "lucide-react";
import { DocsCode, DocsSection } from "@/components/docs/prose";
import { localePath, type Locale } from "@/i18n/index";

export function windowsTroubleshootingHead(locale: Locale) {
  return locale === "de"
    ? {
        heading: "Fehlerbehebung",
        lede: "Löse typische Installations-, Aufnahme-, Einfüge- und API-Probleme unter Windows.",
      }
    : {
        heading: "Troubleshooting",
        lede: "Resolve common installation, recording, insertion, and API problems on Windows.",
      };
}

export default function DocsWindowsTroubleshooting({
  locale = "en",
}: {
  locale?: Locale;
}) {
  const isDe = locale === "de";

  return (
    <>
      <DocsSection
        id="smartscreen"
        title={
          isDe
            ? "SmartScreen blockiert den Installer"
            : "SmartScreen blocks the installer"
        }
      >
        <p>
          {isDe
            ? "Nutze nach Möglichkeit den Microsoft Store. Beim direkten GitHub-Installer ist die Warnung „Unbekannter Herausgeber“ bekannt. Lade die Datei nur aus dem offiziellen TypeWhisper-Release und vergleiche vor dem Start ihre SHA-256-Prüfsumme mit der veröffentlichten Prüfsumme."
            : "Prefer the Microsoft Store. The direct GitHub installer is known to show an Unknown publisher warning. Download it only from the official TypeWhisper release and compare its SHA-256 hash with the published hash before running it."}
        </p>
        <DocsCode
          locale={locale}
          lang="powershell"
          code={
            "Get-FileHash .\\TypeWhisper-win-x64-Setup.exe -Algorithm SHA256"
          }
        />
        <a
          href={localePath(locale, "/docs/windows/installation")}
          className="site-link"
        >
          {isDe ? "Sichere Installationswege" : "Safe installation options"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </DocsSection>

      <DocsSection
        id="microphone"
        title={
          isDe
            ? "Kein oder falsches Mikrofon"
            : "No microphone or wrong microphone"
        }
      >
        <ol>
          <li>
            {isDe
              ? "Prüfe Windows-Einstellungen > Datenschutz & Sicherheit > Mikrofon und erlaube Desktop-Apps den Zugriff."
              : "Open Windows Settings > Privacy & security > Microphone and allow desktop apps to access it."}
          </li>
          <li>
            {isDe
              ? "Wähle unter TypeWhisper > Einstellungen > Diktat das gewünschte Gerät oder „Standard“."
              : "Choose the input under TypeWhisper > Settings > Dictation, or select Default."}
          </li>
          <li>
            {isDe
              ? "Ordne bei wechselnden Headsets die Mikrofon-Prioritätsliste; TypeWhisper nimmt das erste verfügbare Gerät."
              : "For changing headsets, order the microphone priority list; TypeWhisper uses the first available device."}
          </li>
          <li>
            {isDe
              ? "Öffne das Onboarding über das Dashboard erneut und prüfe den Pegel in Schritt 2."
              : "Re-run onboarding from the dashboard and check the input level in step 2."}
          </li>
        </ol>
      </DocsSection>

      <DocsSection
        id="hotkey"
        title={isDe ? "Tastenkürzel reagiert nicht" : "Hotkey does not respond"}
      >
        <ol>
          <li>
            {isDe
              ? "Öffne Einstellungen > Tastenkürzel und zeichne die Kombination erneut auf."
              : "Open Settings > Shortcuts and record the combination again."}
          </li>
          <li>
            {isDe
              ? "Wähle eine Kombination, die weder Windows noch eine andere App global registriert."
              : "Choose a combination that Windows or another app has not registered globally."}
          </li>
          <li>
            {isDe
              ? "Ohne Ctrl, Alt oder Shift funktionieren nur F1 bis F24, Insert, Pause sowie Medien-, Lautstärke-, Browser- und Starttasten. Buchstaben, Ziffern, Navigations- und Bearbeitungstasten sowie Feststelltasten brauchen eine Zusatztaste; die Meldung beim Aufzeichnen nennt die Tasten, die allein funktionieren."
              : "Without Ctrl, Alt, or Shift, only F1 to F24, Insert, Pause, and the media, volume, browser, and launch keys work. Letters, digits, navigation and editing keys, and lock keys need a modifier; the message shown while recording lists the keys that work alone."}
          </li>
          <li>
            {isDe
              ? "Prüfe auch workflow-spezifische Tastenkürzel. TypeWhisper verhindert Konflikte innerhalb der App, aber nicht mit fremden Programmen."
              : "Check workflow-specific hotkeys as well. TypeWhisper prevents conflicts inside the app, but not with other programs."}
          </li>
          <li>
            {isDe
              ? "Reagierten bis TypeWhisper 1.2.2 nach einer Weile alle Tastenkürzel nicht mehr, bis du eines neu aufgezeichnet hast, aktualisiere auf 1.3. Eine Taste, deren Loslassen eine andere App verschluckt hat, blockiert die Tastenkürzel dort nicht mehr."
              : "If all shortcuts stopped responding after a while in TypeWhisper 1.2.2 or earlier until you recorded one again, update to 1.3. A key whose release another app swallowed no longer blocks the shortcuts there."}
          </li>
          <li>
            {isDe
              ? "Beende die konkurrierende App oder ändere eines der beiden Kürzel, dann starte TypeWhisper neu."
              : "Quit the conflicting app or change one of the shortcuts, then restart TypeWhisper."}
          </li>
        </ol>
      </DocsSection>

      <DocsSection
        id="text-not-inserted"
        title={isDe ? "Text wird nicht eingefügt" : "Text is not inserted"}
      >
        <p>
          {isDe
            ? "TypeWhisper kopiert das fertige Ergebnis zuerst in die Zwischenablage und sendet für automatisches Einfügen Ctrl+V. Manche erhöht gestarteten, geschützten oder ungewöhnlichen Textfelder blockieren simulierte Eingaben."
            : "TypeWhisper first copies the final result to the clipboard and sends Ctrl+V for automatic insertion. Some elevated, protected, or unusual text fields block simulated input."}
        </p>
        <ol>
          <li>
            {isDe
              ? "Drücke direkt nach dem Diktat selbst Ctrl+V. Wenn das Einfügen blockiert wurde oder fehlgeschlagen ist, liegt der Text noch in der Zwischenablage."
              : "Press Ctrl+V yourself immediately after dictation. When the paste was blocked or failed, the text is still on the clipboard."}
          </li>
          <li>
            {isDe
              ? "Prüfe Einstellungen > Diktat > Nach der Aufnahme. „Direkt einfügen“ fügt den Text ein. „Zuerst prüfen“ zeigt ihn in einem Fenster, und „In die Zwischenablage kopieren“ (ab 1.3) kopiert ihn nur."
              : "Check Settings > Dictation > After recording. Insert directly inserts the text. Review first shows it in a window, and Copy to clipboard (from 1.3) only copies it."}
          </li>
          <li>
            {isDe
              ? "Ab TypeWhisper 1.3 stellt „Zwischenablage-Inhalt beibehalten“ nach dem Einfügen deine vorherige Zwischenablage wieder her. Hatte beim Einfügen kein Textfeld den Fokus, ist der Text dann nicht mehr in der Zwischenablage. Schalte die Option unter Einstellungen > Diktat aus, damit der diktierte Text nach jedem Einfügen in der Zwischenablage bleibt, oder hole ihn aus dem Verlauf."
              : "From TypeWhisper 1.3, Preserve clipboard content restores your previous clipboard after the paste. If no text field had focus during the paste, the text is then no longer on the clipboard. Turn the option off under Settings > Dictation to keep the dictated text on the clipboard after every insertion, or get it from History."}
          </li>
          <li>
            {isDe
              ? "Teste ein normales Textfeld wie Editor. Funktioniert es dort, liegt die Grenze am Zielprogramm."
              : "Test a regular field such as Notepad. If it works there, the limitation is in the target app."}
          </li>
          <li>
            {isDe
              ? "In Apps, die mit Flutter gebaut sind, kam vor TypeWhisper 1.2.2 statt des Textes nur ein „v“ an. Aktualisiere TypeWhisper, dann funktioniert das Einfügen dort."
              : "In apps built with Flutter, versions before TypeWhisper 1.2.2 inserted a plain \"v\" instead of the text. Update TypeWhisper, and pasting works there."}
          </li>
          <li>
            {isDe
              ? "Starte TypeWhisper nicht mit niedrigeren Rechten als das Zielprogramm; Windows blockiert Eingaben über diese Berechtigungsgrenze."
              : "Do not run TypeWhisper with lower privileges than the target app; Windows blocks input across that privilege boundary."}
          </li>
        </ol>
      </DocsSection>

      <DocsSection
        id="model-not-ready"
        title={
          isDe
            ? "Modell oder Erweiterung ist nicht bereit"
            : "Model or extension is not ready"
        }
      >
        <ol>
          <li>
            {isDe
              ? "Öffne Einstellungen > Diktat und prüfe, ob Engine und Modell installiert und ausgewählt sind."
              : "Open Settings > Dictation and verify that the engine and model are installed and selected."}
          </li>
          <li>
            {isDe
              ? "Öffne die Seite des Add-ons in der Seitenleiste der Einstellungen und prüfe seinen Status, etwa „Bereit“, „Einrichtung erforderlich“ oder „Aktion erforderlich“, und seine Konfiguration. Ist ein Update verfügbar, zeigt die Seite „Aktualisieren“."
              : "Open the add-on's page in the Settings sidebar and check its status, such as Ready, Setup required, or Needs attention, and its configuration. If an update is available, the page shows Update."}
          </li>
          <li>
            {isDe
              ? "Starte TypeWhisper neu, wenn ein Add-on „Neustart erforderlich“ anzeigt oder du die lokale Modellbeschleunigung geändert hast."
              : "Restart TypeWhisper when an add-on shows Restart required or after changing local model acceleration."}
          </li>
          <li>
            {isDe
              ? "Wenn Auto-Beschleunigung fehlschlägt, teste CPU. Nutze CUDA, Vulkan oder ROCm nur mit passender Hardware und Laufzeit."
              : "If automatic acceleration fails, try CPU. Use CUDA, Vulkan, or ROCm only with matching hardware and runtime support."}
          </li>
          <li>
            {isDe
              ? "Meldet ein lokales Plugin ab TypeWhisper 1.3 „Windows hat eine Datei blockiert, die dieses Plugin benötigt.“, blockiert die Intelligente App-Steuerung oder eine App-Control-Richtlinie die nicht signierte Laufzeit des Plugins. Eine Neuinstallation hilft dann nicht. Nutze einen Cloud-Anbieter, oder lass das Plugin auf einem verwalteten PC von deiner IT zulassen."
              : "If a local plugin in TypeWhisper 1.3 or later reports “Windows blocked a file this plugin needs.”, Smart App Control or an App Control policy blocks the plugin's unsigned runtime. Reinstalling does not help then. Use a cloud provider, or on a managed PC ask your IT department to allow the plugin."}
          </li>
        </ol>
      </DocsSection>

      <DocsSection
        id="api-or-cli"
        title={
          isDe
            ? "API oder CLI erreicht TypeWhisper nicht"
            : "API or CLI cannot reach TypeWhisper"
        }
      >
        <ol>
          <li>
            {isDe
              ? "Prüfe Einstellungen > Erweitert > API-Server: „HTTP-API aktivieren“ ist eingeschaltet, der Status lautet „Lauscht auf http://127.0.0.1:<Port>“, und der Port passt zu deinem Client."
              : "Check Settings > Advanced > API server: Enable HTTP API is on, the status reads Listening on http://127.0.0.1:<port>, and the port matches your client."}
          </li>
          <li>
            {isDe
              ? "Teste curl.exe http://localhost:8978/v1/status oder den tatsächlich angezeigten Port."
              : "Test curl.exe http://localhost:8978/v1/status, or use the displayed port."}
          </li>
          <li>
            {isDe
              ? "Lösche Discovery-Dateien nicht während die App läuft. Starte TypeWhisper neu, wenn Port oder Token nicht zum Client passen."
              : "Do not delete discovery files while the app is running. Restart TypeWhisper if the port or token does not match the client."}
          </li>
          <li>
            {isDe
              ? "Wenn „API-Token verlangen“ aktiv ist, bleibt /v1/status frei; alle anderen API-Routen brauchen Authorization: Bearer oder X-TypeWhisper-API-Token. Ab TypeWhisper 1.3 ist die Option standardmäßig eingeschaltet. Ein Skript, das ohne Token 401 erhält, braucht das Token aus „API-Token kopieren“ oder aus api-discovery.json."
              : "With Require API token enabled, /v1/status stays public; every other API route needs Authorization: Bearer or X-TypeWhisper-API-Token. From TypeWhisper 1.3, the option is on by default. A script that gets 401 without a token needs the token from Copy API token or from api-discovery.json."}
          </li>
          <li>
            {isDe
              ? "Ab TypeWhisper 1.3 beantwortet die API Anfragen aus einer Webseite mit 403, auch mit Token. Rufe die API aus einem Skript, der CLI oder einer Erweiterung auf, nicht per fetch aus einer Seite im Browser."
              : "From TypeWhisper 1.3, the API answers requests from a web page with 403, even with a token. Call the API from a script, the CLI, or an extension, not with fetch from a page in the browser."}
          </li>
          <li>
            {isDe
              ? "Meldet die CLI „TypeWhisper is not running or API server is disabled.“, läuft TypeWhisper nicht, die HTTP-API ist aus, oder die CLI liest ein anderes Profil. Ab TypeWhisper 1.3 versucht die CLI Port 8978 dann nicht mehr von selbst. Starte die App, schalte die API ein, oder gib das Profil mit --profile an."
              : "If the CLI reports “TypeWhisper is not running or API server is disabled.”, TypeWhisper is not running, the HTTP API is off, or the CLI reads another profile. From TypeWhisper 1.3, the CLI no longer tries port 8978 by itself in that case. Start the app, turn the API on, or pass the profile with --profile."}
          </li>
        </ol>
        <a href={localePath(locale, "/docs/windows/api")} className="site-link">
          {isDe ? "API-Setup und Discovery" : "API setup and discovery"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </DocsSection>

      <DocsSection
        id="managed-settings"
        title={
          isDe
            ? "Einstellung ist von der Organisation gesperrt"
            : "A setting is locked by your organization"
        }
      >
        <p>
          {isDe
            ? "Deine IT hat die Einstellung über eine Richtlinie festgelegt. Einstellungen > Erweitert > Verwaltete Einstellungen zeigt die auf diesem Gerät wirksamen Werte und mögliche Probleme in der Richtlinie. Den Wert ändert nur deine IT; in TypeWhisper lässt er sich nicht überschreiben."
            : "Your IT department set it through a policy. Settings > Advanced > Managed settings shows the values in effect on this device and any policy problems. Only your IT department can change the value; you can't change it in TypeWhisper."}
        </p>
        <a
          href={localePath(locale, "/docs/windows/managed-settings")}
          className="site-link"
        >
          {isDe ? "Verwaltete Einstellungen für Administratoren" : "Managed settings for administrators"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </DocsSection>

      <DocsSection
        id="diagnostics"
        title={isDe ? "Diagnose exportieren" : "Export diagnostics"}
      >
        <p>
          {isDe
            ? "Öffne Einstellungen > Erweitert > Support-Diagnose und klicke beim Supportbericht auf „Diagnose exportieren…“. Der Bericht enthält App- und Systemdetails, Mikrofonnamen und -zugriff, Modelle, Plugins, Workflow-Metadaten, Einstellungen und ein gespeichertes Diagnoseprotokoll, falls vorhanden. API-Schlüssel, Audio, Transkripte, Prompt-Inhalte und Dateipfade sind nicht enthalten, und nichts wird automatisch gesendet. Mikrofonnamen können Personennamen enthalten; lies den Bericht vor dem Teilen durch und sende ihn nur an einen vertrauenswürdigen Support-Kanal."
            : "Open Settings > Advanced > Support diagnostics and click Export diagnostics… next to Support report. The report includes app and system details, microphone names and access, models, plugins, workflow metadata, settings, and any retained diagnostic log. It excludes API keys, audio, transcripts, prompt contents, and file paths, and nothing is sent automatically. Microphone names may contain personal names; review the report before sharing and send it only through a trusted support channel."}
        </p>
      </DocsSection>
    </>
  );
}
