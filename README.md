# Thea

Mit Thea baust du ein eigenes Design System für HTML-Präsentationen auf. Du pflegst Farben, Textstile, Gestaltungsregeln, Komponenten und Folienlayouts in einer gemeinsamen Bibliothek. Storybook zeigt dir die Vorschau. Ein KI-Agent kann dieselben Einträge einzeln als JSON abrufen.

**[Eigenes Projekt aus dieser Vorlage erstellen](https://github.com/ArtBear25/thea-design-system/generate)** · [Kurzanleitung](storybook/README.md) · [Aufbau der Bibliothek](Storybook-Grundgeruest.md)

Die Bibliothek startet leer. Die Gestaltung des Handbuchs und die Titelfolie im Glossar dienen der Orientierung. Du entscheidest, welche Werte und Regeln für deine Präsentationen gelten.

## Storybook starten

1. Wähle auf GitHub **Use this template → Create a new repository**. Wähle ein privates Repository, wenn du interne Markenvorgaben einpflegen möchtest.
2. Klone dein neues Repository und öffne ein Terminal im Projektstamm. Du brauchst [Node.js](https://nodejs.org/) 24 mit npm.
3. Starte Storybook mit diesen Befehlen.

```sh
cd storybook
npm ci
npm run storybook
```

Öffne [01 Intro](http://127.0.0.1:6006/?path=/docs/thea-index--docs). Unter **02 Foundations** findest du die leeren Tabellen und Gestaltungsregeln. Die Übersichten auf der Startseite erscheinen, sobald du die ersten Komponenten und Kompositionen anlegst.

## Vom ersten Farbtoken zur Überschrift

Du kannst das Beispiel direkt in deinem eigenen Projekt ausprobieren. Alle folgenden Pfade und Befehle gelten im Ordner `storybook/`. Lass Storybook laufen und verwende für die Befehle ein zweites Terminal.

### 1. Farbe festlegen

Öffne [bibliothek/tokens/farben.json](storybook/bibliothek/tokens/farben.json). Füge das folgende Objekt in die leere Liste `zeilen` ein. Die eckigen Klammern bleiben erhalten.

```json
{
  "Token": "text-primary",
  "Wert": "#17324D",
  "Verwendung": "Überschriften auf hellem Hintergrund"
}
```

### 2. Die Farbe verwenden

Lege `bibliothek/komponenten/ueberschrift.json` mit folgendem Inhalt an. Der Dateiname legt die ID `ueberschrift` fest.

```json
{
  "name": "Überschrift",
  "gruppe": "Typografische Elemente",
  "zweck": "Den Titel einer Folie anzeigen",
  "daten": { "titel": "Projektstart" },
  "html": "<h1 style=\"color:{{farben/text-primary}}\">{{.titel}}</h1>"
}
```

Öffne **03 Komponenten → Typografische Elemente → Überschrift**. Dort erscheint „Projektstart“. Ändere den Farbwert im Token und prüfe, ob die Vorschau der Überschrift die neue Farbe übernimmt.

### 3. Ergebnis prüfen

```sh
npm run check
node scripts/read.mjs farben/text-primary
node scripts/read.mjs ueberschrift/beispiel
```

Der erste Abruf zeigt unter `verwendet-in` die Überschrift. Der zweite liefert das HTML mit dem aktuellen Farbwert. Du kannst nun weitere [Komponenten](storybook/bibliothek/komponenten/_vorlage.json) anlegen und sie in einer [Komposition](storybook/bibliothek/kompositionen/_vorlage.json) zu einem Folienbereich oder einer vollständigen Folie zusammenfügen.

## Mit einem KI-Agenten arbeiten

Der [Skill design-system-maintenance](.agents/skills/design-system-maintenance/SKILL.md) hilft beim Abgleich mit Figma, PDF und HTML. Öffne dafür den gesamten Projektordner im Agenten. Falls er Skills nicht automatisch erkennt, verweise direkt auf die verlinkte Datei.

### Beispiel für einen ersten Auftrag

> Gleiche die Textstile in meiner PDF mit der Typografie in Thea ab. Zeige mir die Unterschiede mit Seitenangaben und schlage passende Token vor. Warte vor dem Eintragen auf meine Auswahl.

Mit `node scripts/read.mjs index` kann der Agent auch bei geschlossenem Storybook die verfügbaren Einstiege ermitteln. Die [Kurzanleitung](storybook/README.md) beschreibt Abrufziele, Varianten und verschachtelte Eingaben.

## Projektstruktur und Prüfungen

| Pfad | Aufgabe |
|---|---|
| [storybook/bibliothek/](storybook/bibliothek/) | Hier pflegst du deine Designentscheidungen. |
| [storybook/src/library.mjs](storybook/src/library.mjs) | Erzeugt Index, Verweise und HTML für Storybook und Einzelabrufe. |
| [storybook/test/](storybook/test/) | Enthält Tests und getrennte Beispieldaten für eine Prozessfolie. |
| [Blueprint](Storybook-Blueprint.md) und [Baumdiagramm](Storybook-Baumdiagramm.md) | Erklären die Einordnung von Komponenten und Kompositionen. |
| [Foundation-Tabellen](Foundations-Tabellen.md) | Zeigen das Format für eigene Tokenkategorien. |

Im Ordner `storybook/` prüft `npm run check` die Bibliotheksstruktur und Verweise. `npm test` testet die Bibliotheksfunktionen. `npm run build` erzeugt das statische Handbuch in `storybook-static/`.

Prüfe Textüberlauf, Überlagerungen und Lesbarkeit in der gerenderten Folie. Angaben in `grenzen` dienen als Auswahlhilfe. Bei verschachtelten Eingaben ersetzt ein übergebenes Unterobjekt den bisherigen Wert vollständig. Übergib daher alle Felder des betroffenen Unterobjekts, die erhalten bleiben sollen.

Bei Fehlerberichten helfen ein kleines Beispiel mit frei teilbaren Inhalten, der ausgeführte Befehl und das erwartete Ergebnis. Halte generierte Dateien und vertrauliche Designquellen aus öffentlichen Beiträgen heraus.
