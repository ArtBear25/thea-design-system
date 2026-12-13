---
name: design-system-maintenance
description: >-
  Baue das Thea-Design-System für HTML-Präsentationen im Dialog auf und pflege es
  bei jeder weiteren Befüllung. Verwende diesen Skill für den Abgleich von Figma,
  PDF und HTML mit dem Storybook, für das Ergänzen, Korrigieren, Umbenennen,
  Zusammenführen und Ablösen von Tokens, Gestaltungsregeln, Komponenten und Kompositionen
  sowie für die Prüfung ihrer Verweise. Bei einer reinen Prüfung nur berichten.
  Das Erstellen einer einzelnen Präsentation allein löst keine Systempflege aus.
---

# Design System Maintenance

Arbeite an der gemeinsamen Bibliothek in `storybook/bibliothek/`. Die Gestaltung des Handbuchs, die Beispiele im Glossar und im Baumdiagramm sowie die Testdaten sind keine Vorgaben für die Präsentationen. Ändere die vier Referenzdokumente nur bei ausdrücklichem Auftrag.

## 1. Den Einstieg wählen

- **Prüfen, vergleichen oder ableiten.** Zeige die relevanten Fundstellen, Unterschiede zum Bestand, deine Empfehlung und offene Entscheidungen im Chat. Beende einen reinen Prüfauftrag hier, ohne etwas einzutragen.
- **Erstmals befüllen.** Beginne bei den Tokens. Ordne ausgewählte Figma-Variablen beim Übernehmen den passenden Tokens zu. Gehe nach Abstimmung weiter zu Gestaltungsregeln, Komponenten und schließlich Kompositionen. Arbeite an der gewählten Kategorie, etwa Typografie. Auf Wunsch kannst du eine Kategorie überspringen, vorziehen oder erneut aufgreifen. Eine vollständige Beispielfolie kann schon jetzt als Quelle dienen. Übernimm daraus nur den vereinbarten Teil.
- **Ergänzen oder pflegen.** Steige direkt bei der betroffenen Stelle ein. Ein Auftrag zu einem Titelblock erfordert keinen neuen Durchlauf durch die Foundations. Für eine neue Variante gelten dieselben Schritte wie für die erste Übernahme.

Nutze vom Projektstamm aus `node storybook/scripts/read.mjs ZIEL`. Der `index` ist das Inhaltsverzeichnis. Verwende für alle Arbeiten die Begriffe aus `glossar`. Lies diesen kurzen Abruf, wenn dir die aktuelle Fassung fehlt. Ordne abweichende Bezeichnungen aus den Quellen den dort festgelegten Namen zu. Behalte technische IDs und Tokennamen bei.

| Gesucht | Ziel |
|---|---|
| Orientierung und Begriffe | `index`, `aufbau` oder `glossar` |
| Token oder Gestaltungsregel | `tokens` oder `regeln`, dann die einzelne ID, etwa `typografie` oder `platzmangel` |
| Komponente oder Komposition | `uebersicht` oder `anwendungsfaelle`, dann `ID/verwendung` oder `ID/varianten`. Bei Komponenten auch `ID/eigenschaften`, bei Kompositionen `ID/aufbau`. |
| Eingaben für eine konkrete Verwendung | `ID/daten` zeigt Standardwerte und wählbare Varianten. Übergib eigene Inhalte als JSON-Objekt an `ID/beispiel`. |
| Auswirkungen einer Änderung | Bei Komponenten und Kompositionen `ID/bezuege` und `ID/verwendet-in`, bei einem Token `KATEGORIE/Tokenname`, bei Gestaltungsregeln die ID des Abschnitts. |

Kennst du die ID, überspringe die Suche. Lade HTML mit `ID/beispiel` erst bei Bedarf. Lies für Dateiformat und Befehle den passenden Abschnitt der [Kurzanleitung](../../../storybook/README.md).

## 2. Den Umfang der Übernahme abstimmen

1. Prüfe nur die relevanten Ausschnitte. Benenne die PDF-Seite, den Figma-Knoten oder die HTML-Datei mit Element. Lege für die betroffenen Eigenschaften einzeln fest, was ausdrücklich gilt, was nur als Vorbild dient und was unklar bleibt. Fehlender Zugriff ist eine Lücke, keine Gestaltungsentscheidung.
2. Suche die bestehende Funktion auch unter anderen Namen und Varianten. Vergleiche Quelle, Aufgabe, Inhalt, Aussehen und Verhalten mit dem Bestand. Bei identischer Übernahme belasse den Eintrag unverändert. Unterscheide neue Informationen von einer Korrektur des Bestehenden.
3. Stimmen Quellen und bisherige Festlegungen nicht überein, zeige die konkreten Folgen der möglichen Auslegungen. Frage nur nach der Entscheidung, die noch fehlt. Weder das neueste Beispiel noch das Dateiformat haben automatisch Vorrang.
4. Trenne Funde zum Vergleich von beauftragten Änderungen. Liegt die Übernahme schon eindeutig fest, führe sie im freigegebenen Umfang aus. Bei offener Auswahl zeige einen konkreten Vorschlag im Chat und warte mit der betroffenen Änderung auf die Entscheidung. Lege keine Entwürfe im Bestand an.

