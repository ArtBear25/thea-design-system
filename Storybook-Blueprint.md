# Storybook-Blueprint für HTML-Präsentationen

**Design System Staging Area Thea · Architekturentwurf vom 12. Dezember 2026**

[Grundgerüst](Storybook-Grundgeruest.md) · [Vollständiges Baumdiagramm](Storybook-Baumdiagramm.md) · [Format der Foundation-Tabellen](Foundations-Tabellen.md)

Wer eine Folie erstellt, sucht eine passende Komposition. Wer eine bestehende Folie korrigiert, braucht oft nur eine einzelne Komponente. Für beide Aufgaben nutzen Menschen und KI dieselbe Bibliothek. Jede Designentscheidung wird an einer Stelle gepflegt. Weitere Einstiege verweisen dorthin.

## Wie die beiden Bäume zusammengehören

Beide zeigen dieselbe Storybook-Navigation. Das **Grundgerüst** hält fest, nach welchen Kriterien wir Inhalte einsortieren. Die vier Abschnitte des Index bleiben sichtbar, weil sie die Einstiege für verschiedene Aufgaben bilden. Bei den Foundations reichen die beiden Seitennamen. Bei Komponenten und Kompositionen zeigt die Kurzfassung die Gruppen, in die Komponenten und Kompositionen später eingeordnet werden.

Der **vollständige Baum** zeigt zusätzlich die Abschnitte der Foundations und ein mögliches Inventar an Komponenten und Kompositionen. Die Beispiele sind Vorschläge. Gleiche sie vor der Übernahme mit den Figma-Komponenten, der PDF mit den Gestaltungsregeln und den verfügbaren HTML-Vorlagen ab. Lass leere Gruppen weg. Die Ablage des Quellcodes bleibt offen.

## 01 Index · Wo steige ich ein?

Der Index ist das Inhaltsverzeichnis. Eine Seite mit vier Abschnitten genügt. Die Auswahl beginnt bei der Aufgabe. Wer schon weiß, welche Komponente er sucht, kann sie direkt öffnen.

| Abschnitt | Wozu er dient |
|---|---|
| Aufbau des Design Systems | Erklärt kurz, wo Tokens, Gestaltungsregeln, Komponenten und Kompositionen liegen. |
| Kompositionen nach Anwendungsfall | Führt von der gewünschten Aussage zu passenden Kompositionen. Zeigt Zweck, benötigte Inhalte und belegte Grenzen mit direktem Link zur Komposition. |
| Komponentenübersicht | Führt über Name und Funktion zur einzelnen Komponente, etwa zur Überschrift in einer bestehenden Folie. |
| Glossar | Legt die Begriffe Token, Gestaltungsregel, Komponente, Variante und Komposition fest. Zeigt am Beispiel der Titelfolie, wie sie zusammenhängen. Ordnet andere Bezeichnungen den verwendeten Begriffen zu. |

Die Bitte „Stelle fünf Punkte mit Überschriften dar“ lässt offen, wie die Punkte zusammenhängen. Genau diese Information entscheidet über die passende Komposition.

| Verhältnis der Inhalte | Mögliche Komposition | Was vor der Auswahl zu prüfen ist |
|---|---|---|
| Fünf gleichwertige Vorteile | Übersicht | Sind fünf Einträge mit dieser Textmenge vorgesehen? |
| Fünf aufeinanderfolgende Schritte | Prozess | Muss die Reihenfolge beim Lesen sofort sichtbar sein? |
| Eine These und vier Belege | Kernaussage mit Belegen | Welcher Satz trägt die Aussage und welche vier stützen sie? |

Erzeuge die Kurzangaben im Index möglichst aus den Beschreibungen der jeweiligen Seiten. Ändert sich etwa die maximale Anzahl an Einträgen, genügt dann die Korrektur an der Vorlage.

## 02 Foundations · Was gilt für das ganze System?

### Tokens & Variablen

Ein **Token** ist die kleinste Einheit in Thea. Er beschreibt eine Gestaltungsentscheidung durch einen Namen, einen oder mehrere Werte und die vorgesehene Verwendung. Den Begriff **Variable** erklärt das Glossar im Index. Beim Import aus Figma übernehmen wir die ausgewählten Gestaltungsentscheidungen als Tokens.

