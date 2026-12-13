# Foundations in Storybook

Unter **Foundations → Tokens & Variablen** stehen alle Kategorien auf einer Seite. Jede Kategorie hat eine eigene Überschrift und eine separat abrufbare Tabelle. Übergreifende Gestaltungsregeln und visuelle Referenzen stehen unter **Foundations → Gestaltungsregeln**.

## Gemeinsames Tabellenformat

Diese Erklärung gehört an den Seitenanfang und auch zum Einzelabruf einer Tabelle.

> Jede Zeile beschreibt einen verfügbaren Token. Verwende den angegebenen Token-Namen zur Implementierung. Die mittleren Spalten definieren seine technischen Eigenschaften. Die Spalte „Verwendung“ beschreibt seinen vorgesehenen Einsatzbereich.

## Neue Kategorie ergänzen

1. **Zuordnen.** Passt der Token in eine bestehende Kategorie, ergänze dort eine Zeile. Für eine neue Kategorie füge auf derselben Seite eine Überschrift und eine Tabelle hinzu.
2. **Spalten festlegen.** Die erste Spalte heißt immer `Token`, die letzte immer `Verwendung`. Für eine einzelne Eigenschaft genügt dazwischen `Wert`. Bei mehreren Eigenschaften erhält jede benötigte Eigenschaft eine eigene Spalte. Benenne gleiche Eigenschaften in allen Tabellen gleich.
3. **Zeilen ausfüllen.** Übernimm Namen und Werte aus dem Design System oder der ausdrücklichen Vorgabe. Fasse mehrere Einsatzzwecke desselben Tokens in einer Zeile zusammen. Behalte eigenständig verwendbare Tokens mit gleichem Wert getrennt. Erfinde keine zusätzlichen Tokens, Werte oder Einsatzregeln.
4. **Prüfen.** Erklärt jede Zeile auch für sich, was wann einzusetzen ist? Entferne redundante Spalten wie `Typ`, `Referenz` oder `Aufgelöster Wert`. Verwende für den Namen durchgehend `Token`.

**Beispiel Konturen.** Definiert ein Token nur die Strichstärke, gilt die einfache Tabelle wie bei Abständen. Definiert er die gesamte Kontur, lauten die Spalten `Token` · `Breite` · `Stil` · `Farbe` · `Verwendung`.

## Tabellenmuster

Die folgenden Namen, Werte und Verwendungen sind Beispiele. Das Tabellenformat gilt für alle Kategorien.

### Farben

| Token | Wert | Verwendung |
|---|---|---|
| `blue-900` | `#002B49` | Primäre Texte, Überschriften und Markenflächen |
| `blue-500` | `#0077CC` | Kleine Akzente, Linien und Markierungen |
| `blue-100` | `#E5F5FF` | Dezente Hintergründe und visuelle Gruppierungen |
| `white` | `#FFFFFF` | Folienhintergründe und Texte auf dunklen Flächen |

### Typografie

| Token | Größe | Gewicht | Zeilenhöhe | Verwendung |
|---|---:|---|---:|---|
| `heading-xl` | 64 px | Bold | 72 px | Titelfolien |
| `heading-lg` | 48 px | Bold | 56 px | Folienüberschriften |
| `heading-md` | 32 px | Medium | 40 px | Zwischenüberschriften |
| `body-lg` | 24 px | Regular | 32 px | Fließtext |

### Abstände

| Token | Wert | Verwendung |
|---|---:|---|
| `space-xs` | 8 px | Eng zusammengehörige Elemente |
| `space-sm` | 16 px | Überschrift und Beschreibung |
| `space-md` | 24 px | Elemente innerhalb einer Gruppe |
| `space-lg` | 40 px | Abstand zwischen Inhaltsgruppen |

### Radien

| Token | Wert | Verwendung |
|---|---:|---|
| `radius-sm` | 4 px | Kleine Markierungen und Labels |
| `radius-md` | 8 px | Inhaltscontainer |
| `radius-lg` | 16 px | Großflächige Bildcontainer |

### Schatten

| Token | Versatz X | Versatz Y | Unschärfe | Farbe | Verwendung |
|---|---:|---:|---:|---|---|
| `shadow-sm` | 0 px | 2 px | 4 px | `#00000014` | Dezente Abhebung |
| `shadow-md` | 0 px | 4 px | 12 px | `#0000001F` | Hervorgehobene Inhaltscontainer |
