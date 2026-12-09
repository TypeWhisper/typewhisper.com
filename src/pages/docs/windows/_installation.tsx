import { ArrowRight } from "lucide-react";
import {
  DocsCallout,
  DocsCode,
  DocsFigure,
  DocsSection,
  DocsSteps,
  DocsSubheading,
} from "@/components/docs/prose";
import { localePath, screenshotPath, t, type Locale } from "@/i18n/index";
import {
  getWindowsStoreUrl,
  windowsLatestAssetUrl,
  windowsReleaseUrl,
  windowsSetupUrl,
} from "@/lib/platform-download";

const portableZip = "TypeWhisper-win-x64-Portable.zip";
const portableLayout = [
  "TypeWhisper/",
  "├── TypeWhisper.exe",
  "├── Update.exe",
  "├── current/",
  "└── Data/",
].join("\n");

export function windowsInstallationHead(locale: Locale) {
  return {
    heading: "Installation",
    lede:
      locale === "de"
        ? "Installiere TypeWhisper über den Microsoft Store oder mit dem passenden GitHub-Installer und richte die App in vier Schritten ein."
        : "Install TypeWhisper from the Microsoft Store or with the matching GitHub installer, then complete the four-step setup.",
  };
}

export default function DocsWindowsInstallation({
  locale = "en",
}: {
  locale?: Locale;
}) {
  const isDe = locale === "de";
  const windowsStoreUrl = getWindowsStoreUrl(locale);

  const requirements = isDe
    ? [
        "Windows 10 oder Windows 11 (64-Bit)",
        "x64-Prozessor",
        ".NET-11-Laufzeit ab TypeWhisper 1.3 (.NET 10 bei TypeWhisper 1.2). Die Store-Version bringt sie mit, der GitHub-Installer installiert sie, wenn sie fehlt.",
        "Ausreichend freier Speicher für die gewählten lokalen Modelle",
        "Optional: NVIDIA CUDA, Vulkan oder AMD ROCm zur Beschleunigung unterstützter lokaler Modelle",
        "Internetverbindung für Installation, Modell- und Add-on-Downloads sowie Cloud-Engines",
      ]
    : [
        "Windows 10 or Windows 11 (64-bit)",
        "x64 processor",
        ".NET 11 runtime from TypeWhisper 1.3 (.NET 10 for TypeWhisper 1.2). The Store version includes it, and the GitHub installer installs it when it is missing.",
        "Enough free disk space for your selected local models",
        "Optional: NVIDIA CUDA, Vulkan, or AMD ROCm acceleration for supported local models",
        "Internet access for installation, model and add-on downloads, and cloud engines",
      ];

  const onboarding = isDe
    ? [
        ["Modelle und Erweiterungen", "Installiere eine Transkriptions-Engine, wähle ein Modell und entscheide, ob TypeWhisper mit Windows starten soll."],
        ["Mikrofon testen", "Wähle das Aufnahmegerät, erteile bei Bedarf die Windows-Mikrofonberechtigung und prüfe den Pegel."],
        ["Tastenkürzel einrichten", "Lege die globalen Tastenkürzel für Hybrid, Umschalten oder Gedrückthalten fest."],
        ["Ausprobieren", "Starte ein kurzes Testdiktat und prüfe, ob der Text im Zielfeld erscheint."],
      ]
    : [
        ["Models and extensions", "Install a transcription engine, choose a model, and decide whether TypeWhisper starts with Windows."],
        ["Test microphone", "Select the input device, grant Windows microphone permission if needed, and check the input level."],
        ["Configure hotkeys", "Set the global shortcuts for Hybrid, Toggle, or Hold mode."],
        ["Try it out", "Run a short test dictation and confirm that text appears in the target field."],
      ];

  return (
    <>
      <DocsFigure
        kind="framed"
        src={screenshotPath(locale, "/screenshots/windows/dashboard.png")}
        alt={isDe ? "TypeWhisper-Dashboard unter Windows" : "TypeWhisper dashboard on Windows"}
        loading="eager"
      />

      <DocsSection
        id="requirements"
        title={isDe ? "Systemanforderungen" : "System requirements"}
      >
        <ul>
          {requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </DocsSection>

      <DocsSection
        id="install"
        title={isDe ? "1. App installieren" : "1. Install the app"}
      >
        <DocsSubheading id="microsoft-store">
          {isDe ? "Empfohlen: Microsoft Store" : "Recommended: Microsoft Store"}
        </DocsSubheading>
        <p>
          {isDe
            ? "Der Store wählt die richtige Architektur, verwaltet Updates und vermeidet die bekannte SmartScreen-Warnung des direkten Installers."
            : "The Store selects the correct architecture, manages updates, and avoids the known SmartScreen warning shown for the direct installer."}
        </p>
        <a
          href={windowsStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-download-platform="windows"
          data-download-target="windows_store"
          data-tracking-placement="docs"
          className="site-link"
        >
          {isDe ? "TypeWhisper im Microsoft Store öffnen" : "Open TypeWhisper in the Microsoft Store"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>

        <DocsSubheading id="github-installer">
          {isDe ? "Alternative: GitHub-Installer" : "Alternative: GitHub installer"}
        </DocsSubheading>
        <p>
          {isDe
            ? "Wenn der Store nicht verfügbar ist, lade den Installer für deinen PC aus dem neuesten stabilen Release:"
            : "If the Store is unavailable, download the installer for your PC from the latest stable release:"}
        </p>
        <ul>
          <li>
            <a
              href={windowsSetupUrl}
              data-download-platform="windows"
              data-download-target="windows_github_installer"
              data-tracking-placement="docs"
            >
              TypeWhisper-win-x64-Setup.exe
            </a>
          </li>
          <li>
            <a
              href={windowsReleaseUrl}
              data-download-platform="windows"
              data-download-target="windows_github_releases"
              data-tracking-placement="docs"
            >
              {isDe ? "Alle Releases" : "All releases"}
            </a>
          </li>
        </ul>

        <DocsCallout label={t(locale, "docs.callout.important")}>
          <p>
            <strong>SmartScreen:</strong>{" "}
            {isDe
              ? "Beim direkten Installer kann Windows „Unbekannter Herausgeber“ anzeigen. Das ist für diesen Installationsweg bekannt. Fahre nur fort, wenn die Datei direkt aus dem offiziellen TypeWhisper-Release stammt und ihre SHA-256-Prüfsumme mit der beim Release veröffentlichten Prüfsumme übereinstimmt."
              : "Windows may show “Unknown publisher” for the direct installer. This is a known limitation of that installation path. Continue only when the file came directly from the official TypeWhisper release and its SHA-256 hash matches the hash published with that release."}
          </p>
          <DocsCode
            locale={locale}
            lang="powershell"
            code={"Get-FileHash .\\TypeWhisper-win-x64-Setup.exe -Algorithm SHA256"}
          />
          <p>
            {isDe ? "Hintergrund: " : "Background: "}
            <a
              href="https://github.com/TypeWhisper/typewhisper-win/issues/314"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Issue #314
            </a>
          </p>
        </DocsCallout>

        <DocsSubheading id="portable">
          {isDe ? "Ohne Installation: Portable-ZIP" : "Without installing: portable ZIP"}
        </DocsSubheading>
        <p>
          {isDe
            ? "Jedes Release enthält auch eine Portable-Version: "
            : "Each release also includes a portable version: "}
          <a
            href={windowsLatestAssetUrl(portableZip)}
            data-download-platform="windows"
            data-download-target="windows_github_portable"
            data-tracking-placement="docs"
          >
            {portableZip}
          </a>
          {isDe
            ? ". Entpacke die ZIP in einen beliebigen Ordner und starte "
            : ". Extract it to any folder and start "}
          <code>TypeWhisper.exe</code>
          {isDe
            ? ". Anders als der Installer bringt die ZIP die "
            : ". Unlike the installer, the ZIP does not set up the "}
          <a href="https://dotnet.microsoft.com/download/dotnet" target="_blank" rel="noopener noreferrer">
            .NET Runtime
          </a>
          {isDe
            ? " nicht mit. Installiere die Runtime vorher: Version 10 für TypeWhisper 1.2, Version 11 ab TypeWhisper 1.3."
            : ", so install it first: version 10 for TypeWhisper 1.2, version 11 from TypeWhisper 1.3."}
        </p>
        <p>
          {isDe
            ? "Ab TypeWhisper 1.3 behält die Portable-Version auf Wunsch ihr Profil bei sich, etwa auf einem USB-Stick. Lege dazu neben "
            : "From TypeWhisper 1.3, the portable version can keep its profile with the app, for example on a USB drive. Create a folder named "}
          {isDe ? (
            <>
              <code>TypeWhisper.exe</code> einen Ordner namens <code>Data</code> an.
            </>
          ) : (
            <>
              <code>Data</code> next to <code>TypeWhisper.exe</code>.
            </>
          )}
          {isDe
            ? " Ab dem nächsten Start liegen Einstellungen, Verlauf, Wörterbuch, Snippets, Workflows, Plugins und Modelle darin. Updates ersetzen nur den Ordner "
            : " From the next start, settings, history, dictionary, snippets, workflows, plugins, and models are stored there. Updates replace only the "}
          <code>current</code>
          {isDe ? ", " : " folder, so "}
          <code>Data</code>
          {isDe
            ? " bleibt erhalten. Installierte Versionen ignorieren diesen Ordner. Nur die Update-Komponente (Velopack) schreibt weiterhin ein kleines eigenes Log nach "
            : " stays. Installed versions ignore this folder. Only the update component (Velopack) still writes a small log of its own to "}
          <code>%LOCALAPPDATA%\velopack</code>
          {isDe ? " auf dem jeweiligen PC." : " on each PC."}
        </p>
        <DocsCode locale={locale} lang="text" code={portableLayout} />
        <ul>
          <li>
            {isDe ? "Ein neuer " : "A new "}
            <code>Data</code>
            {isDe
              ? "-Ordner beginnt mit einem leeren Profil. Um dein bisheriges Profil mitzunehmen, beende TypeWhisper und kopiere den Inhalt von "
              : " folder starts with an empty profile. To take your existing profile along, quit TypeWhisper and copy the contents of "}
            <code>%LOCALAPPDATA%\TypeWhisper-WinUI</code>
            {isDe ? " nach " : " into "}
            <code>Data</code>.
          </li>
          <li>
            {isDe
              ? "API-Schlüssel, Lizenzen und deine Anmeldung sind für dein Windows-Benutzerkonto verschlüsselt. Auf einem anderen PC oder Benutzerkonto gibst du sie dort neu ein."
              : "API keys, licenses, and your sign-in are encrypted for your Windows user account. On another PC or user account, enter them again there."}
          </li>
          <li>
            {isDe
              ? "„Mit Windows starten“ und das Befehlszeilentool gelten für den PC, auf dem du sie einschaltest."
              : "The Start with Windows setting and the command line tool apply to the PC where you turn them on."}
          </li>
          <li>
            {isDe
              ? "Starte immer nur ein TypeWhisper: Beende eine installierte Version, bevor du die Portable-Version startest."
              : "Run one TypeWhisper at a time: quit an installed version before you start the portable one."}
          </li>
          <li>
            {isDe
              ? "Die meisten USB-Sticks sind mit exFAT oder FAT32 formatiert und kennen keine Windows-Dateiberechtigungen. Wer das Laufwerk öffnen kann, kann deinen Verlauf und deine Einstellungen lesen, bei eingeschalteter HTTP-API auch ihren Zugriffstoken. FAT32 erlaubt außerdem keine Dateien über 4 GB, die manche lokalen Modelle brauchen."
              : "Most USB drives use exFAT or FAT32, which have no Windows file permissions. Anyone who can open the drive can read your history and settings, and while the HTTP API is on, its access token. FAT32 also cannot hold files larger than 4 GB, which some local models need."}
          </li>
        </ul>

        <DocsSubheading id="organizations">
          {isDe ? "Für Organisationen" : "For organizations"}
        </DocsSubheading>
        <p>
          {isDe
            ? "Ab Version 1.2 installiert ein MSI TypeWhisper für alle Benutzer eines Geräts. Stille Installation, Intune-Pakete und zentrale Einstellungen beschreibt die Seite Bereitstellung."
            : "From version 1.2, an MSI installs TypeWhisper for all users of a device. Silent installation, Intune packages, and central settings are described on the Deployment page."}
        </p>
        <a
          href={localePath(locale, "/docs/windows/deployment")}
          className="site-link"
        >
          {isDe ? "TypeWhisper in der Organisation verteilen" : "Roll out TypeWhisper in your organization"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </DocsSection>

      <DocsSection
        id="onboarding"
        title={isDe ? "2. Vierstufiges Onboarding" : "2. Four-step onboarding"}
      >
        <DocsSteps
          items={onboarding.map(([title, description]) => ({
            title,
            description,
          }))}
        />
        <DocsFigure
          kind="framed"
          src={screenshotPath(locale, "/screenshots/windows/onboarding.png")}
          alt={isDe ? "Vierstufiges TypeWhisper-Onboarding unter Windows" : "Four-step TypeWhisper onboarding on Windows"}
        />
      </DocsSection>

      <DocsSection
        id="startup-and-updates"
        title={isDe ? "Autostart und Updates" : "Startup and updates"}
      >
        <p>
          {isDe
            ? "Bei einer neuen Installation ist „Mit Windows starten“ standardmäßig aktiviert; du kannst es im Onboarding oder später unter Einstellungen > Allgemein ändern. Store-Installationen erhalten Updates über den Microsoft Store, direkte Installationen über den integrierten Updater."
            : "For a new installation, Start with Windows is enabled by default. Change it during onboarding or later in Settings > General. Store installations update through the Microsoft Store; direct installations use the built-in updater."}
        </p>
        <DocsSubheading id="update-to-1-3">
          {isDe ? "Von 1.2 auf 1.3 aktualisieren" : "Update from 1.2 to 1.3"}
        </DocsSubheading>
        <p>
          {isDe
            ? "TypeWhisper 1.3 läuft auf .NET 11. Bei einer direkten Installation fragt „Herunterladen und neu starten“ deshalb zuerst, ob die .NET-11-Laufzeit installiert werden soll; dafür ist die Zustimmung eines Administrators nötig. Danach wird das Update abgeschlossen, und Profil, Plugins und Einstellungen bleiben erhalten. Brichst du ab oder wird die Zustimmung verweigert, läuft 1.2 weiter. Die Store-Version braucht diesen Schritt nicht."
            : "TypeWhisper 1.3 runs on .NET 11. On a direct installation, Download and restart therefore first asks to install the .NET 11 runtime, which needs administrator approval. The update then completes and keeps your profile, plugins, and settings. If you cancel or the approval is declined, 1.2 keeps running. The Store version does not need this step."}
        </p>
        <ul>
          <li>
            {isDe
              ? "Installierte Plugins funktionieren weiter. Plugin-Versionen, die ab 1.3 erscheinen, setzen TypeWhisper 1.3 voraus; 1.2 behält die Versionen, die es hat."
              : "Installed plugins keep working. Plugin versions released from 1.3 on require TypeWhisper 1.3; 1.2 keeps the versions it has."}
          </li>
          <li>
            {isDe ? "Das Diktieren in den Chat von World of Warcraft liegt jetzt im Plugin „Games“: " : "Dictation into the World of Warcraft chat now lives in the Games plugin: "}
            <a href={localePath(locale, "/docs/windows/features#world-of-warcraft")}>
              {isDe ? "Spielchat und World of Warcraft" : "Game chat and World of Warcraft"}
            </a>
            .
          </li>
          <li>
            {isDe ? "Workflows drücken Enter nach dem Einfügen nur noch in einem bestätigten Textfeld: " : "Workflows press Enter after inserting only in a confirmed text field: "}
            <a href={localePath(locale, "/docs/windows/workflows#hints-actions-output")}>
              {isDe ? "Sprachhinweise, Aktionen und Ausgabe" : "Language hints, actions, and output"}
            </a>
            .
          </li>
          <li>
            {isDe ? "Die HTTP-API verlangt bei neu eingeschaltetem Server ein Token. Ein Server, der schon ohne Token lief, läuft so weiter: " : "The HTTP API requires a token when the server is newly turned on. A server that already ran without a token keeps running that way: "}
            <a href={localePath(locale, "/docs/windows/api#discovery-and-token")}>
              {isDe ? "Discovery und Token" : "Discovery and token"}
            </a>
            .
          </li>
          <li>
            {isDe ? "Installationen für alle Benutzer aktualisiert die IT: " : "Installations for all users are updated by IT: "}
            <a href={localePath(locale, "/docs/windows/deployment#msi-updates")}>
              {isDe ? "MSI-Updates" : "MSI updates"}
            </a>
            .
          </li>
        </ul>
        <DocsCallout label={t(locale, "docs.callout.important")}>
          <p>
            {isDe
              ? "TypeWhisper 1.1.0 bis 1.2.2 verwenden für Lizenzen eine Version der Polar-API, die Polar im Januar 2027 abschaltet. Danach können diese Versionen keinen Lizenzschlüssel mehr aktivieren, und gespeicherte Lizenzen laufen nach der Offline-Frist ab. Aktualisiere vorher auf 1.3."
              : "TypeWhisper 1.1.0 to 1.2.2 use a version of the Polar API for licenses that Polar removes in January 2027. After that, these versions cannot activate a license key, and saved licenses expire after their offline allowance. Update to 1.3 before then."}
          </p>
        </DocsCallout>
      </DocsSection>

      <DocsSection
        id="data-and-uninstall"
        title={isDe ? "Datenablage und Deinstallation" : "Data location and uninstall"}
      >
        <p>
          {isDe ? "Einstellungen, Modelle, Verlauf, Plugins und Aufnahmen liegen in deinem Profilordner. Bei der direkten Installation ist das " : "Settings, models, history, plugins, and recordings are stored in your profile folder. For the direct download, this is "}
          <code>%LOCALAPPDATA%\TypeWhisper-WinUI</code>.{" "}
          {isDe
            ? "Diese Nutzerdaten bleiben bei einer normalen App-Deinstallation erhalten. Die Portable-Version nutzt denselben Ordner, sofern du ihr keinen "
            : "This user data remains after a normal app uninstall. The portable version uses the same folder unless you give it its own "}
          <a href="#portable">{isDe ? "eigenen Data-Ordner" : "Data folder"}</a>
          {isDe ? " gibst." : "."}
        </p>
        <p>
          {isDe
            ? "Die Microsoft-Store-Version legt denselben Ordner im Paketordner der App ab, weil Windows ihre Schreibzugriffe dorthin umleitet: "
            : "The Microsoft Store edition keeps the same folder inside the app's package folder, because Windows redirects its writes there: "}
          <code>%LOCALAPPDATA%\Packages\TypeWhisper.TypeWhisper_51tqb5623pxja\LocalCache\Local\TypeWhisper-WinUI</code>.{" "}
          {isDe
            ? "Windows löscht diesen Ordner, wenn du die Store-App deinstallierst. Die öffentliche Store-Beta TypeWhisper Beta hat ein eigenes Profil namens "
            : "Windows deletes this folder when you uninstall the Store app. The public Store beta, TypeWhisper Beta, has its own profile, "}
          <code>TypeWhisper-WinUI-StoreBeta</code>
          {isDe ? ", im Paketordner " : ", in the package folder "}
          <code>TypeWhisper.TypeWhisperBeta_51tqb5623pxja</code>.
        </p>
        <p>
          {isDe
            ? "Hast du TypeWhisper 1.0 verwendet, übernimmt TypeWhisper 1.1 oder neuer beim ersten Start ohne Profil deine Daten einmalig aus dem alten Ordner "
            : "If you used TypeWhisper 1.0, TypeWhisper 1.1 or later imports your data once from the old folder, "}
          <code>%LOCALAPPDATA%\TypeWhisper-UserData</code>
          {isDe ? " oder " : " or "}
          <code>%LOCALAPPDATA%\TypeWhisper</code>
          {isDe
            ? " und lässt diesen Ordner unverändert. Die Store-Beta übernimmt keine Daten aus TypeWhisper 1.0."
            : ", when it first starts without a profile, and leaves that folder unchanged. The Store beta does not import data from TypeWhisper 1.0."}
        </p>
        <ol>
          <li>{isDe ? "Beende TypeWhisper über das Tray-Menü." : "Quit TypeWhisper from the tray menu."}</li>
          <li>{isDe ? "Öffne Windows-Einstellungen > Apps > Installierte Apps und deinstalliere TypeWhisper." : "Open Windows Settings > Apps > Installed apps and uninstall TypeWhisper."}</li>
          <li>{isDe ? "Für eine vollständige Bereinigung sichere wichtige Daten und lösche danach den Profilordner und einen eventuell übrig gebliebenen Ordner von TypeWhisper 1.0." : "For a clean removal, back up anything important, then delete the profile folder and any folder left over from TypeWhisper 1.0."}</li>
        </ol>
        <a
          href={localePath(locale, "/docs/windows/troubleshooting")}
          className="site-link"
        >
          {isDe ? "Probleme bei Installation oder Start beheben" : "Troubleshoot installation or startup problems"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </DocsSection>
    </>
  );
}
