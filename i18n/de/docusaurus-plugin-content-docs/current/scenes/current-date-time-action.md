---
id: current-date-time-action
title: Datum und Uhrzeit abrufen
description: "Nutze die Aktion „Datum und Uhrzeit abrufen“ in einer Szene von Gladys Assistant, um Datum, Uhrzeit und Zeitstempel in den folgenden Aktionen zu verwenden."
sidebar_label: Aktuelles Datum und Uhrzeit
---

Diese Aktion ruft das aktuelle Datum und die aktuelle Uhrzeit ab, damit du sie in den nächsten Aktionen der Szene verwenden kannst: in einer Nachricht, in einer Berechnung oder zum Vergleich mit einem früher gespeicherten Datum.

Du findest sie in der Aktionsauswahl in der Kategorie „Erweitert“ unter dem Namen „Datum und Uhrzeit abrufen“.

## Feld

- **Genauigkeit**: „Sekunde“, „Minute“ (Standard), „Stunde“ oder „Tag“. Alle Variablen der Aktion werden auf diese Genauigkeit abgeschnitten. Wähle „Sekunde“, wenn du für eine Berechnung einen exakten Zeitstempel benötigst.

## Erzeugte Variablen

Datum und Uhrzeit liegen in der in Gladys eingestellten Zeitzone, nicht in der des Servers.

| Variable | Inhalt | Beispiel mit der Genauigkeit „Minute“ |
| --- | --- | --- |
| Aktuelles Datum und Uhrzeit | Datum und Uhrzeit | `2026-12-05 14:32` |
| Aktuelles Datum | Datum, `JJJJ-MM-TT` | `2026-12-05` |
| Aktuelle Uhrzeit | Uhrzeit | `14:32` |
| Aktueller Zeitstempel | Unix-Zeitstempel in Sekunden, in einer Berechnung verwendbar | eine Zahl |

Die Uhrzeit folgt der gewählten Genauigkeit: `14:32:10` mit „Sekunde“, `14:00` mit „Stunde“. Mit der Genauigkeit „Tag“ besteht die Variable für Datum und Uhrzeit nur aus dem Datum, und die Uhrzeit ist `00:00`.

Siehe [Szenenvariablen](/de/docs/scenes/variables), um sie in den nächsten Aktionen einzufügen.

## Beispiel: wie lange die Tür schon offen ist

Du möchtest wissen, vor wie vielen Minuten die Tür geöffnet wurde.

1. Füge eine Aktion „Datum und Uhrzeit abrufen“ mit der Genauigkeit „Sekunde“ hinzu.
2. Ziehe in einer Aktion „Eine Variable definieren“ vom Typ „Berechnet“ den Zeitstempel der letzten Öffnung (früher in einer Variable oder einem Gerätewert gespeichert) von der Variable „Aktueller Zeitstempel“ ab und teile durch 60. Siehe [Eine Variable definieren](/de/docs/scenes/set-variable-action) und [mathematische Funktionen](/de/docs/scenes/math-functions).
3. Verwende das Ergebnis in einer Aktion „Nachricht senden“.

## Grenzen

- Die Aktion liefert die Zeit zum Zeitpunkt ihrer Ausführung, nicht die Zeit, zu der die Szene ausgelöst wurde.
- Die Variablen werden abgeschnitten, nicht gerundet: Um 14:32:50 mit der Genauigkeit „Minute“ ist die Uhrzeit `14:32`.
