import { ArrowRight } from "lucide-react";
import {
  DocsCode,
  DocsSection,
  DocsSubheading,
  DocsTable,
  withCode,
} from "@/components/docs/prose";
import { localePath, type Locale } from "@/i18n/index";

type Flag = [name: string, descriptionDe: string, descriptionEn: string];

const globalFlags: Flag[] = [
  ["--port <N>", "Port überschreiben und die Discovery umgehen", "Override the port and skip discovery"],
  ["--profile <directory>", "Discovery-Dateien aus diesem Profilordner lesen; ersetzt die Umgebungsvariable TYPEWHISPER_PROFILE", "Read the discovery files from this profile folder; overrides the TYPEWHISPER_PROFILE environment variable"],
  ["--api-token <token>", "Token aus Discovery und Umgebungsvariable überschreiben", "Override the discovery and environment token"],
  ["--json", "Maschinenlesbare JSON-Ausgabe", "Machine-readable JSON output"],
  ["--version", "CLI-Version ausgeben", "Print the CLI version"],
  ["--help, -h", "Hilfe anzeigen", "Show help"],
];

const transcribeFlags: Flag[] = [
  ["--language <code>", "Eine feste Quellsprache setzen", "Set one exact source language"],
  ["--language-hint <code>", "Wiederholbarer, geordneter Hinweis für Auto-Erkennung", "Repeatable ordered hint for auto-detection"],
  ["--task <task>", "transcribe oder translate", "transcribe or translate"],
  ["--translate-to <code>", "Zielsprache für Übersetzung", "Translation target language"],
  ["--engine <id>", "Engine nur für diese Anfrage überschreiben", "Override the engine for this request"],
  ["--model <id>", "Modell nur für diese Anfrage überschreiben", "Override the model for this request"],
  ["--await-download", "Auf Wiederherstellung oder Download eines lokalen Modells warten", "Wait for a local model restore or download"],
];

const modelFlags: Flag[] = [
  ["--engine <id>", "Engine, auf die sich der Befehl bezieht; immer erforderlich", "The engine to act on; always required"],
  ["--model <id>", "Modell, auf das sich der Befehl bezieht; erforderlich für load und delete, von unload ignoriert", "The model to act on; required for load and delete, ignored by unload"],
];

interface ModelCommand {
  /** Anchor of the command, `command-<id>`. */
  id: string;
  name: string;
  /** Backticks set inline code. */
  descriptionDe: string;
  descriptionEn: string;
  code: string;
  /** What the command prints without `--json`. */
  output: string;
}

const modelCommands: ModelCommand[] = [
  {
    id: "models-load",
    name: "models load",
    descriptionDe:
      "Ein Modell laden und für die Transkription auswählen. Die Engine- und Modell-IDs liefert `typewhisper models`. Der Befehl lädt nichts herunter; ein lokales Modell muss also bereits heruntergeladen sein. Er wartet, bis das Modell geladen ist, und gibt dann den Status aus. Mit `--json` erhältst du die API-Antwort.",
    descriptionEn:
      "Load a model and select it for transcription. Take the engine and model IDs from `typewhisper models`. The command does not download anything, so a local model must already be downloaded. It waits until the model is loaded and then prints its status. Add `--json` for the API response.",
    code: "typewhisper models load --engine sherpa-onnx --model parakeet-tdt-0.6b",
    output: "ready: sherpa-onnx parakeet-tdt-0.6b",
  },
  {
    id: "models-unload",
    name: "models unload",
    descriptionDe:
      "Das Modell einer Engine entladen, um Arbeitsspeicher freizugeben. Die heruntergeladenen Dateien bleiben auf deinem PC. Der Befehl braucht nur `--engine`; `--model` nimmt er an, ignoriert es aber. Nach dem Entladen von Parakeet hat TypeWhisper kein Modell bereit, bis du wieder eines lädst.",
    descriptionEn:
      "Unload an engine's model to free memory. Its downloaded files stay on your PC. The command needs only `--engine`; it accepts `--model` but ignores it. After you unload Parakeet, TypeWhisper has no model ready until you load one again.",
    code: "typewhisper models unload --engine sherpa-onnx",
    output: "unloaded: sherpa-onnx parakeet-tdt-0.6b",
  },
  {
    id: "models-delete",
    name: "models delete",
    descriptionDe:
      "Die heruntergeladenen Dateien eines Modells löschen. Das funktioniert bei lokalen Engines, deren Plugin Modelldateien entfernen kann, etwa Parakeet und whisper.cpp; bei Cloud-Engines meldet TypeWhisper einen Fehler. Ab TypeWhisper 1.3 gilt das auch für das Modell, das eine Engine ausgewählt oder geladen hat: TypeWhisper entlädt es zuerst, und die Engine hat danach kein Modell bereit, bis du wieder eines lädst. Bis TypeWhisper 1.2 löscht TypeWhisper dieses Modell nicht.",
    descriptionEn:
      "Delete the downloaded files of a model. This works for local engines whose plugin can remove model files, such as Parakeet and whisper.cpp; for cloud engines, TypeWhisper returns an error. From TypeWhisper 1.3, this includes the model an engine has selected or loaded: TypeWhisper unloads it first, and the engine then has no model ready until you load one again. Up to TypeWhisper 1.2, TypeWhisper does not delete that model.",
    code: "typewhisper models delete --engine sherpa-onnx --model canary-180m-flash",
    output: "deleted: sherpa-onnx canary-180m-flash",
  },
];