Im [Tabellenmuster](Foundations-Tabellen.md) bezeichnet `blue-900` den Farbwert `#002B49`. Der Textstil `heading-lg` fasst Größe, Gewicht und Zeilenhöhe in einem Token zusammen.

**Eine Zeile je verwendbarem Token.** Mehrere Einsatzzwecke teilen sich die Zelle „Verwendung“. Eigenständig verwendbare Tokens bleiben auch bei gleichem Farbwert unterscheidbar. Das [vereinbarte Tabellenformat](Foundations-Tabellen.md) gilt auch für neue Kategorien.

Farben und Typografie benennen die verfügbaren Farbwerte und Textstile. Raster und Abstände beschreiben Maße für die Anordnung der Elemente. Radien, Konturen und Schatten beschreiben die Form und Abgrenzung von Flächen. Jede Kategorie ist ein separat abrufbarer Abschnitt auf derselben Seite.

### Gestaltungsregeln

Hier stehen Entscheidungen, die mehrere Elemente oder deren Verhältnis betreffen. Eine konkrete Regel und eine passende visuelle Referenz stehen beieinander. Eine kurze Begründung hilft dort, wo sie die Entscheidung verständlicher macht. Ein Gegenbeispiel lohnt sich nur, wenn es eine konkrete Verwechslung auflöst.

| Abschnitt | Frage, die dort beantwortet wird |
|---|---|
| Folienformat und Satzspiegel | Welcher Bereich der Folie steht für den Inhalt zur Verfügung? |
| Visuelle Hierarchie | Was soll zuerst ins Auge fallen und was ordnet sich unter? |
| Typografie und Textgestaltung | Wie spielen Überschrift, Fließtext und Quellenangabe zusammen? |
| Ausrichtung und Abstände | Welche Elemente teilen eine Kante und wie werden Gruppen sichtbar? |
| Bildsprache | Welche Motive und Bildausschnitte passen zur Aussage und zur Marke? |
| Ikonografie | Wie werden Icons im Verhältnis zu Text und anderen Icons eingesetzt? |
| Markenanwendung | Wo und mit welchem Freiraum erscheint das Logo auf der Folie? |
| Umgang mit Platzmangel | Welche Anpassungen sind bei langen Inhalten erlaubt und wann ist eine andere Komposition nötig? |

**Wohin gehört eine Farbregel?** Die Angabe „Kleine Akzente und Markierungen“ steht beim Farbtoken unter „Verwendung“. Ein eigener Abschnitt „Farbverwendung“ würde sie wiederholen. Gibt es eine belegte Vorgabe für das Zusammenspiel mehrerer Farben, erhält sie bei Bedarf den Abschnitt „Farbkombinationen und Kontraste“. Gilt eine Vorgabe ausschließlich für die Überschrift, steht sie auf der Seite dieser Komponente.

## 03 Komponenten · Was kann ich einzeln einsetzen?

Eine Komponente ist ein wiederverwendbares Element mit einer eigenen Aufgabe. Sie kann Tokens und weitere Komponenten verwenden. Die Überschrift verwendet zum Beispiel den Textstil `heading-lg`. Wie Überschrift und Unterzeile angeordnet sind, legt der Titelblock fest.

| Gruppe | Warum die Elemente zusammengehören |
|---|---|
| Typografische Elemente | Überschrift und Fließtext gliedern Aussagen. Eine Aufzählung bündelt einzelne Punkte, ein Zitat übernimmt einen Wortlaut und die Quellenangabe nennt die Herkunft. |
| Grafische Elemente | Icon, Bild und Illustration vermitteln Inhalte visuell. Die Trennlinie gliedert Flächen, das Logo kennzeichnet die Marke. Hier steht, wie man das jeweilige Element einsetzt. |
| Inhaltsbausteine | Ein Inhaltscontainer bündelt einen Inhalt, ein Hinweis hebt ihn hervor, eine Kennzahl verbindet Zahl und Bedeutung. Ein Prozessschritt beschreibt eine Station, ein Label ordnet einem Inhalt eine Kategorie zu. |
| Datenvisualisierung | Eine Tabelle unterstützt genaues Nachschlagen, ein Balkendiagramm den Größenvergleich, ein Liniendiagramm den Verlauf und ein Kreisdiagramm Anteile eines Ganzen. |
| Folienelemente | Seitenzahl, Kapitelkennzeichnung und Fortschrittsanzeige zeigen, wo sich das Publikum in der Präsentation befindet. |

