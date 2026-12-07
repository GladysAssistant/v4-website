---
id: time-range-condition
title: Bedingung Zeitplan
description: "Nutze die Bedingung Zeitplan in Gladys Assistant, um zu wissen, ob eine Szene innerhalb oder außerhalb ihrer Zeitfenster liegt, und steuere ein Gerät mit einer Szene."
sidebar_label: Bedingung Zeitplan
---

Diese Bedingung gehört zum Typ „Zeitfenster“ des [zeitgesteuerten Auslösers](/de/docs/scenes/scheduled-trigger), verfügbar seit Gladys 5.3.1. Der Auslöser führt die Szene am Anfang und am Ende jedes Zeitfensters aus. Die Bedingung sagt der Szene, auf welcher Seite des Zeitplans sie sich befindet, sodass eine einzige Szene ein Gerät am Anfang eines Zeitfensters einschalten und an dessen Ende ausschalten kann.

In der Aktionsauswahl findest du sie in der Kategorie „Bedingungen“ unter dem Namen „Zeitplan“.

## Voraussetzungen

Eine Szene mit einem zeitgesteuerten Auslöser vom Typ „Zeitfenster“. Du wählst die Tage und fügst ein oder mehrere Zeitfenster mit Anfang und Ende hinzu. Ein Zeitfenster kann über Mitternacht gehen (angezeigt als „+1d“).

Ohne einen solchen Auslöser stoppt die Bedingung die Szene bei jeder Ausführung, und der Editor zeigt eine Warnung: „Diese Szene hat keinen geplanten Auslöser „Zeitfenster“: Diese Bedingung wird sie jedes Mal stoppen.“

## Feld

**Nur fortfahren, wenn**:

- „Wir befinden uns in einem Zeitfenster“ (Standard): Die Szene läuft weiter, wenn die aktuelle Minute von einem der Zeitfenster der Szene abgedeckt ist.
- „Wir befinden uns außerhalb der Zeitfenster“: Die Szene läuft weiter, wenn sie nicht abgedeckt ist.

Andernfalls stoppt die Szene bei dieser Aktion.

## In einem Wenn / Dann / Sonst-Block verwenden

Für sich allein stoppt die Bedingung die Szene. Üblich ist die Verwendung in einem [Wenn… Dann… Sonst](/de/docs/scenes/if-then-else-action)-Block: Der „Dann“-Teil läuft, wenn wir in einem Zeitfenster sind (Gerät einschalten), der „Sonst“-Teil andernfalls (ausschalten).

## Beispiel

Eine Heizungssteckdose nach einem Wochenzeitplan:

1. Auslöser: zeitgesteuerter Auslöser „Zeitfenster“, Montag bis Freitag, Zeitfenster 06:30 bis 08:00 und 18:00 bis 22:30.
2. Aktion: ein Block „Wenn… Dann… Sonst“ mit der Bedingung „Zeitplan“ auf „Wir befinden uns in einem Zeitfenster“.
3. „Dann“: den Schalter der Heizung einschalten. „Sonst“: ausschalten.

Um 06:30 läuft die Szene und schaltet die Heizung ein, um 08:00 läuft sie erneut und schaltet sie aus, und so weiter.

## Wie die Antwort berechnet wird

- Ein Zeitfenster beginnt zu seiner Startzeit (eingeschlossen) und endet zu seiner Endzeit (ausgeschlossen): Zwei aufeinanderfolgende Zeitfenster, 10:00 bis 12:00 und dann 12:00 bis 14:00, lassen weder eine Lücke noch eine Überlappung.
- Wird die Szene von einem ihrer eigenen Zeitfenster-Jobs gestartet, vertraut die Bedingung etwa eine Minute lang der Grenze, die ausgelöst hat. Danach (hinter einer Aktion „Warten“ oder in einer Schleife) und wenn die Szene anders gestartet wird (von Hand, durch einen anderen Auslöser, durch eine andere Szene), berechnet sie die Antwort aus allen Zeitfenstern der Zeitfenster-Auslöser der Szene zur aktuellen Zeit.
- Bei einem Zeitfenster über Mitternacht gelten die Tage für den Anfang: Ein Zeitfenster von 22:00 bis 06:00, am Montag eingestellt, läuft von Montag 22:00 bis Dienstag 06:00.

Die Bedingung erzeugt keine [Variable](/de/docs/scenes/variables).

## Grenzen

- Die Bedingung kennt nur die Zeitfenster der Szene, in der sie steht.
- Mehrere Auslöser derselben Szene werden alle berücksichtigt: Lege pro unterschiedlicher Tagesauswahl einen Auslöser an (zum Beispiel Wochentage und Wochenende).