export function windowsCliHead(locale: Locale) {
  return locale === "de"
    ? {
        heading: "CLI-Tool",
        lede: "Nutze TypeWhisper aus PowerShell, Skripten und lokalen Automatisierungen.",
      }
    : {
        heading: "CLI Tool",
        lede: "Use TypeWhisper from PowerShell, scripts, and local automation.",
      };
}

export default function DocsWindowsCLI({ locale = "en" }: { locale?: Locale }) {
  const isDe = locale === "de";

  const flagsTable = (label: string, flags: Flag[]) => (
    <DocsTable
      label={label}
      head={["Flag", isDe ? "Beschreibung" : "Description"]}
      rows={flags.map(([name, descriptionDe, descriptionEn]) => [
        <code>{name}</code>,
        isDe ? descriptionDe : descriptionEn,
      ])}
    />
  );
  const globalFlagsTitle = isDe ? "Globale Flags" : "Global flags";
  const transcribeFlagsTitle = isDe ? "Flags für transcribe" : "transcribe flags";
  const modelFlagsTitle = isDe ? "Flags für Modellbefehle" : "Model command flags";

  return (
    <>
      <DocsSection
        id="install"
        title={isDe ? "Installieren und vorbereiten" : "Install and prepare"}
      >
        <ol>
          <li>{isDe ? "Öffne Einstellungen > Erweitert > Kommandozeilen-Tool und klicke auf Installieren. Ab TypeWhisper 1.3 richtet das auch die Tab-Vervollständigung für PowerShell ein." : "Open Settings > Advanced > Command line tool and click Install. From TypeWhisper 1.3, this also sets up tab completion for PowerShell."}</li>
          <li>{isDe ? "Öffne danach ein neues Terminal, damit der aktualisierte Benutzer-PATH geladen wird." : "Open a new terminal afterward so the updated user PATH is loaded."}</li>
          <li>{isDe ? "Schalte unter Einstellungen > Erweitert > API-Server „HTTP-API aktivieren“ ein." : "In Settings > Advanced > API server, turn on Enable HTTP API."}</li>
          <li>{isDe ? "Prüfe die Verbindung mit typewhisper status." : "Verify the connection with typewhisper status."}</li>
        </ol>
        <DocsCode locale={locale} lang="powershell" code="typewhisper status" />
        <p>
          {isDe
            ? "Die CLI ist ein Client der lokalen HTTP-API. TypeWhisper muss laufen und die HTTP-API muss aktiviert sein."
            : "The CLI is a client for the local HTTP API. TypeWhisper must be running and the HTTP API must be enabled."}
        </p>
        <p>
          {isDe
            ? "Die installierte CLI ist eine Kopie und aktualisiert sich nicht mit der App. Wähle nach einem App-Update an derselben Stelle „Aktualisieren“, um die CLI der neuen Version zu erhalten. „Entfernen“ deinstalliert sie."
            : "The installed CLI is a copy and does not update with the app. After an app update, select Update in the same place to get the new version's CLI. Remove uninstalls it."}
        </p>
      </DocsSection>

      <DocsSection
        id="discovery-and-token"
        title={isDe ? "Automatische Discovery und Token" : "Automatic discovery and token"}
      >
        <p>
          {isDe ? "Ohne " : "Without "}
          <code>--port</code>
          {isDe ? " liest die CLI die Datei " : ", the CLI reads "}
          <code>api-discovery.json</code>
          {isDe ? " im Profil der App, die sie installiert hat. Eine CLI ohne diese Bindung prüft " : " in the profile of the app that installed it. A CLI without that binding checks "}
          <code>%LOCALAPPDATA%\TypeWhisper-WinUI</code>.
        </p>
        <p>
          {withCode(
            isDe
              ? "Ab TypeWhisper 1.3 zählt die Discovery-Datei nur, solange der darin genannte Prozess noch die TypeWhisper-App deines Windows-Benutzers ist. Eine Datei, die nach einem Absturz liegen geblieben ist, ignoriert die CLI und sendet ihr Token deshalb nie an ein anderes Programm auf diesem Port. Ohne gültige Discovery-Datei meldet die CLI „TypeWhisper is not running or API server is disabled.“, außer du gibst `--port` an. Bis TypeWhisper 1.2 liest die CLI stattdessen noch die ältere Datei `api-port` und verwendet zuletzt Port 8978."
              : "From TypeWhisper 1.3, the discovery file counts only while the process it names is still the TypeWhisper app of your Windows user. The CLI ignores a file left behind by a crash, so it never sends that file's token to another program on the port. Without a valid discovery file, the CLI reports “TypeWhisper is not running or API server is disabled.” unless you pass `--port`. Up to TypeWhisper 1.2, the CLI instead reads the legacy `api-port` file next and finally uses port 8978.",
          )}
        </p>
        <p>
          {isDe ? "Für ein anderes Profil, etwa das der Microsoft-Store-Version, gibst du dessen Ordner mit " : "To reach another profile, such as the Microsoft Store edition's, pass its folder with "}
          <code>--profile &lt;directory&gt;</code>
          {isDe ? " an oder setzt die Umgebungsvariable " : " or set the "}
          <code>TYPEWHISPER_PROFILE</code>
          {isDe ? " darauf. Die CLI liest dann nur die Discovery-Dateien dieses Ordners." : " environment variable to it. The CLI then reads only the discovery files in that folder."}
        </p>
        <DocsCode
          locale={locale}
          lang="powershell"
          code={`typewhisper status --profile "$env:LOCALAPPDATA\\Packages\\TypeWhisper.TypeWhisper_51tqb5623pxja\\LocalCache\\Local\\TypeWhisper-WinUI"`}
        />
        <p>
          {isDe
            ? "Das Token aus der Discovery-Datei verwendet die CLI nur für den dort angegebenen Port; meldet die Discovery, dass kein Token verlangt wird, verwendet die CLI es nicht. Die Priorität lautet: --api-token, Umgebungsvariable TYPEWHISPER_API_TOKEN, Discovery."
            : "The CLI uses the token from the discovery file only for the port listed there, and ignores it when discovery reports that no token is required. Priority is --api-token, the TYPEWHISPER_API_TOKEN environment variable, then discovery."}
        </p>
        <p>
          {isDe
            ? "Ab TypeWhisper 1.3 verlangt die HTTP-API das Token standardmäßig. Die CLI liest es aus der Discovery-Datei, du musst dafür nichts einrichten. Wenn du mit --port einen anderen Port als den der Discovery-Datei angibst, übergibst du das Token mit --api-token oder TYPEWHISPER_API_TOKEN."
            : "From TypeWhisper 1.3, the HTTP API requires the token by default. The CLI reads it from the discovery file, so there is nothing to set up. If you pass a port with --port that differs from the one in the discovery file, pass the token with --api-token or TYPEWHISPER_API_TOKEN."}
        </p>
      </DocsSection>

      <DocsSection
        id="shell-completion"
        title={isDe ? "Tab-Vervollständigung" : "Shell completion"}
      >
        <p>
          {withCode(
            isDe
              ? "Ab TypeWhisper 1.3 vervollständigt die CLI Befehle, Unterbefehle und Optionen mit der Tabulatortaste. „Installieren“ und „Aktualisieren“ unter Einstellungen > Erweitert > Kommandozeilen-Tool richten das für PowerShell ein: Sie fügen dem Profil `$PROFILE.CurrentUserAllHosts` von Windows PowerShell 5.1 und, falls installiert, PowerShell 7 einen markierten Block hinzu. „Entfernen“ löscht den Block wieder. Der Rest des Profils bleibt unverändert."
              : "From TypeWhisper 1.3, the CLI completes commands, subcommands, and options with the Tab key. Install and Update under Settings > Advanced > Command line tool set this up for PowerShell: they add a marked block to the `$PROFILE.CurrentUserAllHosts` profile of Windows PowerShell 5.1 and, if installed, PowerShell 7. Remove deletes the block again. The rest of the profile stays unchanged.",
          )}
        </p>
        <p>
          {isDe
            ? "PowerShell lädt ein Profil nur, wenn die Ausführungsrichtlinie lokale Skripte erlaubt. Windows PowerShell 5.1 lehnt sie standardmäßig ab. TypeWhisper legt dann kein neues Profil an, und der Status nach der Installation nennt die PowerShell ohne Vervollständigung. Erlaube lokale Skripte und wähle danach „Aktualisieren“:"
            : "PowerShell loads a profile only when the execution policy allows local scripts. Windows PowerShell 5.1 refuses them by default. TypeWhisper then does not create a new profile, and the status after installing names the PowerShell that got no completion. Allow local scripts, then select Update:"}
        </p>
        <DocsCode
          locale={locale}
          lang="powershell"
          code="Set-ExecutionPolicy -Scope CurrentUser RemoteSigned"
        />
        <p>
          {isDe
            ? "Ein signiertes Profil ändert TypeWhisper nicht, weil der Block die Signatur ungültig machen würde: Füge die Zeile unten selbst ein und signiere das Profil erneut. Ein Profil, das als aus dem Internet heruntergeladen markiert ist, bleibt ebenfalls unverändert: Prüfe es, gib es frei und wähle „Aktualisieren“."
            : "TypeWhisper does not change a signed profile, because the block would void the signature: add the line below yourself and sign the profile again. A profile marked as downloaded from the internet stays unchanged too: check and unblock it, then select Update."}
        </p>
        <p>
          {withCode(
            isDe
              ? "`typewhisper completions <shell>` gibt das Skript für `powershell`, `bash`, `zsh` oder `fish` aus. Der Befehl braucht weder die laufende App noch die HTTP-API. So lädst du die Vervollständigung selbst, etwa nur für die aktuelle PowerShell-Sitzung:"
              : "`typewhisper completions <shell>` prints the script for `powershell`, `bash`, `zsh`, or `fish`. The command needs neither the running app nor the HTTP API. To load the completion yourself, for example for the current PowerShell session only:",
          )}
        </p>
        <DocsCode
          locale={locale}
          lang="powershell"
          code="typewhisper completions powershell | Out-String | Invoke-Expression"
        />
        <p>{isDe ? "Git Bash, MSYS2 und andere Shells:" : "Git Bash, MSYS2, and other shells:"}</p>
        <DocsCode
          locale={locale}
          lang="shell"
          code={`# bash: add to ~/.bashrc
source <(typewhisper completions bash)
# zsh: add to ~/.zshrc after compinit
source <(typewhisper completions zsh)
# fish: save once
mkdir -p $__fish_config_dir/completions
typewhisper completions fish > $__fish_config_dir/completions/typewhisper.fish`}
        />
        <p>
          {withCode(
            isDe
              ? "`--engine` und `--model` vervollständigen die IDs der laufenden App. `--model` listet nur die Modelle der Engine, die du mit `--engine` schon angegeben hast. Die Abfrage wartet höchstens 1,5 Sekunden und bietet nichts an, wenn die App oder die HTTP-API nicht erreichbar ist."
              : "`--engine` and `--model` complete the IDs of the running app. `--model` lists only the models of the engine you already gave with `--engine`. The lookup waits at most 1.5 seconds and offers nothing when the app or the HTTP API is not reachable.",
          )}
        </p>
      </DocsSection>

      <DocsSection id="commands" title={isDe ? "Befehle" : "Commands"}>
        <DocsSubheading id="command-status">
          <code>status</code>
        </DocsSubheading>
        <p>{isDe ? "Zeigt API-, Engine- und Modellstatus." : "Shows API, engine, and model status."}</p>
        <DocsCode locale={locale} lang="powershell" code="typewhisper status" />

        <DocsSubheading id="command-models">
          <code>models</code>
        </DocsSubheading>
        <p>
          {isDe
            ? "Listet die aktuell verfügbaren lokalen und Cloud-Modelle. Die Spalten ID und ENGINE enthalten die IDs für die folgenden Befehle; ein Sternchen markiert das ausgewählte Modell."
            : "Lists the currently available local and cloud models. The ID and ENGINE columns hold the IDs for the commands below; an asterisk marks the selected model."}
        </p>
        <DocsCode locale={locale} lang="powershell" code="typewhisper models" />

        {modelCommands.map((command) => (
          <div key={command.id}>
            <DocsSubheading id={`command-${command.id}`}>
              <code>{command.name}</code>
            </DocsSubheading>
            <p>{withCode(isDe ? command.descriptionDe : command.descriptionEn)}</p>
            <DocsCode locale={locale} lang="powershell" code={command.code} />
            <DocsCode
              locale={locale}
              lang={isDe ? "Ausgabe" : "output"}
              code={command.output}
            />
          </div>
        ))}
        <p>
          {isDe ? "HTTP-API: " : "HTTP API: "}
          <a href={localePath(locale, "/docs/windows/api#model-management")}>
            {isDe ? "Modelle laden, entladen und löschen" : "Load, unload, and delete models"}
          </a>
        </p>

        <DocsSubheading id="command-transcribe">
          <code>transcribe &lt;file|-&gt;</code>
        </DocsSubheading>
        <p>{isDe ? "Transkribiert einen lokalen Dateipfad oder Raw-Audio von stdin." : "Transcribes a local file path or raw audio from stdin."}</p>
        <DocsCode
          locale={locale}
          lang="shell"
          code={`typewhisper transcribe meeting.m4a
typewhisper transcribe - < audio.wav`}
        />
      </DocsSection>

      <DocsSection id="global-flags" title={globalFlagsTitle}>
        {flagsTable(globalFlagsTitle, globalFlags)}
      </DocsSection>

      <DocsSection id="transcribe-flags" title={transcribeFlagsTitle}>
        {flagsTable(transcribeFlagsTitle, transcribeFlags)}
        <p>
          {isDe
            ? "--language und --language-hint dürfen nicht gemeinsam verwendet werden. Wiederhole --language-hint für mehrere Hinweise in gewünschter Reihenfolge."
            : "--language and --language-hint cannot be combined. Repeat --language-hint for multiple hints in the desired order."}
        </p>
      </DocsSection>

      <DocsSection id="model-flags" title={modelFlagsTitle}>
        {flagsTable(modelFlagsTitle, modelFlags)}
        <p>
          {withCode(
            isDe
              ? "Diese Flags gelten für `models load`, `models unload` und `models delete`. Die gleichnamigen Flags von `transcribe` überschreiben das Modell nur für eine Anfrage."
              : "These flags apply to `models load`, `models unload`, and `models delete`. The flags of the same name for `transcribe` override the model for one request only.",
          )}
        </p>
      </DocsSection>

      <DocsSection id="examples" title={isDe ? "Beispiele" : "Examples"}>
        <DocsCode
          locale={locale}
          lang="powershell"
          code={`typewhisper transcribe recording.wav --language de --json
typewhisper transcribe recording.wav --language-hint de --language-hint en
typewhisper transcribe recording.wav --engine <engine-id> --model <model-id>
typewhisper transcribe recording.wav --task translate --translate-to en
typewhisper transcribe recording.wav --await-download
typewhisper --port 9000 status`}
        />
        <p>
          {withCode(
            isDe
              ? "Für einen Auftrag zu einem anderen Modell wechseln und es danach entladen, um Arbeitsspeicher freizugeben. `models load` macht das Modell auch zum ausgewählten Modell in TypeWhisper. Lade danach dein übliches Modell, um zurückzuwechseln:"
              : "Switch to another model for one job and unload it afterwards to free memory. `models load` also makes it the selected model in TypeWhisper, so load your usual model again to switch back:",
          )}
        </p>
        <DocsCode
          locale={locale}
          lang="powershell"
          code={`typewhisper models
typewhisper models load --engine whisper-cpp --model large-v3-turbo
typewhisper transcribe interview.m4a
typewhisper models unload --engine whisper-cpp`}
        />
        <a href={localePath(locale, "/docs/windows/api")} className="site-link">
          {isDe ? "HTTP API und Authentifizierung" : "HTTP API and authentication"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </DocsSection>
    </>
  );
}
