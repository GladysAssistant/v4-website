---
id: if-then-else-action
title: "Bedingung: „Wenn... dann... sonst...“"
description: "Nutze die Aktion „Wenn... dann... sonst...“ in einer Szene von Gladys Assistant, um je nach einer oder mehreren Bedingungen einen anderen Weg zu gehen."
sidebar_label: Wenn... dann... sonst...
---

Mit dieser Aktion folgt eine Szene je nach Bedingung einem anderen Weg: Sind die Bedingungen erfüllt, läuft eine Gruppe von Aktionen, sonst eine andere. Anders als „Nur fortsetzen, wenn“, das die Szene stoppt, wenn die Bedingung nicht erfüllt ist, läuft die Szene nach einem Wenn... dann... sonst...-Block weiter.

Du findest sie in der Aktionsauswahl in der Kategorie „Bedingungen“ unter dem Namen „Bedingung: Wenn...dann...sonst...“.

## Die drei Blöcke

- **Bedingungen**: die Tests, die ausgeführt werden. Mit „Bedingung hinzufügen“ fügst du eine hinzu.
- **Dann**: die Aktionen, die ausgeführt werden, wenn alle Bedingungen erfüllt sind.
- **Sonst**: die Aktionen, die ausgeführt werden, wenn mindestens eine Bedingung nicht erfüllt ist. Dieser Block ist optional: Bleibt er leer, passiert in diesem Fall nichts.

Die Blöcke „Dann“ und „Sonst“ lassen sich einklappen. Eingeklappt zeigen sie die Anzahl ihrer Aktionen.

## Verfügbare Bedingungen

Du kannst folgende Bedingungen hinzufügen:

- Nur fortsetzen, wenn
- Zeitbedingung
- Zeitplan
- Bedingung für EDF-Tempo
- Bedingung für Ecowatt (Frankreich)
- Bedingung zum Strompreis
- Wenn der Alarm im Modus ist
- Bedingung für Kalenderereignisse
- Kalenderereignisse abrufen
- Wenn das Zuhause leer ist / Wenn das Zuhause nicht leer ist

Siehe [Nur fortsetzen, wenn](/de/docs/scenes/continue-only-if-action) und [Zeitbedingung](/de/docs/scenes/time-condition) für die gängigsten.

### UND und ODER

Die Bedingungen des Blocks sind mit UND verknüpft: **Alle** müssen erfüllt sein, damit der Block „Dann“ läuft.

Für ein ODER verwendest du einen einzigen Block „Nur fortsetzen, wenn“ und fügst dort mit der Schaltfläche „+ ODER“ mehrere Bedingungen hinzu.

## Variablen

- Eine Variable, die **vor** dem Block erzeugt wurde (zum Beispiel durch „Gerätewert abrufen“), kann in den Bedingungen und in beiden Zweigen verwendet werden.
- Eine Variable, die von einer Bedingung erzeugt wird (zum Beispiel das Ereignis, das „Bedingung für Kalenderereignisse“ findet), kann in den Zweigen verwendet werden.

Siehe [Szenenvariablen](/de/docs/scenes/variables).

## Beispiel: je nach Temperatur eine andere Aktion

Du möchtest einen Ventilator einschalten, wenn das Wohnzimmer warm ist, und sonst die Rollläden schließen.

1. Füge eine Aktion „Gerätewert abrufen“ hinzu und wähle den Temperatursensor des Wohnzimmers.
2. Füge eine Aktion „Bedingung: Wenn...dann...sonst...“ hinzu.
3. Füge unter „Bedingungen“ ein „Nur fortsetzen, wenn“ hinzu: Die Temperatur liegt über 25 °C.
4. Füge unter „Dann“ eine Aktion „Schalter einschalten“ für den Ventilator hinzu.
5. Füge unter „Sonst“ eine Aktion zum Schließen der Rollläden hinzu.

## Grenzen

- Die Bedingungen werden gleichzeitig ausgewertet, nicht nacheinander. Hängt eine Bedingung von einer Variablen einer anderen Bedingung desselben Blocks ab, verwende zwei verschachtelte Blöcke.
- Ohne Bedingung läuft der Block „Dann“ immer.
- Eine Bedingung, die wegen eines Fehlers fehlschlägt (und nicht, weil sie nicht erfüllt ist), stoppt die Szene.
