---
id: scheduled-trigger
title: Zeitgesteuerter Auslöser
description: "Plane Szenen in Gladys Assistant monatlich, wöchentlich, täglich, in Intervallen oder an einem bestimmten Tag – für eine vollständig zeitgesteuerte Hausautomation."
sidebar_label: Zeitgesteuerter Auslöser
---

In der Hausautomation möchte man häufig eine Szene zeitlich planen: jeden Tag? Einmal am Tag? Einmal pro Woche? Einmal im Monat? Alle 15 Minuten?

Gladys bietet einen Auslöser, mit dem du die Ausführung einer Szene zeitlich planen kannst.

Es gibt 6 Arten der Zeitplanung:

- Jeden Monat
- Jede Woche
- Jeden Tag
- In Intervallen
- An einem bestimmten Tag
- Zeitfenster

Schauen wir uns die verschiedenen Optionen an:

## Jeden Monat

Mit diesem Auslöser planst du die Ausführung einer Szene jeden Monat an einem bestimmten Tag des Monats.

Das ist zum Beispiel praktisch, wenn du eine Szene an jedem 1. des Monats ausführen möchtest.

![Monatlich geplante Szene](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-every-month.jpg)

## Jede Woche

Mit diesem Auslöser kannst du eine Szene an bestimmten Wochentagen zu einer bestimmten Uhrzeit ausführen lassen.

Er ist wahrscheinlich der am häufigsten genutzte Auslöser, da du damit beliebige Elemente deiner „Tagesroutine“ einrichten kannst.

Wenn du an jedem Wochentag (Montag bis Freitag) um 7 Uhr mit einer eigenen Szene aufwachen möchtest, sieht deine Szene so aus:

![Wöchentlich geplante Szene](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-every-week.jpg)

## Jeden Tag

Mit diesem Auslöser startest du eine Szene jeden Tag zu einer bestimmten Uhrzeit.

Praktisch für alle wiederkehrenden Aufgaben, die an jedem Wochentag anfallen.

![Täglich geplante Szene](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-every-day.jpg)

## Intervall

Dieser Auslöser ist etwas Besonderes. Damit planst du eine Szene nicht nach „Tag“, sondern in einem bestimmten Intervall (z. B. alle 30 Sekunden, alle 15 Minuten, jede Stunde).

Beispiel:

![Im Intervall geplante Szene](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-interval.jpg)

## An einem bestimmten Datum

Mit diesem Auslöser planst du deine Szene an einem bestimmten Tag zu einer bestimmten Uhrzeit.

Beispiel: 4. Juni 2020 um 14:00 Uhr.

![An einem bestimmten Datum geplante Szene](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-specific-day.jpg)

## Zeitfenster

Seit Gladys 5.3.1 startet dieser Auslöser die Szene **zu Beginn und am Ende jedes Zeitfensters** eines Wochenplans. Eine einzige Szene genügt, um ein Gerät morgens einzuschalten und abends auszuschalten, statt zwei Szenen von Hand synchron zu halten.

![Der Auslöser „Zeitfenster“](../../../../../static/img/articles/gladys-assistant-5-3-1/04-time-ranges-de.webp)

- **Tage**: Wähle die Wochentage, für die der Zeitplan gilt. Mindestens ein Tag muss ausgewählt bleiben. Die Tage gelten für alle Zeitfenster des Auslösers: Für andere Tage (Wochentage und Wochenende) fügst du der Szene einen zweiten Auslöser „Zeitfenster“ hinzu.
- **Zeitfenster**: Verwende „Zeitfenster hinzufügen“ und lege dann „Beginn“ und „Ende“ fest. Die „Dauer“ wird für dich berechnet. Ein Zeitfenster, das vor seinem Beginn endet, geht über Mitternacht und zeigt „+1T“ an: Die Tage gelten für den Beginn, ein am Montag von 22:00 bis 06:00 Uhr eingestelltes Zeitfenster läuft also bis Dienstag 06:00 Uhr.
- **Beim Start von Gladys neu auswerten**: Wenn aktiviert, läuft die Szene beim Start von Gladys zusätzlich einmal, mit dem tatsächlichen Zustand des Zeitplans. Nach einem Stromausfall nehmen deine Geräte wieder den richtigen Zustand an.

Ein Zeitfenster ist von seinem Beginn (eingeschlossen) bis zu seinem Ende (ausgeschlossen) aktiv, zwei aufeinanderfolgende Zeitfenster (10:00 bis 12:00, dann 12:00 bis 14:00) lassen also keine Lücke. Gladys speichert die Szene nicht, wenn ein Zeitfenster unvollständig ist, wenn es zur selben Uhrzeit beginnt und endet oder wenn der Auslöser gar kein Zeitfenster hat.

Die Szene läuft an jeder Grenze, muss aber wissen, an welcher: Verwende die [Bedingung Zeitplan](/de/docs/scenes/time-range-condition) in einem „Wenn… Dann… Sonst“-Block. „Wir befinden uns in einem Zeitfenster“ ist zu einem Beginn wahr, also schaltet „Dann“ das Gerät ein und „Sonst“ am Ende aus.
