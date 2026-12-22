import {
  DocsCallout,
  DocsFigure,
  DocsSection,
  DocsSteps,
} from "@/components/docs/prose";
import { localePath, screenshotPath, t, type Locale } from "@/i18n/index";

export function windowsFileTranscriptionHead(locale: Locale) {
  return locale === "de"
    ? {
        heading: "Datei-Transkription",
        lede: "Transkribiere mehrere Audio- oder Videodateien in einer Queue oder automatisiere einen Ordner.",
      }
    : {
        heading: "File Transcription",
        lede: "Transcribe several audio or video files in a queue, or automate an entire folder.",
      };
}

export default function DocsWindowsFileTranscription({ locale = "en" }: { locale?: Locale }) {
  const isDe = locale === "de";

  const formats = "WAV, MP3, M4A, AAC, OGG, FLAC, WMA, MP4, MKV, AVI, MOV, WebM";
  const steps = isDe
    ? [
        ["Engine und Modell wählen", "Nutze die globale Vorgabe oder überschreibe Engine und Modell nur für Datei-Transkriptionen."],
        ["Dateien hinzufügen", "Ziehe eine oder mehrere Audio- oder Videodateien in die Ansicht oder öffne sie über „Dateien auswählen“."],
        ["Queue verfolgen", "Dateien werden nacheinander verarbeitet. Einzelne Jobs oder die gesamte Queue lassen sich abbrechen; abgeschlossene Jobs bleiben für Kopieren und Export sichtbar."],
        ["Ergebnis exportieren", "Kopiere den Text oder speichere ihn als TXT. SRT und WebVTT sind nur verfügbar, wenn die gewählte Engine Zeitstempel-Segmente liefert."],
      ]
    : [
        ["Choose engine and model", "Use the global default or override the engine and model for file transcription only."],
        ["Add files", "Drop one or more audio or video files onto the view, or open them with Select files."],
        ["Follow the queue", "Files are processed sequentially. Cancel an individual job or the full queue; completed jobs remain available for copying and export."],
        ["Export the result", "Copy the text or save it as TXT. SRT and WebVTT are available only when the selected engine returns timestamped segments."],
      ];

  return (
    <>
      <DocsFigure
        kind="framed"
        src={screenshotPath(locale, "/screenshots/windows/file-transcription.png")}
        alt={isDe ? "Queue für Datei-Transkriptionen in TypeWhisper" : "TypeWhisper file transcription queue"}
        loading="eager"
      />

      <DocsSection
        id="queue"
        title={isDe ? "Dateien in der Queue verarbeiten" : "Process files in the queue"}
      >
        <DocsSteps
          items={steps.map(([title, description]) => ({ title, description }))}
        />
      </DocsSection>

      <DocsSection
        id="formats-and-export"
        title={isDe ? "Formate und Exportgrenzen" : "Formats and export limits"}
      >
        <p>
          <strong>{isDe ? "Import:" : "Import:"}</strong> {formats}
        </p>
        <p>
          <strong>{isDe ? "Manueller Export:" : "Manual export:"}</strong>{" "}
          {isDe
            ? "TXT ist für jedes fertige Ergebnis verfügbar. SRT und WebVTT benötigen echte Segmente mit Zeitstempeln; eine Engine, die nur Fließtext liefert, kann daraus keine Untertitel erzeugen."
            : "TXT is available for every completed result. SRT and WebVTT require real timestamped segments; an engine that returns plain text only cannot generate subtitles."}
        </p>
        <p>
          <strong>{isDe ? "Watch Folder:" : "Watch folder:"}</strong>{" "}
          {isDe
            ? "Automatische Ausgaben unterstützen Markdown, TXT, SRT und VTT. Auch hier benötigen Untertitelformate Zeitstempel-Segmente."
            : "Automated output supports Markdown, TXT, SRT, and VTT. Subtitle formats still require timestamped segments."}
        </p>
      </DocsSection>

      <DocsSection
        id="speakers"
        title={isDe ? "Sprechertranskripte · Premium" : "Speaker transcripts · Premium"}
      >
        <p>
          {isDe
            ? "Ab TypeWhisper 1.3 zeigt TypeWhisper, wer in einer transkribierten Datei was gesagt hat. Die Funktion braucht eine kommerzielle Lizenz oder ein Premium-Konto. Schalte in der Datei-Transkription „Sprecher erkennen“ ein und öffne danach „Sprecher…“ beim Ergebnis oder beim Eintrag im Verlauf. Im Fenster benennst du Sprecher, vereinst zwei Sprecher, die dieselbe Person sind, ordnest einzelne Beiträge neu zu, hörst jeden Sprecher an oder spielst nur die Beiträge eines Sprechers ab. Namen und Korrekturen bleiben beim Eintrag."
            : "From TypeWhisper 1.3, TypeWhisper shows who said what in a transcribed file. The feature needs a commercial license or a Premium account. Turn on Detect speakers in file transcription, then open Speakers… on the result or on the entry in History. In the window, you name speakers, merge two speakers who are the same person, reassign single turns, replay each speaker, or play only one speaker's turns. Names and corrections are kept with the entry."}
        </p>
        <p>
          {isDe
            ? "Die Sprecher erkennt ein Plugin auf deinem PC: Installiere NVIDIA Nemotron Diarization unter Einstellungen > Plugins entdecken und lade sein Modell (etwa 400 MB) auf der Seite des Plugins herunter. Es erkennt bis zu 8 Sprecher in Aufnahmen bis 60 Minuten und läuft auf der CPU oder einer DirectML-Grafikkarte. Für die Sprechererkennung verlässt das Audio den PC nicht. Transkribierst du mit einem Cloud-Modell, geht das Audio dafür an dessen Anbieter. Nur mit einem lokalen Transkriptionsmodell bleibt alles auf dem PC."
            : "A plugin on your PC detects the speakers: install NVIDIA Nemotron Diarization under Settings > Discover plugins and download its model (about 400 MB) on the plugin's page. It detects up to 8 speakers in recordings of up to 60 minutes and runs on the CPU or a DirectML graphics card. For speaker detection, the audio never leaves the PC. If you transcribe with a cloud model, the audio goes to its provider for that. Everything stays on the PC only with a local transcription model."}{" "}
          {isDe ? "Mehr dazu steht auf der Add-on-Seite " : "For details, see the add-on page "}
          <a href={localePath(locale, "/addons/nemotron-diarization")}>NVIDIA Nemotron Diarization</a>.
        </p>
        <p>
          {isDe
            ? "Damit sich der Text nach Sprechern aufteilen lässt, muss das Transkriptionsmodell Zeitmarken liefern, etwa Parakeet. Ohne Zeitmarken erkennt TypeWhisper die Sprecher trotzdem und spielt sie ab, teilt den Text aber nicht auf. Bei anderen Verlaufseinträgen erscheint „Sprecher…“, wenn der Verlauf das Audio des Eintrags behält (Einstellungen > Verlauf & Sync > Diktat-Audio behalten) und die Aufnahme höchstens 60 Minuten lang ist."
            : "To split the text by speaker, the transcription model has to return timestamps, as Parakeet does. Without timestamps, TypeWhisper still detects and plays the speakers but does not split the text. On other History entries, Speakers… appears when History keeps the entry's audio (Settings > History & Sync > Keep dictation audio) and the recording is at most 60 minutes long."}
        </p>
      </DocsSection>

      <DocsSection
        id="language-and-post-processing"
        title={isDe ? "Sprache und Nachbearbeitung" : "Language and post-processing"}
      >
        <p>
          {isDe
            ? "Die manuelle Queue übernimmt Aufgabe, geordnete Sprachhinweise, Zahlenformatierung, Wörterbuch und die global konfigurierte Nachbearbeitung aus den Diktateinstellungen. Engine und Modell kannst du in dieser Ansicht separat überschreiben. Workflows werden für Queue-Dateien nicht automatisch anhand einer App oder Website ausgewählt."
            : "The manual queue uses the task, ordered language hints, number formatting, dictionary, and globally configured post-processing from dictation settings. You can override the engine and model in this view. App and website workflows are not selected automatically for queued files."}
        </p>
      </DocsSection>

      <DocsSection id="watch-folder" title="Watch Folder">
        <p>
          {isDe
            ? "Wähle einen Eingangsordner und optional einen getrennten Ausgabeordner. Neue unterstützte Dateien werden automatisch verarbeitet. Du kannst Sprache, Engine und Modell festlegen, die Überwachung beim App-Start aktivieren und die Quelldatei nach erfolgreicher Verarbeitung löschen lassen."
            : "Choose an input folder and optionally a separate output folder. New supported files are processed automatically. Set the language, engine, and model, start watching with the app, and optionally delete each source file after successful processing."}
        </p>
        <DocsCallout label={t(locale, "docs.callout.important")}>
          <p>
            {isDe
              ? "Aktiviere „Quelle nach Erfolg löschen“ erst, nachdem du den Ablauf mit Kopien getestet hast. Der Watch-Folder-Verlauf zeigt die letzten automatischen Jobs, ersetzt aber kein Backup."
              : "Enable Delete source after success only after testing the workflow with copies. Watch folder history shows recent automated jobs, but it is not a backup."}
          </p>
        </DocsCallout>
      </DocsSection>
    </>
  );
}
