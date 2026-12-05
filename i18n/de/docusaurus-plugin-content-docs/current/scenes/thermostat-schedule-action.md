---
id: thermostat-schedule-action
title: Zeitplan der Thermostate ändern
description: "Lass ein oder mehrere Thermostate aus einer Gladys-Assistant-Szene einem anderen Wochenzeitplan folgen, zum Beispiel von der Schulzeit zu den Schulferien."
sidebar_label: Zeitplan der Thermostate ändern
---

Diese Aktion lässt Thermostate einem anderen Wochenzeitplan folgen. Typisches Beispiel: Beim Verlassen des Hauses vom Zeitplan der Schulzeit auf den der Schulferien wechseln und bei der Rückkehr wieder zurück. Sie ist seit Gladys 5.3.1 verfügbar.

![Die Aktion „Zeitplan der Thermostate ändern“ in einer Szene](../../../../../static/img/articles/gladys-assistant-5-3-1/03-switch-schedule-de.webp)

## Voraussetzungen

Thermostate und Zeitpläne, die in der [Thermostat-Integration](/de/docs/integrations/thermostat) angelegt wurden. Die Aktion befindet sich in der Kategorie „Geräte & Lichter“ der Aktionsauswahl, unter dem Namen „Zeitplan der Thermostate ändern“.

## Felder

- **Zeitplan** (Pflichtfeld): der Zeitplan, dem die Thermostate folgen sollen. Bei mehreren Häusern steht der Name des Hauses hinter dem Namen jedes Zeitplans.
- **Thermostate** (Pflichtfeld): die Thermostate, die umgestellt werden. Die Liste bleibt leer, bis ein Zeitplan gewählt ist, und bietet nur die Thermostate des Hauses an, zu dem der Zeitplan gehört. Wenn du einen Zeitplan eines anderen Hauses wählst, werden die Thermostate des ersten Hauses aus der Aktion entfernt.

## Was passiert, wenn die Szene läuft

- Jedes ausgewählte Thermostat folgt sofort dem neuen Zeitplan.
- Ein laufender manueller Sollwert wird aufgehoben, ein von Hand ausgeschaltetes Thermostat bleibt jedoch aus.
- Ein Thermostat folgt immer nur einem Zeitplan: Der vorherige wird ersetzt.
- Schlägt es bei einem Thermostat fehl (gelöscht, in ein anderes Haus verschoben), werden die anderen trotzdem umgestellt und die Szene läuft weiter.
- Läuft die Thermostat-Integration nicht, wird nichts geändert und eine Warnung ins Protokoll geschrieben.

Die Aktion erzeugt keine [Variable](/de/docs/scenes/variables).

## Beispiel

Ferien: Eine Szene, die durch einen [Kalendertermin](/de/docs/scenes/calendar-event-is-coming-trigger) namens „Schulferien“ ausgelöst wird, führt „Zeitplan der Thermostate ändern“ mit dem Zeitplan „Schulferien“ und den Thermostaten von Wohnzimmer und Schlafzimmer aus. Eine zweite Szene macht am Ende der Ferien das Gegenteil.

## Grenzen

- Die Aktion ändert, welchem Zeitplan gefolgt wird, nicht den Zeitplan selbst: Zeitpläne legst du in der Thermostat-Integration an und bearbeitest sie dort.
- Um sofort eine Temperatur oder ein Preset zu setzen, nutze die Aktion [Gerätewert setzen](/de/docs/scenes/set-device-value-action) auf dem Thermostat.