## 3. An der richtigen Stelle ändern

| Reichweite | Ort und Vorgehen |
|---|---|
| Einmaliger Inhalt oder Sonderfall | In der jeweiligen Präsentation belassen. Nur bei entsprechendem Auftrag dort bearbeiten. |
| Wert oder Textstil | Eine Zeile je verwendbarem Token. Alle Einsätze in `Verwendung` bündeln. Gleichwertige, eigenständig benannte Tokens getrennt halten. Für neue Tabellen das [Tabellenformat](../../../Foundations-Tabellen.md) beachten. |
| Verhältnis mehrerer Elemente | Passenden Regelabschnitt wählen. Regel und visuelle Referenz zusammen zeigen, soweit belegt. Ein Gegenbeispiel nur bei konkreter Verwechslungsgefahr ergänzen. |
| Variante | Bestehende Variante anpassen oder auf derselben Seite ergänzen. Besonderheiten der Komponente oder Komposition dort beschreiben. |
| Eigenständige Funktion | Komponente nach der Aufgabe einordnen. Vorhandene Teile wiederverwenden. |
| Wiederverwendbare Anordnung | Die Komposition als Folienbereich oder vollständige Folie einordnen. Vollständige Folien nach ihrer Aussage gruppieren. Inhalte, Aufbau und belegte Grenzen festhalten. Unbekannte Grenzen offenlassen. |

**Wiederverwenden und erweitern.** Probiere zuerst die vorhandenen Felder und Varianten. Übergib Inhalte unter der ID des eingebundenen Eintrags. Bei Wiederholungen erhält die ID eine Liste. Bleibt ein wiederkehrender Bedarf offen, benenne die konkrete Lücke und ergänze im vereinbarten Umfang ein Feld oder eine Variante am selben Eintrag. Erhalte bestehende Aufrufe und prüfe sie zusammen mit der neuen Variante. Das [Beispiel in der Kurzanleitung](../../../storybook/README.md#eine-komponente-mit-unterschiedlichen-inhalten-einsetzen) zeigt die Syntax.

**Beispiel für mehrere Runden.** Eine Titelfolie aus Figma zeigt eine nummerierte Überschrift über einer Unterzeile. Übernimm zuerst nur den vereinbarten Textstil als Token. Ergänze später die Nummer als Variante der Überschrift. Ist nur die Anordnung der beiden Komponenten gefragt, übernimm sie als Titelblock. Die vollständige Folie mit Logo und Fußzeile bleibt im Vorbild. Aus einer kurzen Überschrift folgt keine Höchstlänge.

**Spätere Korrektur.** Wenn auch eine Kapitelkennzeichnung den Farbtoken der Nummer verwendet, prüfe beide Verwendungen. Soll sich nur die Farbe der Nummer in der Überschrift ändern, passe die Zuordnung an dieser Variante an. Erhalte den gemeinsamen Farbtoken. Prüfe den Titelblock auf der Titelfolie und die Kapitelkennzeichnung als Gegenprobe.

## 4. Verweise erhalten und Ergebnis prüfen

- Bearbeite die Quelldaten am Eintrag. Daraus entstehen Übersichten, Seitenleiste, Synonyme und Rückverweise. Bei einer Umbenennung bleiben Datei und ID gleich. Übernimm den alten Begriff als Synonym, falls er weiterhin zur Suche dienen soll. Ändert sich ein Grundbegriff, pflege ihn zentral in `storybook/src/library.mjs`. Gleiche Storybook, Kurzanleitung, diesen Skill und die vier Referenzdokumente mit `glossar` ab. Melde Widersprüche außerhalb des Änderungsauftrags.
- Vor Zusammenführung, Ablösung oder Entfernung verfolge die Rückverweise bis zu den betroffenen Folien. Prüfe auch Alternativen, Synonyme und direkte Nennungen in den Quelldaten. Bei mehrdeutigem Ersatz kläre die Zuordnung. Überführe benötigte Varianten und Begriffe, stelle Verweise und HTML um und entferne den alten Eintrag erst im vereinbarten Umfang. Bei geänderten Tokennamen müssen alle betroffenen Bindungen mitziehen.
- Führe in `storybook/` die Prüfungen `npm run check` und `npm test` aus. Rufe die geänderte Stelle und ihre Verknüpfungen in beide Richtungen ab. Prüfe bei geänderten Seiten oder Beispielen die gerenderte Vorschau samt betroffenen Kompositionen auf Inhalt, Überlauf, Überlagerungen, Lesbarkeit und Hierarchie. Kontrolliere bei Änderungen der Navigation auch den statischen Build mit `npm run build`.
- Melde knapp, was übernommen, bewusst ausgelassen und geprüft wurde und was offen ist. Halte nach der vereinbarten Kategorie für Korrekturen an. Beginne die nächste Kategorie erst auf Wunsch.