**Aufbau einer Komponentenseite**

1. **Vorschau und Verwendung** zeigen das gerenderte Element und erklären, wofür es gedacht ist.
2. **Varianten und Eigenschaften** zeigen, welche Ausführungen es gibt und was sich einstellen lässt. Eine Variante ist eine andere Ausführung einer Komponente oder Komposition mit derselben Funktion. Eine Überschrift mit und ohne Nummer gehört auf dieselbe Seite.
3. **Gestaltungsregeln und Implementierungsbeispiel** erklären Besonderheiten der Komponente und zeigen den funktionierenden HTML-Einsatz. Übergreifende Gestaltungsregeln lassen sich direkt verlinken.
4. Der Abschnitt **Verwendet in** führt bei Bedarf zu den Kompositionen, die diese Komponente einsetzen.

## 04 Kompositionen · Wie gehören die Elemente zusammen?

Eine Komposition ordnet Komponenten und weitere Kompositionen an. Ein Folienbereich umfasst einen Teil der Folie. Eine vollständige Folie umfasst die gesamte Fläche und ist die größte Komposition in Thea. Die erste Entscheidung ist der Umfang. Wer nur den mittleren Bereich einer Folie ändert, soll deren Kopf und Fuß erhalten können. Wer eine neue Folie baut, kann direkt eine vollständige Vorlage wählen.

### Folienbereiche

| Bereich | Was die Anordnung leistet |
|---|---|
| Titelblock | Ordnet etwa Kapitelkennzeichnung, Überschrift und Unterzeile einander zu. |
| Fußzeile | Verbindet wiederkehrende Angaben wie Quelle, Logo und Seitenzahl. |
| Bild-Text-Kombination | Legt fest, wie Bild und erklärender Text einander zugeordnet sind. |
| Raster mit Inhaltscontainern | Ordnet mehrere Inhaltscontainer mit einer gemeinsamen Ausrichtung und Verteilung an. |
| Kennzahlenreihe | Ermöglicht einen schnellen Blick auf mehrere vergleichbare Kennzahlen. |
| Prozesskette | Verbindet einzelne Prozessschritte und macht ihre Reihenfolge sichtbar. |
| Vergleichsbereich | Stellt Eigenschaften mehrerer Alternativen entlang derselben Kriterien gegenüber. |

### Vollständige Folien

Hier entscheidet die kommunikative Absicht. Eine vollständige Vorlage berücksichtigt auch die verfügbare Fläche und die für diesen Folientyp vorgesehenen Rahmenelemente.

| Gruppe | Auswahl innerhalb der Gruppe |
|---|---|
| Orientierung | Die Titelfolie eröffnet die Präsentation, die Agenda zeigt den Ablauf, der Kapiteltrenner markiert einen Übergang und die Abschlussfolie beendet die Präsentation. |
| Informationen vermitteln | Eine Textfolie trägt zusammenhängenden Text. Die Bild-Text-Folie verknüpft ihn mit einem Motiv. Eine Übersicht bündelt Punkte, die Übersicht mit Inhaltscontainern gibt jedem Punkt eine eigene Fläche. |
| Zusammenhänge erklären | Der Prozess zeigt eine Abfolge, der Zeitverlauf eine zeitliche Entwicklung, der Vergleich gemeinsame Kriterien und die Hierarchie Über- und Unterordnung. |
| Aussagen hervorheben | Die Kernaussage betont einen Gedanken, die Zitatfolie den Wortlaut einer Person und die Kernaussage mit Belegen das Verhältnis von These und Begründung. |
| Daten vermitteln | Die Kennzahlenübersicht verdichtet Ergebnisse, die Diagrammfolie macht ein Muster sichtbar und die Tabellenfolie ermöglicht das Nachschlagen genauer Werte. |

**Aufbau einer Kompositionsseite**

