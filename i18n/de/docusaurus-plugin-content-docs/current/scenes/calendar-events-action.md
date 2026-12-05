---
id: calendar-events-action
title: Kalenderereignisse abrufen
description: "Nutze die Aktion „Kalenderereignisse abrufen“ in einer Szene von Gladys Assistant, um die Ereignisse von heute, morgen oder der nächsten Stunden abzurufen."
sidebar_label: Kalenderereignisse
---

Diese Aktion ruft die Ereignisse deiner freigegebenen Kalender für einen Zeitraum ab und gibt sie als Variablen an die nächsten Aktionen der Szene weiter: ein fertiger Satz, eine detaillierte Liste, die Anzahl der Ereignisse und die Rohliste. Perfekt für eine Morgenansage auf einem Lautsprecher. Sie ist seit Gladys 4.86 verfügbar.

Du findest sie in der Aktionsauswahl in der Kategorie „Erweitert“ unter dem Namen „Kalenderereignisse abrufen“.

## Felder

- **Suche in den folgenden freigegebenen Kalendern**: die Kalender, die durchsucht werden. Es werden nur freigegebene Kalender angezeigt. Siehe [Kalender](/de/docs/using-gladys/calendar).
- **Ereignisse abrufen**: der Zeitraum.
  - „Heute“: vom Beginn bis zum Ende des aktuellen Tages.
  - „Morgen“: vom Beginn bis zum Ende des morgigen Tages.
  - „In den nächsten X Stunden“: ab jetzt, für die unter „Anzahl der Stunden“ eingegebene Anzahl Stunden (eine ganze Zahl, mindestens 1).
- **Wenn kein Ereignis gefunden wird**: „Szene fortsetzen“ (Standard) oder „Szene stoppen“.

Ein Ereignis wird zurückgegeben, wenn es im Zeitraum **beginnt**: Ein Ereignis, das vor dem Beginn des Zeitraums begonnen hat, wird nicht zurückgegeben. Die Tage werden in der in Gladys eingestellten Zeitzone berechnet.

## Erzeugte Variablen

| Variable | Inhalt |
| --- | --- |
| Satz mit der Zusammenfassung der Ereignisse | Die Ereignisse durch Kommas getrennt, mit Startzeit, zum Beispiel `Zahnarzt um 14:30, Besprechung um 16:00`. Ganztägige Ereignisse zeigen nur ihren Namen. |
| Detaillierte Liste der Ereignisse (eine Zeile pro Ereignis) | Eine Zeile pro Ereignis, beginnend mit `- `, mit dem Ort in Klammern, falls vorhanden. |
| Anzahl der Ereignisse | Die Anzahl der gefundenen Ereignisse. |
| Rohe Liste der Ereignisse | Die Liste der Ereignisse als Daten (Name, Ort, Beschreibung, Beginn, Ende). In einer Nachricht nicht lesbar: Verwende für eine Nachricht die anderen Variablen. |

Die Uhrzeiten in den Sätzen sind in der Sprache des Benutzers geschrieben, der den Kalender erstellt hat.

Siehe [Szenenvariablen](/de/docs/scenes/variables), um sie in den nächsten Aktionen einzufügen.

## Beispiel: jeden Morgen den Tag auf einem Lautsprecher ansagen

1. Auslöser: ein Zeitauslöser, jeden Wochentag um 7:30 Uhr. Siehe [Zeitgesteuerter Auslöser](/de/docs/scenes/scheduled-trigger).
2. Füge eine Aktion „Kalenderereignisse abrufen“ für deinen freigegebenen Kalender hinzu, für „Heute“, mit „Wenn kein Ereignis gefunden wird“ auf „Szene stoppen“.
3. Füge eine Aktion „Auf einem Lautsprecher sprechen“ mit einem Text wie „Du hast“ + der Variable „Anzahl der Ereignisse“ + „Termine heute:“ + der Variable „Satz mit der Zusammenfassung der Ereignisse“ hinzu. Drücke `{{` im Textfeld, um die Variablen einzufügen. Siehe [Auf einem Lautsprecher sprechen](/de/docs/scenes/play-notification-action).

Du kannst diese Aktion auch als Bedingung in einem Block [„Bedingung: Wenn...dann...sonst...“](/de/docs/scenes/if-then-else-action) verwenden: Bei „Szene stoppen“ läuft der Zweig „Sonst“, wenn es kein Ereignis gibt.

## Grenzen

- In der Liste stehen nur **freigegebene** Kalender zur Verfügung.
- Ereignisse, die vor dem Zeitraum begonnen haben (zum Beispiel eine bereits laufende Besprechung), werden nicht zurückgegeben. Um zu prüfen, ob gerade ein Ereignis läuft, siehe [Bedingung für Kalenderereignisse](/de/docs/scenes/calendar-event-is-running-condition).
- „Szene stoppen“ ohne Ereignis stoppt die ganze Szene (außerhalb eines Blocks „Wenn... dann... sonst...“).
