# Thea · Storybook für HTML-Präsentationen

Für den Einstieg führt dich die [Startanleitung](../README.md) vom ersten Farbtoken zur eigenen Überschrift. Behalte `storybook/`, `.agents/skills/design-system-maintenance/` und die vier Referenzdokumente im selben Projektstamm, damit die Verweise im Skill funktionieren. Die Bibliothek startet leer. Farben, Schrift und Grafiken der Oberfläche gestalten nur das Handbuch.

## Start

Empfohlen ist Node.js 24 mit npm. Im Projektstamm ausführen.

```sh
cd storybook
npm ci
npm run storybook
```

Öffne [den Index unter „01 Intro“](http://127.0.0.1:6006/?path=/docs/thea-index--docs). Nach der Installation genügt `npm run storybook`. Mit `npm run build` entsteht die statische Ausgabe in `storybook-static/`. Zum Betrachten über einen HTTP-Server bereitstellen. Alle folgenden Befehle gelten im Ordner `storybook/`.

## Gezielter Abruf

Wähle ein Ziel aus der Tabelle unten und übergib es an `node scripts/read.mjs`. Der lokale Abruf benötigt nur Node.js. Die KI kann auch bei geschlossenem Storybook arbeiten.

```sh
node scripts/read.mjs index
node scripts/read.mjs glossar
node scripts/read.mjs aufbau
node scripts/read.mjs tokens
node scripts/read.mjs farben
```

Jeder Befehl ist einzeln nutzbar. `farben` liest ausschließlich die Farbdatei und ergänzt die gemeinsame Erklärung. Für Beziehungen wertet der Abruf auch die verknüpften Daten aus. Die Ausgabe enthält nur das gewählte Ziel.

Der Index ist das Inhaltsverzeichnis. Das Glossar legt die gemeinsamen Begriffe fest. Storybook und `node scripts/read.mjs glossar` lesen dieselben Daten aus [src/library.mjs](src/library.mjs). Der Abruf enthält `begriffe`, `beispiel`, `bezeichnungen` und die Liste `synonyme` aus den Bibliothekseinträgen. Die fünf Begriffe und das Beispiel sind auch bei leerer Bibliothek verfügbar.

| Fragestellung | Ziel für `node scripts/read.mjs` |
|---|---|
| Welche Kompositionen, Komponenten oder Begriffe sind vorhanden? | `anwendungsfaelle`, `uebersicht` oder `glossar` |
| Welche Kategorien gibt es? | `tokens` oder `regeln`, dann die angezeigte ID |
| Wo kommt ein bestimmter Token vor? | `KATEGORIE/Tokenname` |
| Welche Felder und Gruppen sind vorgesehen? | `komponenten` oder `kompositionen` |
| Was kann die Komponente oder Komposition? | `ID/verwendung`, `ID/varianten`, `ID/hinweise` oder `ID/eigenschaften` für Komponenten |
| Was kann ich beim Aufruf übergeben? | `ID/daten` liefert Beispielwerte und die Namen der ausführbaren Varianten. |
| Wie ist eine Komposition aufgebaut? | `ID/aufbau` oder `ID/alternativen` |
| Was ist verknüpft? | `ID/bezuege` und `ID/verwendet-in` |
| Wie sieht das HTML aus? | `ID/beispiel`, für die ganze Seite nur `ID` |

Ersetze `ID` durch die tatsächliche Kennung. Fehlende Ziele führen zu einer Fehlermeldung. Leere Listen enthalten keine Beispielwerte.

## Gemeinsam befüllen und pflegen

Nutze für alle Runden den [Skill design-system-maintenance](../.agents/skills/design-system-maintenance/SKILL.md). Eine KI ohne automatische Skill-Erkennung kann die Datei direkt lesen.

> $design-system-maintenance Gleiche die Textstile in Figma und der PDF ab. Zeig mir die Unterschiede und welche Zeilen du übernehmen würdest. Bleib bei der Typografie.

Beginne bei den Tokens und ergänze Gestaltungsregeln, Komponenten und Kompositionen. Für spätere Korrekturen direkt am betroffenen Eintrag beginnen. Entscheidungen stehen in `bibliothek/`. Seitenleiste, Übersichten, Synonyme und Rückverweise entstehen automatisch. Die Seite zur Vorschau und der lokale Abruf verwenden dieselben JSON-Dateien.

### Tokens und Gestaltungsregeln

- `bibliothek/tokens/` enthält je Kategorie eine Datei. In `zeilen` steht je verwendbarem Token ein Objekt mit den Schlüsseln `Token`, allen in `spalten` genannten Eigenschaften und `Verwendung`. Alle Zellen sind Texte. Bündle mehrere Verwendungen in derselben Zelle. Unterschiedliche Tokens dürfen denselben Wert haben.
- Eine neue Kategorie erhält auf derselben Seite eine eigene Tabelle. Kopiere dafür die Struktur einer Kategorie mit leerem `zeilen`-Array. Setze `name`, `position`, `frage` und `spalten`. Bei einer einzigen Eigenschaft genügt `Wert`. Bei mehreren Eigenschaften benenne sie einheitlich. Das [Tabellenformat](../Foundations-Tabellen.md) enthält Muster.
- `bibliothek/regeln/` beschreibt das Zusammenspiel mehrerer Elemente. Jeder Eintrag in `regeln` hat `text` und bei Bedarf `grund`, `gegenbeispiel` sowie `bild` mit `bildtext`. Für lokale Bilder kann `public/` beim ersten Bedarf angelegt werden. Eine Datei unter `public/bilder/` wird über `./bilder/Dateiname` referenziert. Starte Storybook nach dem erstmaligen Anlegen von `public/` neu.

### Komponenten und Kompositionen

1. Prüfe, ob die Aufgabe schon abgedeckt ist. Bei einer neuen Variante den bestehenden Eintrag ergänzen. Für eine neue Seite `bibliothek/komponenten/_vorlage.json` oder `bibliothek/kompositionen/_vorlage.json` im selben Ordner kopieren.
2. Wähle eine eindeutige ID als Dateinamen vor `.json`. Beginne mit einem Kleinbuchstaben, verwende nur `a–z`, Ziffern und Bindestriche. Bei Umbenennung nur `name` ändern. Fülle `gruppe` aus der Gruppenliste, `zweck` und `html` aus. Optionale Felder dürfen leer bleiben. Als `quelle` eignet sich eine eindeutige Fundstelle wie ein konkreter Figma-Knoten.
3. Listen enthalten Texte. `synonyme` ergänzt das Glossar, `grenzen` enthält nur belegte Grenzen. `bezuege` verweist per ID auf ergänzende Gestaltungsregeln, Komponenten oder Kompositionen. `alternativen` verweist auf andere geeignete Kompositionen.
4. Eine HTML-Vorschau kann `{{ID}}` für vorhandene Komponenten oder Kompositionen, `{{farben/Tokenname}}` für einen Wert oder `{{typografie/Tokenname|Größe}}` für eine Eigenschaft enthalten. Schrägstriche im Tokennamen bleiben erhalten. Nutze CSS-taugliche Werte mit passenden Einheiten. Solche Bindungen erzeugen selbst Rückverweise. Die Vorschau zeigt das aufgelöste HTML in einem isolierten Frame ohne Skriptausführung.

### Eine Komponente mit unterschiedlichen Inhalten einsetzen

Das Beispiel zeigt eine Überschrift mit und ohne Nummer. Die leere Bibliothek enthält diese Komponente nicht.

```json
{
  "html": "<h1>{{.variante}}{{.titel}}</h1>",
  "daten": { "titel": "Projektstart" },
  "varianten": { "nummeriert": "<span>01</span> " }
}
```

Verwende `{{.titel}}` für reinen Text im HTML. `daten` enthält die Standardwerte. Beim Aufruf überschreibst du nur die geänderten Felder. `{{.variante}}` fügt den gewählten HTML-Abschnitt aus der Komponente ein und bleibt ohne Auswahl leer. Eine Variante kann vorhandene Komponenten und Tokens verwenden. Bisherige Variantenlisten aus Texten bleiben beschreibend.

Eine Komposition bindet die Komponente über deren ID ein. Enthält der Titelblock `{{ueberschrift}}`, nimmt `ueberschrift` ein Objekt entgegen. Für mehrere gleichartige Elemente kann die jeweilige ID eine Liste von Objekten erhalten. Bei verschachtelten Kompositionen folgt die Eingabe den IDs. Ohne Eingabe gelten die Standardwerte.

```sh
node scripts/read.mjs ueberschrift/daten
node scripts/read.mjs ueberschrift/beispiel '{"titel":"Projektstart","variante":"nummeriert"}'
node scripts/read.mjs titelfolie/beispiel '{"titelblock":{"ueberschrift":{"titel":"Projektstart"}}}'
```

Die Beispielaufrufe setzen die genannten Einträge voraus. Der Abruf gibt JSON zurück und schreibt keine Inhalte in die Bibliothek. Fehler wie unbekannte Felder oder Varianten beenden ihn mit Exitcode 1. In JavaScript liefert `book.render(id, daten)` das HTML direkt.

## Prüfung

`npm run check` prüft die aktuellen Daten, IDs, Vorlagen und Verweise. `npm test` prüft die Abrufe und Pflegefälle mit getrennten Testdaten im Speicher. Prüfe anschließend die betroffenen Vorschauen und Links. Mit `npm run build` lässt sich die statische Übergabe testen.

Bearbeite die Quellen in `bibliothek/`. `.generated/`, `node_modules/` und `storybook-static/` werden lokal erzeugt und können bei einer Übergabe entfallen.