1. **Vorschau und Verwendung** zeigen die Anordnung und erklären, welche Aussage sie unterstützt.
2. **Inhaltsanforderungen und Aufbau** nennen die benötigten Felder, dokumentierte Textmengen oder Anzahlen und verlinken die enthaltenen Komponenten und Kompositionen.
3. **Varianten und Anpassungsmöglichkeiten** erklären, welche Teile austauschbar sind. Bei relevanten Einschränkungen hilft ein direkter Verweis auf eine geeignete Alternative. Für unbekannte Grenzen bleibt die Angabe offen.
4. Das **Implementierungsbeispiel** zeigt die befüllte Vorlage mit realistischem Inhalt.

So könnte eine Titelfolie einen Titelblock, ein Logo und eine Fußzeile verbinden. Wer nur den Titelblock austauscht, kann die übrigen Elemente unverändert lassen.

## So arbeitet die KI mit dem System

**Progressive Disclosure** heißt hier, dass die KI direkt die passende Seite aufruft und weitere Details nur dann lädt, wenn noch eine Entscheidung offen ist.

| Auftrag | Sinnvoller Zugriff |
|---|---|
| „Baue eine Folie mit fünf Vorteilen.“ | Index → Übersicht → Inhaltsanforderungen und Beispiel. Passt die Vorlage, setzt sie die Gestaltung bereits um. |
| „Ändere nur die Anordnung von Überschrift und Unterzeile.“ | Bestehende Folie → Titelblock → verfügbare Varianten. Logo und Fußzeile bleiben erhalten. |
| „Die Überschrift läuft über.“ | Lokale Vorgabe der Vorlage prüfen, bei Bedarf „Umgang mit Platzmangel“ nachladen. Eine erlaubte Variante ausprobieren und erneut rendern. |
| „Nimm Konturen auf.“ | Vorhandene Foundation-Tabellen prüfen. Die Anleitung für neue Kategorien in [Foundations-Tabellen.md](Foundations-Tabellen.md) anwenden. |

**Für die spätere Umsetzung.** Gib jeder Seite und jedem einzeln benötigten Abschnitt ein stabiles Ziel. Der Abruf soll nur den angeforderten Inhalt samt notwendiger Erklärung liefern. Ein Sprunglink auf einer langen HTML-Seite steuert die sichtbare Position. Wie viel Text die KI erhält, entscheidet der Abruf selbst. Der Index und die Detailseiten sollten auf dieselben Daten zugreifen.

**Für die Prüfung.** Prüfe zuerst die konkrete Aufgabe, etwa ob alle fünf Vorteile mit ihren Überschriften enthalten sind. Prüfe danach die gerenderte Folie auf Überlauf, unbeabsichtigte Überlagerungen und Lesbarkeit. Beurteile die visuelle Hierarchie im Gesamtbild.

**Rolle der Skills.** Skills beschreiben die Arbeitsabläufe für das Erstellen, Prüfen und Pflegen. Sie nutzen die Begriffe aus dem Glossar im Index. Der Abruf `node storybook/scripts/read.mjs glossar` liefert die Definitionen, das Beispiel und die weiteren Bezeichnungen. Tokens, Gestaltungsregeln, Komponenten und Kompositionen bleiben in der Bibliothek. Automatische Prüfungen können messbare Vorgaben wie Überlauf kontrollieren. Diese Abläufe brauchen keinen eigenen Navigationsbereich.

## Wie der Baum weiterwächst

Bei einem neuen Fund aus Figma oder der PDF zuerst die vorhandene Seite suchen. Eine neue Variante gehört auf die bestehende Seite. Eine neue, eigenständig verwendbare Funktion bekommt eine Komponentenseite. Eine wiederverwendbare Anordnung gehört zu den Kompositionen. Neue Inhalte in einer vorhandenen Komposition bleiben in der jeweiligen Präsentation.

Ein Textstil liegt unter **Typografie**, die Überschrift unter **Komponenten**, der Titelblock in der Gruppe **Folienbereiche** und die Titelfolie in der Gruppe **Vollständige Folien**. Die mit Titel und Datum des nächsten Workshops befüllte Folie bleibt in der konkreten Präsentation.

Halte beide Bäume bei Änderungen der Gliederung synchron. Ein weiterer Eintrag innerhalb einer bestehenden Gruppe verändert nur den vollständigen Baum. Deckt eine Vorlage mehrere Beispiele als Varianten ab, genügt eine gemeinsame Seite.
