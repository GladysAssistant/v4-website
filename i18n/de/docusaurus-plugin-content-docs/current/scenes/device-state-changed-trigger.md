---
id: device-state-changed-trigger
title: Eine Szene auslösen, wenn sich der Zustand eines Geräts ändert
description: "Löse eine Szene in Gladys Assistant aus, wenn sich der Zustand eines Geräts ändert – etwa bei sinkender Temperatur oder wenn ein Licht angeht – mit eigenen Bedingungen."
sidebar_label: Gerätezustand ändert sich
---

Angenommen, du möchtest eine Szene erstellen, die eine bestimmte Aktion ausführt, wenn die Temperatur in einem bestimmten Raum unter 20 °C fällt.

Dafür brauchst du den Auslöser „Gerätezustand ändert sich“.

Klicke auf „Neuer Auslöser“ und wähle dann „Gerätezustand ändert sich“:

![Eine Szene auslösen, wenn sich der Zustand eines Geräts ändert](../../../../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-1.jpg)

Wähle die Funktion des Geräts aus, die du „überwachen“ möchtest.

In unserem Beispiel wählen wir einen Temperatursensor in der Küche:

![Eine Szene auslösen, wenn sich der Zustand eines Geräts ändert](../../../../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-2.jpg)

Lege fest, unter welcher Bedingung dieser Auslöser die Szene starten soll.

In unserem Fall soll die Szene ausgeführt werden, wenn „die Temperatur unter 20 °C liegt“:

![Eine Szene auslösen, wenn sich der Zustand eines Geräts ändert](../../../../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-3.jpg)

Je nachdem, welchen Gerätetyp du in diesem Auslöser auswählst, passt sich die Oberfläche an. Möchtest du zum Beispiel eine Szene „wenn das Küchenlicht angeht“ ausführen, sieht die Oberfläche so aus:

![Eine Szene auslösen, wenn sich der Zustand eines Geräts ändert](../../../../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-4.jpg)

## Mehrere Geräte überwachen

Du kannst in demselben Auslöser mehrere Funktionen desselben Typs auswählen: Die Szene startet, sobald eine davon die Bedingung erfüllt. So kann ein einziger Auslöser zum Beispiel alle Türsensoren des Hauses überwachen.

Um zu wissen, welches Gerät die Szene gestartet hat, verwende die Variablen des Auslösers (Gerätename, Funktionsname, neuer Wert, vorheriger Wert): siehe [Szenenvariablen](/de/docs/scenes/variables).

## Auf jede Änderung reagieren

Statt einer Bedingung auf den Wert kannst du „Die Szene bei jeder Zustandsänderung starten, unabhängig vom Wert“ aktivieren. Die Szene startet dann, wenn das Gerät seinen ersten Wert oder einen vom vorherigen abweichenden Wert meldet, einschließlich kleiner Schwankungen eines Sensors. Diese Option wird für Funktionen, die sich bereits wie ein Ereignis verhalten, etwa ein Tastendruck oder ein Türklingeln, nicht angeboten.

## Vor dem Ausführen der Szene warten

Aktiviere „Szene ausführen, nachdem die Bedingung für die Dauer gültig war:“ und gib eine Dauer in Sekunden oder Minuten ein. Die Szene läuft nur, wenn die Bedingung die ganze Dauer über gültig bleibt. Zum Beispiel: Die Szene ausführen, wenn die Tür 30 Sekunden lang offen war. Diese Option ist zusammen mit „bei jeder Zustandsänderung“ nicht verfügbar.
